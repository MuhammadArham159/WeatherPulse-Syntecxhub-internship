const express = require('express')
const axios   = require('axios')
const {
  formatCurrent, formatForecast, formatGeocode, formatAirQuality,
} = require('../models/weatherModel')

const router   = express.Router()
const BASE_URL = 'https://api.openweathermap.org'

// Resilient OWM client 
function owmClient(timeout = 22000) {
  return axios.create({
    baseURL: BASE_URL,
    timeout,
    params: { appid: process.env.OPENWEATHER_API_KEY },
    headers: { 'Accept-Encoding': 'gzip' },
  })
}

async function withRetry(fn, retries = 3) {
  const delays = [1000, 2500, 5000]
  for (let i = 0; i < retries; i++) {
    try {
      return await fn()
    } catch (err) {
      const isLast    = i === retries - 1
      const retryable = err.code === 'ECONNABORTED'
        || err.code === 'ENOTFOUND'
        || err.code === 'ECONNRESET'
        || (err.response?.status >= 500)
        || err.message?.includes('timeout')

      if (isLast || !retryable) throw err
      console.log(`[WeatherPulse] Retry ${i+1}/${retries-1} in ${delays[i]}ms — ${err.message}`)
      await new Promise(r => setTimeout(r, delays[i]))
    }
  }
}

//api/weather/current 
router.get('/current', async (req, res, next) => {
  try {
    const { city, lat, lon, units = 'metric' } = req.query
    const params = { units }
    if (city)          params.q   = city
    else if (lat&&lon) { params.lat = lat; params.lon = lon }
    else return res.status(400).json({ success:false, error:'Provide city or lat+lon.', code:'MISSING_PARAMS' })

    const { data } = await withRetry(() => owmClient().get('/data/2.5/weather', { params }))
    res.json({ success:true, data: formatCurrent(data, units) })
  } catch(err) { next(err) }
})

//api/weather/forecast 
router.get('/forecast', async (req, res, next) => {
  try {
    const { city, lat, lon, units = 'metric' } = req.query
    const params = { units, cnt: 40 }
    if (city)          params.q   = city
    else if (lat&&lon) { params.lat = lat; params.lon = lon }
    else return res.status(400).json({ success:false, error:'Provide city or lat+lon.', code:'MISSING_PARAMS' })

    const { data } = await withRetry(() => owmClient().get('/data/2.5/forecast', { params }))
    res.json({ success:true, data: formatForecast(data, units) })
  } catch(err) { next(err) }
})

//api/weather/geocode 
router.get('/geocode', async (req, res, next) => {
  try {
    const { q, limit = 5 } = req.query
    if (!q || q.trim().length < 2)
      return res.status(400).json({ success:false, error:'Query too short.', code:'QUERY_TOO_SHORT' })

    const { data } = await withRetry(() => owmClient().get('/geo/1.0/direct', {
      params: { q: q.trim(), limit },
    }))
    res.json({ success:true, data: data?.length ? formatGeocode(data) : [] })
  } catch(err) { next(err) }
})

//api/weather/reverse 
router.get('/reverse', async (req, res, next) => {
  try {
    const { lat, lon } = req.query
    if (!lat||!lon)
      return res.status(400).json({ success:false, error:'lat+lon required.', code:'MISSING_PARAMS' })

    const { data } = await withRetry(() => owmClient().get('/geo/1.0/reverse', {
      params: { lat, lon, limit: 1 },
    }))
    if (!data?.length)
      return res.status(404).json({ success:false, error:'No location found.', code:'LOCATION_NOT_FOUND' })

    res.json({ success:true, data: {
      name: data[0].name, country: data[0].country,
      state: data[0].state||null, lat: data[0].lat, lon: data[0].lon,
    }})
  } catch(err) { next(err) }
})

router.get('/airquality', async (req, res, next) => {
  try {
    const { lat, lon } = req.query
    if (!lat||!lon)
      return res.status(400).json({ success:false, error:'lat+lon required.', code:'MISSING_PARAMS' })

    const { data } = await withRetry(() => owmClient().get('/data/2.5/air_pollution', {
      params: { lat, lon },
    }))
    res.json({ success:true, data: formatAirQuality(data) })
  } catch(err) { next(err) }
})

// api/weather/full

router.get('/full', async (req, res, next) => {
  try {
    const { city, lat, lon, units = 'metric' } = req.query
    const locParams = { units }
    if (city)          locParams.q   = city
    else if (lat&&lon) { locParams.lat = lat; locParams.lon = lon }
    else return res.status(400).json({ success:false, error:'Provide city or lat+lon.', code:'MISSING_PARAMS' })

    const [curRes, frcRes] = await Promise.all([
      withRetry(() => owmClient(22000).get('/data/2.5/weather',  { params: locParams })),
      withRetry(() => owmClient(22000).get('/data/2.5/forecast', { params: { ...locParams, cnt: 40 } })),
    ])

    const current  = formatCurrent(curRes.data, units)
    const forecast = formatForecast(frcRes.data, units)

    let airQuality = { aqi:1, label:'Good', color:'#4ECAA5', components:{} }
    try {
      const { lat: rLat, lon: rLon } = current.coordinates
      const airRes = await withRetry(() =>
        owmClient(10000).get('/data/2.5/air_pollution', { params: { lat:rLat, lon:rLon } })
      )
      airQuality = formatAirQuality(airRes.data)
    } catch(_) {
      console.log('[WeatherPulse] Air quality fetch skipped (non-critical)')
    }

    res.json({ success:true, data: { current, forecast, airQuality } })
  } catch(err) { next(err) }
})

module.exports = router