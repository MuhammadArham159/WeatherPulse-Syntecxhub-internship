import { Wind, Droplets, Eye, Gauge, Sunrise, Sunset } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { getIconUrl, getWindDirection, formatTime } from '../utils/helpers'

function StatCard({ icon: Icon, label, value, sub, iconColor = 'rgba(255,255,255,0.5)', delay = '' }) {
  return (
    <div className={`glass-xs anim-fade-up ${delay}`}
      style={{ padding:'14px 16px', display:'flex', alignItems:'center', gap:12 }}>
      <div style={{
        width:40, height:40, borderRadius:11, flexShrink:0,
        background:'rgba(255,255,255,0.065)',
        border:'1px solid rgba(255,255,255,0.10)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <Icon size={18} color={iconColor}/>
      </div>
      <div>
        <div className="t-label" style={{ marginBottom:4 }}>{label}</div>
        <div className="t-value" style={{ fontSize:15, lineHeight:1 }}>{value}</div>
        {sub && <div style={{ fontSize:10, color:'rgba(255,255,255,0.30)', marginTop:3, fontFamily:"'DM Mono',monospace" }}>{sub}</div>}
      </div>
    </div>
  )
}

export default function CurrentWeather() {
  const currentWeather = useWeatherStore((s) => s.currentWeather)
  const units          = useWeatherStore((s) => s.units)

  if (!currentWeather) return null

  const tz      = currentWeather.timezone
  const unitSym = units === 'metric' ? 'C' : 'F'
  const windDir = getWindDirection(currentWeather.wind.deg)
  const feelsLikeDiff = currentWeather.feelsLike - currentWeather.temperature
  const feelsLabel    = Math.abs(feelsLikeDiff) <= 1 ? 'Same as actual'
    : feelsLikeDiff > 0 ? `Feels ${Math.abs(feelsLikeDiff)}° warmer`
    : `Feels ${Math.abs(feelsLikeDiff)}° cooler`

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      
      <div className="anim-fade-up"
        style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16 }}>
        <div>
          <h1 className="t-city">{currentWeather.city}</h1>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:5 }}>
            <div className="t-country">{currentWeather.country}</div>
            <div style={{
              display:'flex', alignItems:'center', gap:4,
              background:'rgba(0,212,255,0.10)', border:'1px solid rgba(0,212,255,0.28)',
              borderRadius:50, padding:'2px 9px',
            }}>
              <div style={{ width:5, height:5, borderRadius:'50%', background:'#00D4FF',
                animation:'wp-breathe 2s ease-in-out infinite' }}/>
              <span style={{ fontSize:9, color:'rgba(0,212,255,0.85)',
                fontFamily:"'DM Mono',monospace", letterSpacing:1.5 }}>LIVE</span>
            </div>
          </div>
        </div>

        {/* Weather icon — LARGE */}
        <img
          src={getIconUrl(currentWeather.weather.icon, '4x')}
          alt={currentWeather.weather.description}
          style={{
            width:'clamp(80px,11vw,120px)', height:'clamp(80px,11vw,120px)',
            objectFit:'contain', flexShrink:0,
            filter:'drop-shadow(0 4px 24px rgba(255,255,255,0.22))',
            animation:'wp-float 6s ease-in-out infinite',
          }}
        />
      </div>

      {/* Giant temperature */}
      <div className="anim-fade-up d1" style={{ lineHeight:1, display:'flex', alignItems:'flex-start', gap:4 }}>
        <span className="t-temp">{currentWeather.temperature}</span>
        <span className="t-unit" style={{ paddingTop:'clamp(18px,2.6vw,32px)' }}>
          °{unitSym}
        </span>
      </div>

      {/* Description + feels like */}
      <div className="anim-fade-up d2" style={{ display:'flex', flexDirection:'column', gap:5 }}>
        <p className="t-desc">{currentWeather.weather.description}</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'5px 14px' }}>
          <span style={{ fontSize:12, color:'rgba(255,255,255,0.42)',
            fontFamily:"'DM Mono',monospace", fontWeight:300 }}>
            {feelsLabel}
          </span>
          <span style={{ fontSize:12, color:'rgba(255,255,255,0.32)',
            fontFamily:"'DM Mono',monospace" }}>
            H:{currentWeather.tempMax}° · L:{currentWeather.tempMin}°
          </span>
        </div>
      </div>

      {/* Temp range bar */}
      <div className="anim-fade-up d3" style={{
        display:'flex', alignItems:'center', gap:10,
        padding:'11px 16px',
        background:'rgba(255,255,255,0.045)',
        border:'1px solid rgba(255,255,255,0.08)',
        borderRadius:14,
      }}>
        <span style={{ fontSize:12, color:'rgba(255,255,255,0.45)', fontFamily:"'DM Mono',monospace", minWidth:30 }}>
          {currentWeather.tempMin}°
        </span>
        <div style={{ flex:1, height:5, borderRadius:3, background:'rgba(255,255,255,0.09)', overflow:'hidden', position:'relative' }}>
          <div style={{
            position:'absolute', top:0, bottom:0, left:'8%', right:'8%',
            background:'linear-gradient(90deg,#60B4FF,#4ECAA5,#FFB300)',
            borderRadius:3, boxShadow:'0 0 10px rgba(78,202,165,0.4)',
          }}/>
          {(() => {
            const rng = currentWeather.tempMax - currentWeather.tempMin || 1
            const pct = ((currentWeather.temperature - currentWeather.tempMin) / rng) * 84 + 8
            return <div style={{
              position:'absolute', top:'50%', left:`${pct}%`,
              transform:'translate(-50%,-50%)',
              width:11, height:11, borderRadius:'50%', background:'#fff',
              boxShadow:'0 0 8px rgba(255,255,255,0.85)',
            }}/>
          })()}
        </div>
        <span style={{ fontSize:12, color:'rgba(255,255,255,0.45)', fontFamily:"'DM Mono',monospace", minWidth:30, textAlign:'right' }}>
          {currentWeather.tempMax}°
        </span>
      </div>

      {/* Stats 2×2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
        <StatCard icon={Droplets} label="Humidity"
          value={`${currentWeather.humidity}%`}
          sub={currentWeather.humidity > 70 ? 'High — humid' : currentWeather.humidity < 30 ? 'Low — dry' : 'Comfortable'}
          iconColor="rgba(96,180,255,0.85)" delay="d3"/>
        <StatCard icon={Wind}     label="Wind"
          value={`${currentWeather.wind.speed} ${currentWeather.wind.unit}`}
          sub={`Direction ${windDir}${currentWeather.wind.gust ? ` · Gusts ${currentWeather.wind.gust}` : ''}`}
          iconColor="rgba(200,225,255,0.75)" delay="d3"/>
        <StatCard icon={Eye}      label="Visibility"
          value={currentWeather.visibility ? `${currentWeather.visibility} km` : 'N/A'}
          sub={currentWeather.visibility ? (currentWeather.visibility > 10 ? 'Excellent' : currentWeather.visibility > 5 ? 'Good' : 'Reduced') : null}
          iconColor="rgba(180,205,255,0.75)" delay="d4"/>
        <StatCard icon={Gauge}    label="Pressure"
          value={`${currentWeather.pressure}`}
          sub="hPa / millibars"
          iconColor="rgba(160,200,255,0.75)" delay="d4"/>
      </div>

      {/* Sunrise / Sunset */}
      <div className="anim-fade-up d5" style={{ display:'flex', gap:8 }}>
        {[
          { Icon:Sunrise, label:'Sunrise', val:formatTime(currentWeather.sunrise, tz), color:'rgba(255,185,45,0.9)', bg:'rgba(255,185,40,0.12)', border:'rgba(255,185,40,0.22)' },
          { Icon:Sunset,  label:'Sunset',  val:formatTime(currentWeather.sunset,  tz), color:'rgba(255,125,35,0.9)', bg:'rgba(255,120,30,0.12)', border:'rgba(255,120,30,0.22)' },
        ].map(({ Icon, label, val, color, bg, border }) => (
          <div key={label} className="glass-xs" style={{ flex:1, padding:'13px 15px', display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, flexShrink:0, background:bg, border:`1px solid ${border}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Icon size={17} color={color}/>
            </div>
            <div>
              <div className="t-label" style={{ marginBottom:3 }}>{label}</div>
              <div className="t-value" style={{ fontSize:16 }}>{val}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}