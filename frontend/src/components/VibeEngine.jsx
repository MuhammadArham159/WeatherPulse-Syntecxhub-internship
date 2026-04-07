import { Sparkles } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { getVibeMessage } from '../utils/helpers'

export default function VibeEngine() {
  const currentWeather = useWeatherStore((s) => s.currentWeather)

  if (!currentWeather) return null
  const vibe = getVibeMessage(
    currentWeather.weather.id,
    currentWeather.temperature,
    currentWeather.humidity,
    currentWeather.wind.speed,
    currentWeather.timezone,   
  )

  return (
    <div style={{
      background:'rgba(255,255,255,0.038)',
      border:'1px solid rgba(255,255,255,0.10)',
      borderRadius:18, overflow:'hidden',
    }}>
      {/* Heading */}
      <div style={{
        display:'flex', alignItems:'center', gap:8,
        padding:'12px 16px 10px',
        borderBottom:'1px solid rgba(255,255,255,0.07)',
        background:'rgba(255,255,255,0.022)',
      }}>
        <div style={{
          width:4, height:18, borderRadius:2,
          background:`linear-gradient(180deg,${vibe.color},${vibe.color}88)`,
          boxShadow:`0 0 10px ${vibe.color}55`, flexShrink:0,
        }}/>
        <Sparkles size={14} color="rgba(255,255,255,0.5)" style={{ flexShrink:0 }}/>
        <span style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.82)',
          fontFamily:"'Syne',sans-serif" }}>
          Vibe Check
        </span>
        <div style={{
          marginLeft:'auto', fontSize:10, fontWeight:600, color:vibe.color,
          fontFamily:"'DM Mono',monospace", letterSpacing:0.8,
          background:`${vibe.color}18`, border:`1px solid ${vibe.color}38`,
          borderRadius:50, padding:'2px 10px',
        }}>
          {vibe.rating.toUpperCase()}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding:'13px 16px 15px', display:'flex', alignItems:'flex-start', gap:12 }}>
        <span style={{ fontSize:24, flexShrink:0, lineHeight:1, marginTop:2 }}>{vibe.emoji}</span>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.65)', lineHeight:1.65,
          margin:0, fontWeight:400, fontFamily:"'Syne',sans-serif" }}>
          {vibe.message}
        </p>
      </div>
    </div>
  )
}