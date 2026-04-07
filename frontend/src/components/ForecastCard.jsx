import { CalendarDays, Droplets, Wind } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { getIconUrl } from '../utils/helpers'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

export default function ForecastCard() {
  const forecast = useWeatherStore((s) => s.forecast)
  const units    = useWeatherStore((s) => s.units)

  if (!forecast) return null

  const days    = forecast.days?.slice(0,5) || []
  const unitSym = units === 'metric' ? '°C' : '°F'

  const allMax   = Math.max(...days.map((d) => d.tempMax))
  const allMin   = Math.min(...days.map((d) => d.tempMin))
  const totalRng = allMax - allMin || 1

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
          <div style={{
            width:4, height:20, borderRadius:3,
            background:'linear-gradient(180deg,#FFB300,#FF8C00)',
            boxShadow:'0 0 8px rgba(255,179,0,0.45)',
            flexShrink:0,
          }}/>
          <CalendarDays size={15} color="rgba(255,255,255,0.55)" style={{ flexShrink:0 }}/>
          <span style={{
            fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.88)',
            fontFamily:"'Syne',sans-serif", letterSpacing:0.2,
          }}>
            5-Day Forecast
          </span>
          <span style={{
            fontSize:10, color:'rgba(255,255,255,0.35)',
            fontFamily:"'DM Mono',monospace", letterSpacing:1.5,
            background:'rgba(255,255,255,0.06)',
            border:'1px solid rgba(255,255,255,0.08)',
            borderRadius:50, padding:'2px 8px',
          }}>
            DAILY
          </span>
        </div>

        {/* Overall range */}
        <div style={{
          fontSize:11, color:'rgba(255,255,255,0.35)',
          fontFamily:"'DM Mono',monospace",
          display:'flex', alignItems:'center', gap:6,
        }}>
          <span>{allMin}°</span>
          <div style={{
            width:42, height:4, borderRadius:2,
            background:'linear-gradient(90deg,#60B4FF,#FFB300)',
          }}/>
          <span>{allMax}°</span>
        </div>
      </div>

      {/* ── Forecast rows ── */}
      <div style={{ padding:'6px 0' }}>
        {days.map((day, i) => {
          const d       = new Date(day.date + 'T12:00:00Z')
          const dayName = i === 0 ? 'Today' : DAYS[d.getUTCDay()]
          const dateStr = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`

          // Position of this day's range within global range
          const barL = ((day.tempMin - allMin) / totalRng) * 100
          const barW = Math.max(((day.tempMax - day.tempMin) / totalRng) * 100, 8)

          return (
            <div key={i}
              style={{
                display:'grid',
                gridTemplateColumns:'88px 42px 1fr auto auto',
                alignItems:'center',
                gap:12, padding:'13px 22px',
                borderBottom: i < days.length-1
                  ? '1px solid rgba(255,255,255,0.05)' : 'none',
                transition:'background 0.18s',
                cursor:'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              {/* Day name + date */}
              <div>
                <div style={{
                  fontSize:14, fontWeight:700, color: i===0 ? '#4ECAA5' : 'rgba(255,255,255,0.88)',
                  fontFamily:"'Syne',sans-serif",
                }}>{dayName}</div>
                <div style={{
                  fontSize:10, color:'rgba(255,255,255,0.32)',
                  fontFamily:"'DM Mono',monospace", marginTop:2, letterSpacing:0.5,
                }}>{dateStr}</div>
              </div>

              {/* Icon */}
              <img src={getIconUrl(day.weather.icon)} alt={day.weather.description}
                style={{ width:38, height:38, objectFit:'contain' }}/>

              {/* Temp range bar */}
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <span style={{
                  fontSize:12, color:'rgba(255,255,255,0.38)',
                  fontFamily:"'DM Mono',monospace", minWidth:28, textAlign:'right',
                }}>{day.tempMin}°</span>
                <div style={{
                  flex:1, height:6, borderRadius:3,
                  background:'rgba(255,255,255,0.07)',
                  position:'relative', overflow:'visible',
                }}>
                  <div style={{
                    position:'absolute', top:0, bottom:0,
                    left:`${barL}%`, width:`${barW}%`,
                    borderRadius:3,
                    background:'linear-gradient(90deg,#5BAAF8,#4ECAA5,#FFB300)',
                    boxShadow:`0 0 6px rgba(78,202,165,0.25)`,
                    minWidth:8,
                  }}/>
                </div>
                <span style={{
                  fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.90)',
                  fontFamily:"'Syne',sans-serif", minWidth:34,
                }}>{day.tempMax}°</span>
              </div>

              {/* Condition */}
              <div style={{
                fontSize:11, color:'rgba(255,255,255,0.42)',
                fontFamily:"'Syne',sans-serif", textTransform:'capitalize',
                textAlign:'right', minWidth:90,
              }}>
                {day.weather.description}
              </div>

              {/* Pop */}
              <div style={{
                display:'flex', alignItems:'center', gap:3, minWidth:42, justifyContent:'flex-end',
              }}>
                {day.maxPop > 10 ? (
                  <>
                    <Droplets size={10} color="rgba(140,195,255,0.75)"/>
                    <span style={{
                      fontSize:11, color:'rgba(140,195,255,0.75)',
                      fontFamily:"'DM Mono',monospace",
                    }}>{day.maxPop}%</span>
                  </>
                ) : (
                  <span style={{ fontSize:10, color:'rgba(255,255,255,0.2)', fontFamily:"'DM Mono',monospace" }}>—</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}