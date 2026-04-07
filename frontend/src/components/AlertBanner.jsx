import { AlertTriangle, X, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import useWeatherStore from '../store/weatherStore'
import { isSevereWeather } from '../utils/helpers'

export default function AlertBanner() {
  const [dismissed, setDismissed] = useState(false)
  const currentWeather = useWeatherStore((s) => s.currentWeather)

  if (!currentWeather || dismissed) return null

  const severe = isSevereWeather(
    currentWeather.weather.id,
    currentWeather.wind.speed,
    currentWeather.temperature,
  )
  if (!severe) return null

  const id   = currentWeather.weather.id
  const wind = currentWeather.wind.speed
  const temp = currentWeather.temperature

  const text = id >= 200 && id < 300
    ? 'Thunderstorm alert — avoid outdoor activities.'
    : wind > 60
    ? `Extreme wind: ${wind} ${currentWeather.wind.unit} — secure loose objects.`
    : temp > 42
    ? `Extreme heat: ${temp}° — stay hydrated and indoors.`
    : temp < -15
    ? `Dangerous cold: ${temp}° — risk of frostbite.`
    : 'Severe weather conditions in your area.'

  return (
    <div style={{
      display:'flex', alignItems:'center', gap:10,
      background:'rgba(220,50,50,0.14)',
      border:'1px solid rgba(220,50,50,0.38)',
      borderLeft:'3px solid rgba(255,80,80,0.85)',
      borderRadius:14, padding:'10px 14px',
      backdropFilter:'blur(16px)',
      boxShadow:'0 0 20px rgba(220,60,60,0.15)',
      maxWidth:300,
    }}>
      <ShieldAlert size={15} color="rgba(255,110,110,0.95)" style={{ flexShrink:0 }}/>
      <span style={{
        flex:1, fontSize:12, color:'rgba(255,190,190,0.92)',
        lineHeight:1.55, fontFamily:"'Syne',sans-serif",
      }}>{text}</span>
      <button onClick={() => setDismissed(true)} aria-label="Dismiss alert"
        style={{ background:'none', border:'none', cursor:'pointer', display:'flex', padding:2 }}>
        <X size={13} color="rgba(255,255,255,0.4)"/>
      </button>
    </div>
  )
}