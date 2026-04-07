import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useWeatherStore = create(
  persist(
    (set, get) => ({
      //Theme 
      theme: 'day',

      //Units
      units: 'metric',

      //Weather Data 
      currentWeather: null,
      forecast: null,
      airQuality: null,
      loading: false,
      error: null,
      forecastTab: 'daily',
      splashDone: false,
      recentSearches: [],
      userCoords: null,
      setTheme: (theme) => set({ theme }),
      setUnits: (units) => set({ units }),
      setCurrentWeather: (data) => set({ currentWeather: data }),
      setForecast: (data) => set({ forecast: data }),
      setAirQuality: (data) => set({ airQuality: data }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
      setForecastTab: (tab) => set({ forecastTab: tab }),
      setSplashDone: () => set({ splashDone: true }),
      setUserCoords: (coords) => set({ userCoords: coords }),

      addRecentSearch: (search) => {
        const current = get().recentSearches
        const filtered = current.filter((s) => s.name !== search.name)
        set({ recentSearches: [search, ...filtered].slice(0, 5) })
      },

      clearRecentSearches: () => set({ recentSearches: [] }),
      resetWeatherData: () =>
        set({
          currentWeather: null,
          forecast: null,
          airQuality: null,
          error: null,
        }),
    }),
    {
      name: 'weatherpulse-storage',
      partialize: (state) => ({
  units: state.units,
  recentSearches: state.recentSearches,
}),
    }
  )
)

export default useWeatherStore