import { useState, useEffect } from 'react'
import useWeatherStore from '../store/weatherStore'

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export default function LiveClock() {
  const [, tick] = useState(0)
  const currentWeather = useWeatherStore((s) => s.currentWeather)
  const tz = currentWeather?.timezone ?? null

  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 1000)
    return () => clearInterval(t)
  }, [])

  // CORRECT: Date.now()=UTC ms. Add city offset seconds. Read with .getUTC*
  let h, m, s, dayName, dateNum, monthName, ampm, h12, hh, mm, ss

  if (tz !== null) {
    const cityMs = Date.now() + tz * 1000
    const d      = new Date(cityMs)
    h = d.getUTCHours(); m = d.getUTCMinutes(); s = d.getUTCSeconds()
    dayName = DAYS[d.getUTCDay()]; dateNum = d.getUTCDate(); monthName = MONTHS[d.getUTCMonth()]
  } else {
    const d = new Date()
    h = d.getHours(); m = d.getMinutes(); s = d.getSeconds()
    dayName = DAYS[d.getDay()]; dateNum = d.getDate(); monthName = MONTHS[d.getMonth()]
  }

  ampm = h >= 12 ? 'PM' : 'AM'
  h12  = h % 12 || 12
  hh   = String(h12).padStart(2,'0')
  mm   = String(m).padStart(2,'0')
  ss   = String(s).padStart(2,'0')

  // Progress rings for seconds
  const secPct = (s / 60) * 100
  const circumference = 2 * Math.PI * 20  // r=20
  const dashOffset    = circumference - (secPct / 100) * circumference

  return (
    <div style={{
      display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8,
      animation:'wp-clock-in 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s both',
    }}>
      {/* Main time display */}
      <div style={{
        display:'flex', alignItems:'flex-end', gap:8,
        background:'rgba(0,0,0,0.28)',
        border:'1px solid rgba(255,255,255,0.10)',
        backdropFilter:'blur(24px)', WebkitBackdropFilter:'blur(24px)',
        borderRadius:18, padding:'12px 20px',
        boxShadow:'0 6px 28px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
      }}>
        {/* Seconds ring SVG */}
        <svg width="50" height="50" viewBox="0 0 50 50" style={{ flexShrink:0 }}>
          {/* Track */}
          <circle cx="25" cy="25" r="20"
            fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2"/>
          {/* Progress */}
          <circle cx="25" cy="25" r="20"
            fill="none" stroke="#4ECAA5" strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 25 25)"
            style={{ transition:'stroke-dashoffset 0.8s ease' }}/>
          {/* Seconds text */}
          <text x="25" y="29" textAnchor="middle"
            fill="rgba(255,255,255,0.55)"
            fontSize="11" fontFamily="'DM Mono',monospace" fontWeight="300">
            {ss}
          </text>
        </svg>

        {/* Hours:Minutes */}
        <div>
          <div style={{
            display:'flex', alignItems:'baseline', gap:4, lineHeight:1,
          }}>
            <span style={{
              fontFamily:"'DM Mono',monospace",
              fontSize:'clamp(28px,3.8vw,52px)',
              fontWeight:300, color:'#fff', letterSpacing:-1,
              lineHeight:1,
            }}>{hh}:{mm}</span>
            <span style={{
              fontFamily:"'DM Mono',monospace",
              fontSize:'clamp(12px,1.4vw,16px)',
              fontWeight:300, color:'rgba(255,255,255,0.50)',
              letterSpacing:1, paddingBottom:4,
            }}>{ampm}</span>
          </div>
          <div style={{
            fontFamily:"'DM Mono',monospace",
            fontSize:'clamp(9px,1.0vw,11px)',
            fontWeight:300, color:'rgba(255,255,255,0.36)',
            letterSpacing:1.8, textTransform:'uppercase', marginTop:4,
          }}>
            {dayName}, {dateNum} {monthName}
          </div>
        </div>
      </div>

      {/* City live indicator */}
      {currentWeather && (
        <div style={{
          display:'flex', alignItems:'center', gap:6,
          background:'rgba(0,0,0,0.22)',
          border:'1px solid rgba(255,255,255,0.08)',
          backdropFilter:'blur(16px)', WebkitBackdropFilter:'blur(16px)',
          borderRadius:50, padding:'5px 12px 5px 8px',
        }}>
          {/* Animated live dot */}
          <div style={{ position:'relative', width:8, height:8 }}>
            <div style={{
              position:'absolute', inset:0, borderRadius:'50%',
              background:'#4ECAA5',
              animation:'wp-breathe 2s ease-in-out infinite',
            }}/>
            <div style={{
              position:'absolute', inset:-3, borderRadius:'50%',
              background:'rgba(78,202,165,0.3)',
              animation:'wp-breathe 2s ease-in-out 0.5s infinite',
            }}/>
          </div>
          <span style={{
            fontFamily:"'DM Mono',monospace",
            fontSize:10, color:'rgba(255,255,255,0.45)',
            letterSpacing:1.5, textTransform:'uppercase',
          }}>
            {currentWeather.city} · Local
          </span>
        </div>
      )}
    </div>
  )
}