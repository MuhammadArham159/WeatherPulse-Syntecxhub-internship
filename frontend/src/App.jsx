import { useEffect, useState } from 'react'
import useWeatherStore from './store/weatherStore'
import WeatherBackground from './components/WeatherBackground'
import SplashScreen, { AnimatedLogo } from './components/SplashScreen'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import ForecastCard from './components/ForecastCard'
import HourlyForecast from './components/HourlyForecast'
import VibeEngine from './components/VibeEngine'
import AlertBanner from './components/AlertBanner'
import UnitToggle from './components/UnitToggle'
import RecentSearches from './components/RecentSearches'
import LoadingSkeleton from './components/LoadingSkeleton'
import LiveClock from './components/LiveClock'
import ProfilePage from './components/ProfilePage'
import AQIPanel from './components/AQIPanel'
import WeatherShareButton from './components/WeatherShareCard'
import MobileGestures from './components/MobileGestures'
import { useWeather } from './hooks/useWeather'

// Header logo — compact
function HeaderLogo() {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
      <div style={{ width:40, height:34, flexShrink:0 }}>
        <AnimatedLogo size={40} animate={true}/>
      </div>
      <div style={{ display:'flex', flexDirection:'column', lineHeight:1 }}>
        <div style={{ display:'flex', alignItems:'baseline' }}>
          <span style={{ fontSize:17, fontWeight:800, color:'#fff',
            letterSpacing:-0.8, fontFamily:"'Syne',sans-serif" }}>Weather</span>
          <span style={{
            fontSize:17, fontWeight:800, letterSpacing:-0.8,
            fontFamily:"'Syne',sans-serif",
            background:'linear-gradient(135deg,#00D4FF 0%,#0088CC 55%,#40D8FF 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            filter:'drop-shadow(0 0 10px rgba(0,212,255,0.5))',
          }}>Pulse</span>
        </div>
        <span style={{ fontSize:8.5, letterSpacing:2.5, textTransform:'uppercase',
          color:'rgba(255,255,255,0.26)', fontFamily:"'DM Mono',monospace",
          fontWeight:300, marginTop:2 }}>Live Forecast</span>
      </div>
    </div>
  )
}

// Offline banner
function OfflineBanner() {
  const [offline, setOffline] = useState(!navigator.onLine)

  useEffect(() => {
    const on  = () => setOffline(false)
    const off = () => setOffline(true)
    window.addEventListener('online',  on)
    window.addEventListener('offline', off)
    return () => { window.removeEventListener('online',on); window.removeEventListener('offline',off) }
  }, [])

  if (!offline) return null

  return (
    <div style={{
      position:'fixed', top:0, left:0, right:0, zIndex:999,
      background:'linear-gradient(90deg,#FF6820,#FF4500)',
      padding:'8px 20px',
      display:'flex', alignItems:'center', justifyContent:'center', gap:10,
      fontSize:12, color:'#fff', fontFamily:"'Syne',sans-serif",
      fontWeight:600, letterSpacing:0.3,
      boxShadow:'0 2px 12px rgba(255,100,0,0.4)',
    }}>
      <div style={{
        width:8, height:8, borderRadius:'50%',
        background:'rgba(255,255,255,0.8)',
        animation:'wp-breathe 1.2s ease-in-out infinite',
      }}/>
      You're offline — showing last known weather data
    </div>
  )
}

export default function App() {
  const {
    splashDone, units, currentWeather, loading, error, clearError,
  } = useWeatherStore()

  const { fetchByCity, fetchByCoords } = useWeather()
  const [showProfile, setShowProfile]  = useState(false)

  // Auto-locate after splash
  useEffect(() => {
    if (!splashDone || currentWeather) return
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => fetchByCoords(p.coords.latitude, p.coords.longitude),
        () => fetchByCity('Lahore')
      )
    } else {
      fetchByCity('Lahore')
    }
  }, [splashDone])

  // Silent unit toggle — keeps theme
  useEffect(() => {
    if (currentWeather?.city) fetchByCity(currentWeather.city, true)
  }, [units])

  const avatarUrl = localStorage.getItem('wp_avatar')

  return (
    <>
      <OfflineBanner />
      {!splashDone && <SplashScreen />}

      {splashDone && (
        <MobileGestures>
          <div className="wp-shell">

            {/* ══ STICKY HEADER ═══════════════════════════════════ */}
            <header className="wp-header">
              <HeaderLogo />

              <div style={{ flex:1, display:'flex', justifyContent:'center', padding:'0 10px' }}>
                <SearchBar />
              </div>

              <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
                {/* Share button */}
                <WeatherShareButton />

                <UnitToggle />

                {/* Profile button */}
                <button
                  onClick={() => setShowProfile(true)}
                  aria-label="Profile"
                  style={{
                    width:37, height:37, borderRadius:'50%',
                    background: avatarUrl ? 'transparent' : 'linear-gradient(135deg,#1B6FCA,#0E9E78)',
                    border:'2px solid rgba(255,255,255,0.18)',
                    cursor:'pointer', overflow:'hidden',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    padding:0, boxShadow:'0 2px 14px rgba(0,0,0,0.4)',
                    transition:'border-color 0.2s, transform 0.15s', flexShrink:0,
                  }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(0,212,255,0.65)'; e.currentTarget.style.transform='scale(1.07)' }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.18)'; e.currentTarget.style.transform='scale(1)' }}
                >
                  {avatarUrl
                    ? <img src={avatarUrl} alt="profile" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="8" r="4.5" fill="rgba(255,255,255,0.92)"/>
                        <path d="M3 21c0-4.5 4-8 9-8s9 3.5 9 8" stroke="rgba(255,255,255,0.92)" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                  }
                </button>
              </div>
            </header>

            {/* ══ HERO ════════════════════════════════════════════ */}
            <section className="wp-hero">
              <WeatherBackground />

              {/* LEFT — hero weather */}
              <div style={{
                gridColumn:1, gridRow:'1/3',
                display:'flex', flexDirection:'column', justifyContent:'flex-end',
                padding:'0 32px 36px', position:'relative', zIndex:10,
              }}>
                <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                  {loading && <LoadingSkeleton />}

                  {!loading && currentWeather && (
                    <><CurrentWeather /><VibeEngine /></>
                  )}

                  {!loading && !currentWeather && !error && (
                    <div>
                      <div style={{ fontSize:'clamp(80px,14vw,150px)', fontWeight:200,
                        color:'rgba(255,255,255,0.06)', letterSpacing:-10, lineHeight:0.88,
                        fontFamily:"'Syne',sans-serif" }}>--°</div>
                      <p style={{ fontSize:16, color:'rgba(255,255,255,0.22)', fontWeight:500,
                        lineHeight:1.7, marginTop:18, maxWidth:280, fontFamily:"'Syne',sans-serif" }}>
                        Search a city above or allow location access to begin.
                      </p>
                    </div>
                  )}

                  {!loading && error && (
                    <div style={{
                      background:'rgba(200,50,50,0.12)',
                      border:'1px solid rgba(200,50,50,0.30)',
                      borderRadius:18, padding:'14px 18px',
                      display:'flex', justifyContent:'space-between', alignItems:'center', gap:12,
                    }}>
                      <span style={{ fontSize:14, color:'rgba(255,160,160,0.94)', flex:1 }}>
                        🌧️ {error}
                      </span>
                      <button onClick={clearError} style={{ background:'none', border:'none',
                        cursor:'pointer', color:'rgba(255,255,255,0.35)', fontSize:22 }}>×</button>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT — clock, alerts, recents */}
              <div style={{
                gridColumn:2, gridRow:'1/3',
                display:'flex', flexDirection:'column', justifyContent:'flex-end', alignItems:'flex-end',
                padding:'20px 32px 36px', gap:12,
                position:'relative', zIndex:10,
                minWidth:'clamp(220px,28vw,340px)',
              }}>
                <LiveClock />
                {currentWeather && <div style={{ width:'100%', maxWidth:300 }}><AlertBanner /></div>}
                {currentWeather && (
                  <div className="anim-fade-in d4" style={{ width:'100%', maxWidth:300 }}>
                    <RecentSearches />
                  </div>
                )}
              </div>

              {/* Scroll hint */}
              {!loading && currentWeather && (
                <div style={{
                  position:'absolute', bottom:14, left:'50%', transform:'translateX(-50%)',
                  display:'flex', flexDirection:'column', alignItems:'center', gap:5,
                  animation:'wp-scroll-hint 2.8s ease-in-out infinite',
                  pointerEvents:'none', zIndex:20,
                }}>
                  <span style={{ fontSize:9, color:'rgba(255,255,255,0.22)',
                    fontFamily:"'DM Mono',monospace", letterSpacing:2.5, textTransform:'uppercase' }}>
                    scroll for forecast
                  </span>
                  <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                    <polyline points="1,1 7,7 13,1" stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </section>

            {/* ══ FORECAST + AQI ══════════════════════════════════ */}
            {!loading && currentWeather && (
              <div className="wp-forecast-section">
                <HourlyForecast />
                <ForecastCard />
                <AQIPanel />

                <div style={{ textAlign:'center', paddingTop:20, fontSize:9,
                  color:'rgba(255,255,255,0.12)', fontFamily:"'DM Mono',monospace", letterSpacing:2.5 }}>
                  WEATHERPULSE · LIVE DATA · OPENWEATHERMAP API · v2.0
                </div>
              </div>
            )}
          </div>
        </MobileGestures>
      )}

      {showProfile && <ProfilePage onClose={() => setShowProfile(false)} />}
    </>
  )
}