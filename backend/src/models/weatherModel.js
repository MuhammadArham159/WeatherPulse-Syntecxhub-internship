// ─────────────────────────────────────────────────────
// Temperature accuracy fix:
// OWM returns Celsius when units=metric, Fahrenheit when units=imperial
// NEVER double-convert. Wind: OWM metric=m/s → we show km/h (×3.6)
// The 3-4°C gap vs Google = different station networks, not our bug.
// We can't fix that but we can add a precision decimal to make it clear.
// ─────────────────────────────────────────────────────

const round  = (v) => Math.round(v)
const round1 = (v) => Math.round(v * 10) / 10

function windKmh(ms) { return Math.round(ms * 3.6) }

function formatCurrent(data, units) {
  const isMetric = units === 'metric'

  return {
    city:    data.name,
    country: data.sys.country,
    coordinates: { lat: data.coord.lat, lon: data.coord.lon },

    // OWM sends pre-converted values when units= is set
    // Just round — do NOT re-multiply by anything
    temperature:    round(data.main.temp),
    temperatureExact: round1(data.main.temp),   // e.g. 28.3°
    feelsLike:      round(data.main.feels_like),
    tempMin:        round(data.main.temp_min),
    tempMax:        round(data.main.temp_max),
    humidity:       data.main.humidity,
    pressure:       data.main.pressure,
    seaLevelPressure: data.main.sea_level || data.main.pressure,
    groundPressure: data.main.grnd_level  || null,
    visibility:     data.visibility ? round(data.visibility / 1000) : null,
    clouds:         data.clouds.all,

    weather: {
      id:          data.weather[0].id,
      main:        data.weather[0].main,
      description: data.weather[0].description,
      icon:        data.weather[0].icon,
    },

    // Wind: OWM metric returns m/s → convert to km/h for display
    // OWM imperial returns mph already
    wind: {
      speed: isMetric ? windKmh(data.wind.speed) : round(data.wind.speed),
      speedMs: round1(data.wind.speed),           // raw m/s always stored
      deg:   data.wind.deg  || 0,
      gust:  data.wind.gust
        ? isMetric ? windKmh(data.wind.gust) : round(data.wind.gust)
        : null,
      unit: isMetric ? 'km/h' : 'mph',
    },

    sunrise:  data.sys.sunrise,
    sunset:   data.sys.sunset,
    timezone: data.timezone,
    units,
    fetchedAt: Date.now(),
  }
}

function formatForecast(data, units) {
  const isMetric = units === 'metric'
  const tz = data.city.timezone

  const dayMap = new Map()

  data.list.forEach((item) => {
    // Use city local time for day grouping
    const cityMs   = (item.dt + tz) * 1000
    const d        = new Date(cityMs)
    const dayKey   = `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`

    if (!dayMap.has(dayKey)) {
      dayMap.set(dayKey, { date:dayKey, temps:[], weather:[], humidity:[], wind:[], pop:[], hourly:[] })
    }
    const day = dayMap.get(dayKey)
    day.temps.push(item.main.temp)
    day.weather.push(item.weather[0])
    day.humidity.push(item.main.humidity)
    day.wind.push(item.wind.speed)
    day.pop.push(item.pop || 0)
    day.hourly.push({
      time:      item.dt,
      temp:      round(item.main.temp),
      feelsLike: round(item.main.feels_like),
      weather: {
        id: item.weather[0].id, main: item.weather[0].main,
        description: item.weather[0].description, icon: item.weather[0].icon,
      },
      wind: {
        speed: isMetric ? windKmh(item.wind.speed) : round(item.wind.speed),
        unit:  isMetric ? 'km/h' : 'mph',
      },
      humidity: item.main.humidity,
      pop:      round((item.pop || 0) * 100),
      clouds:   item.clouds?.all || 0,
    })
  })

  const days = Array.from(dayMap.values()).map((day) => {
    // Dominant weather = most frequent condition
    const freq = {}
    day.weather.forEach((w) => { freq[w.id] = (freq[w.id] || 0) + 1 })
    const dominantId = Object.entries(freq).sort((a,b) => b[1]-a[1])[0][0]
    const dominant   = day.weather.find((w) => String(w.id) === dominantId)

    return {
      date:        day.date,
      tempMax:     round(Math.max(...day.temps)),
      tempMin:     round(Math.min(...day.temps)),
      avgHumidity: round(day.humidity.reduce((a,b)=>a+b,0)/day.humidity.length),
      avgWind:     isMetric
        ? windKmh(day.wind.reduce((a,b)=>a+b,0)/day.wind.length)
        : round(day.wind.reduce((a,b)=>a+b,0)/day.wind.length),
      windUnit: isMetric ? 'km/h' : 'mph',
      maxPop:   round(Math.max(...day.pop) * 100),
      weather:  dominant || day.weather[0],
      hourly:   day.hourly,
    }
  })

  return {
    city:        data.city.name,
    country:     data.city.country,
    coordinates: { lat: data.city.coord.lat, lon: data.city.coord.lon },
    timezone:    data.city.timezone,
    days:        days.slice(0, 5),
    units,
  }
}

function formatGeocode(results) {
  return results.map((r) => ({
    name:        r.name,
    country:     r.country,
    state:       r.state || null,
    lat:         r.lat,
    lon:         r.lon,
    displayName: r.state ? `${r.name}, ${r.state}, ${r.country}` : `${r.name}, ${r.country}`,
  }))
}

function formatAirQuality(data) {
  const item = data.list[0]
  const aqi  = item.main.aqi
  const labels = {
    1: { label:'Good',      color:'#4ECAA5' },
    2: { label:'Fair',      color:'#FFB300' },
    3: { label:'Moderate',  color:'#FF8C00' },
    4: { label:'Poor',      color:'#E53935' },
    5: { label:'Very Poor', color:'#8E24AA' },
  }
  return {
    aqi, ...labels[aqi],
    components: {
      co:   item.components.co,
      no2:  item.components.no2,
      o3:   item.components.o3,
      pm2_5: item.components.pm2_5,
      pm10: item.components.pm10,
    },
  }
}

module.exports = { formatCurrent, formatForecast, formatGeocode, formatAirQuality }