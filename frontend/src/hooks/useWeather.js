import { useCallback } from 'react'
import axios from 'axios'
import useWeatherStore from '../store/weatherStore'
import { getThemeFromWeather } from '../utils/helpers'

export function useWeather() {
  const {
    setCurrentWeather, setForecast, setAirQuality,
    setLoading, setError, setTheme,
    addRecentSearch, resetWeatherData,
  } = useWeatherStore()

  const getUnits = () => useWeatherStore.getState().units
  const applyWeatherData = useCallback((data, silent = false) => {
    setCurrentWeather(data.current)
    setForecast(data.forecast)
    setAirQuality(data.airQuality)
    if (!silent) {
      const theme = getThemeFromWeather(data.current.weather, data.current.timezone)
      setTheme(theme)
    }

    addRecentSearch({
      name:    data.current.city,
      country: data.current.country,
      lat:     data.current.coordinates.lat,
      lon:     data.current.coordinates.lon,
    })
  }, [setCurrentWeather, setForecast, setAirQuality, setTheme, addRecentSearch])

  const fetchByCity = useCallback(async (city, silent = false) => {
    if (!silent) resetWeatherData()
    setLoading(true)
    setError(null)
    try {
      const units = getUnits()
      const { data } = await axios.get(
        `/api/weather/full?city=${encodeURIComponent(city)}&units=${units}`
      )
      applyWeatherData(data.data, silent)
    } catch (err) {
      if (!silent) {
        setError(err.response?.data?.error || 'City not found. Please try another name.')
      }
    } finally {
      setLoading(false)
    }
  }, [applyWeatherData, resetWeatherData, setLoading, setError])

  const fetchByCoords = useCallback(async (lat, lon, silent = false) => {
    if (!silent) resetWeatherData()
    setLoading(true)
    setError(null)
    try {
      const units = getUnits()
      const { data } = await axios.get(
        `/api/weather/full?lat=${lat}&lon=${lon}&units=${units}`
      )
      applyWeatherData(data.data, silent)
    } catch (err) {
      if (!silent) {
        setError(err.response?.data?.error || 'Could not fetch weather. Try searching a city.')
      }
    } finally {
      setLoading(false)
    }
  }, [applyWeatherData, resetWeatherData, setLoading, setError])

  const fetchSuggestions = useCallback(async (query) => {
    if (!query || query.trim().length < 2) return []
    try {
      const { data } = await axios.get(
        `/api/weather/geocode?q=${encodeURIComponent(query)}&limit=5`
      )
      return data.data || []
    } catch {
      return []
    }
  }, [])

  return { fetchByCity, fetchByCoords, fetchSuggestions }
}