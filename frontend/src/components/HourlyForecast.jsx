import { Clock } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { getIconUrl, formatTime } from '../utils/helpers'
import { Droplets, Wind } from 'lucide-react'

export default function HourlyForecast() {
  const forecast = useWeatherStore((s) => s.forecast)
  const units    = useWeatherStore((s) => s.units)

  if (!forecast) return null

  const hourly = forecast.days?.flatMap((d) => d.hourly).slice(0, 24) || []
  const tz     = forecast.timezone || 0

  const maxTemp = Math.max(...hourly.map((h) => h.temp))
  const minTemp = Math.min(...hourly.map((h) => h.temp))
  const range   = maxTemp - minTemp || 1

  return (
    <div style={{
      background:'rgba(255,255,255,0.038)',
      border:'1px solid rgba(255,255,255,0.10)',
      borderRadius:22,
      overflow:'hidden',
    }}>
      {/* ── Section Heading ── */}
      <div style={{
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'18px 22px 14px',
        borderBottom:'1px solid rgba(255,255,255,0.07)',
        background:'rgba(255,255,255,0.028)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          {/* Accent bar */}
          <div style={{
            width:4, height:20, borderRadius:3,
            background:'linear-gradient(180deg,#60B4FF,#4ECAA5)',
            boxShadow:'0 0 8px rgba(96,180,255,0.5)',
            flexShrink:0,
          }}/>
          <Clock size={15} color="rgba(255,255,255,0.55)" style={{ flexShrink:0 }}/>
          <span style={{
            fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.88)',
            fontFamily:"'Syne',sans-serif", letterSpacing:0.2,
          }}>
            Hourly Forecast
          </span>
          <span style={{
            fontSize:10, color:'rgba(255,255,255,0.35)',
            fontFamily:"'DM Mono',monospace", letterSpacing:1.5,
            background:'rgba(255,255,255,0.06)',
            border:'1px solid rgba(255,255,255,0.08)',
            borderRadius:50, padding:'2px 8px',
          }}>
            NEXT 24H
          </span>
        </div>

        {/* Temp range legend */}
        <div style={{
          display:'flex', alignItems:'center', gap:8,
          fontSize:11, color:'rgba(255,255,255,0.38)',
          fontFamily:"'DM Mono',monospace",
        }}>
          <span>{minTemp}°</span>
          <div style={{
            width:48, height:4, borderRadius:2,
            background:'linear-gradient(90deg,#60B4FF,#4ECAA5,#FFB300)',
          }}/>
          <span>{maxTemp}°</span>
        </div>
      </div>

      {/* ── Scroll area ── */}
      <div className="hourly-scroll" style={{ padding:'14px 18px 16px' }}>
        {hourly.map((h, i) => {
          const label   = i === 0 ? 'Now' : formatTime(h.time, tz, 'hour')
          const isNow   = i === 0
          const tempPct = ((h.temp - minTemp) / range) * 100

          return (
            <div key={i} style={{
              flexShrink:0, width:72,
              display:'flex', flexDirection:'column', alignItems:'center',
              gap:7, padding:'12px 6px',
              borderRadius:18,
              background: isNow
                ? 'linear-gradient(180deg,rgba(78,202,165,0.18),rgba(78,202,165,0.08))'
                : 'rgba(255,255,255,0.04)',
              border: isNow
                ? '1px solid rgba(78,202,165,0.40)'
                : '1px solid rgba(255,255,255,0.07)',
              cursor:'default',
              transition:'background 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              if(!isNow) {
                e.currentTarget.style.background='rgba(255,255,255,0.09)'
                e.currentTarget.style.borderColor='rgba(255,255,255,0.15)'
              }
            }}
            onMouseLeave={e => {
              if(!isNow) {
                e.currentTarget.style.background='rgba(255,255,255,0.04)'
                e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'
              }
            }}
            >
              {/* Time label */}
              <span style={{
                fontSize:11, fontFamily:"'DM Mono',monospace", fontWeight:300,
                color: isNow ? '#4ECAA5' : 'rgba(255,255,255,0.48)',
                letterSpacing:0.5,
              }}>{label}</span>

              {/* Weather icon */}
              <img src={getIconUrl(h.weather.icon)} alt={h.weather.main}
                style={{ width:36, height:36, objectFit:'contain' }}/>

              {/* Relative temp bar */}
              <div style={{
                width:28, height:4, borderRadius:2,
                background:'rgba(255,255,255,0.08)', overflow:'hidden',
              }}>
                <div style={{
                  height:'100%', borderRadius:2,
                  background:`linear-gradient(90deg,#60B4FF,#4ECAA5)`,
                  width:`${Math.max(tempPct, 12)}%`,
                }}/>
              </div>

              {/* Temperature */}
              <span style={{
                fontSize:15, fontWeight:700, color:'#fff',
                fontFamily:"'Syne',sans-serif", lineHeight:1,
              }}>{h.temp}°</span>

              {/* Pop indicator */}
              {h.pop > 10 && (
                <span style={{
                  fontSize:10, color:'rgba(140,200,255,0.85)',
                  display:'flex', alignItems:'center', gap:2,
                  fontFamily:"'DM Mono',monospace",
                }}>
                  <Droplets size={9}/>{h.pop}%
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}