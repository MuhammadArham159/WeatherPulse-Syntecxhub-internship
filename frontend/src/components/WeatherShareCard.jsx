import { useState, useRef, useCallback } from 'react'
import { Share2, Download, X, Copy, Check } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { getIconUrl, getWindDirection } from '../utils/helpers'

function ShareModal({ onClose }) {
  const currentWeather = useWeatherStore((s) => s.currentWeather)
  const theme          = useWeatherStore((s) => s.theme)
  const units          = useWeatherStore((s) => s.units)
  const [copied, setCopied] = useState(false)
  const cardRef = useRef(null)

  const THEME_GRADIENTS = {
    day:    'linear-gradient(135deg,#1A6EA8 0%,#0C4870 50%,#061828 100%)',
    sunrise:'linear-gradient(135deg,#6A1C14 0%,#A83010 50%,#C86020 100%)',
    sunset: 'linear-gradient(135deg,#5A1010 0%,#981808 50%,#C84810 100%)',
    night:  'linear-gradient(135deg,#030812 0%,#060E24 50%,#040A1C 100%)',
    rain:   'linear-gradient(135deg,#0C1620 0%,#142030 50%,#0A1420 100%)',
    storm:  'linear-gradient(135deg,#050508 0%,#08080E 50%,#040408 100%)',
    snow:   'linear-gradient(135deg,#A8C8E0 0%,#C8DFF0 50%,#E0EEF8 100%)',
    cloudy: 'linear-gradient(135deg,#1C2830 0%,#243040 50%,#1A2438 100%)',
    mist:   'linear-gradient(135deg,#7A9098 0%,#92A8B0 50%,#A8BAC0 100%)',
  }

  const ACCENT_COLORS = {
    day:'#FFB300', sunrise:'#FF8040', sunset:'#FF6020',
    night:'#60B4FF', rain:'#60B4FF', storm:'#FFF176',
    snow:'#A8D8FF', cloudy:'#90A8C0', mist:'#B0C8D8',
  }

  const gradient = THEME_GRADIENTS[theme] || THEME_GRADIENTS.day
  const accent   = ACCENT_COLORS[theme]   || '#00D4FF'
  const isSnow   = theme === 'snow'
  const textCol  = isSnow ? '#0A1828' : '#ffffff'
  const textSub  = isSnow ? 'rgba(10,24,40,0.55)' : 'rgba(255,255,255,0.55)'

  if (!currentWeather) return null

  const unitSym = units === 'metric' ? '°C' : '°F'
  const now     = new Date().toLocaleDateString('en-US',{ weekday:'long', day:'numeric', month:'long' })

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}?city=${encodeURIComponent(currentWeather.city)}`
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch (_) {}
  }

  async function handleShare() {
    const shareData = {
      title: `WeatherPulse — ${currentWeather.city}`,
      text:  `${currentWeather.city}: ${currentWeather.temperature}${unitSym}, ${currentWeather.weather.description}. Check WeatherPulse for live forecast.`,
      url:   window.location.href,
    }
    if (navigator.share) {
      try { await navigator.share(shareData) } catch (_) {}
    } else {
      handleCopyLink()
    }
  }

  function handleDownload() {
    const el = cardRef.current
    if (!el) return
    // Use html-to-image via CDN — print to canvas
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
    script.onload = () => {
      window.html2canvas(el, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        allowTaint: true,
      }).then((canvas) => {
        const a = document.createElement('a')
        a.download = `weatherpulse-${currentWeather.city.toLowerCase()}.png`
        a.href = canvas.toDataURL('image/png')
        a.click()
      })
    }
    document.head.appendChild(script)
  }

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:500,
      background:'rgba(0,0,0,0.75)', backdropFilter:'blur(16px)',
      display:'flex', alignItems:'center', justifyContent:'center',
      padding:20,
    }}>
      <div style={{
        width:'100%', maxWidth:440,
        background:'rgba(8,14,30,0.97)',
        border:'1px solid rgba(255,255,255,0.12)',
        borderRadius:26, overflow:'hidden',
        boxShadow:'0 32px 80px rgba(0,0,0,0.6)',
        animation:'profileSlideIn 0.32s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {/* Modal header */}
        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'18px 22px 14px',
          borderBottom:'1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:9 }}>
            <Share2 size={16} color="rgba(255,255,255,0.6)"/>
            <span style={{ fontSize:15, fontWeight:700, color:'#fff',
              fontFamily:"'Syne',sans-serif" }}>Share Weather Card</span>
          </div>
          <button onClick={onClose} style={{
            background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)',
            borderRadius:10, color:'rgba(255,255,255,0.6)', cursor:'pointer',
            width:30, height:30, display:'flex', alignItems:'center', justifyContent:'center',
          }}><X size={14}/></button>
        </div>

        {/* Weather card preview */}
        <div style={{ padding:'20px 22px 14px' }}>
          <div ref={cardRef} style={{
            borderRadius:20, overflow:'hidden',
            background:gradient,
            padding:'28px 24px',
            position:'relative',
            minHeight:220,
            boxShadow:'0 8px 32px rgba(0,0,0,0.4)',
          }}>
            {/* Background accent orb */}
            <div style={{
              position:'absolute', top:-40, right:-40,
              width:200, height:200, borderRadius:'50%',
              background:`radial-gradient(circle,${accent}22 0%,transparent 70%)`,
              pointerEvents:'none',
            }}/>

            {/* Logo watermark */}
            <div style={{
              position:'absolute', top:16, right:16,
              display:'flex', alignItems:'center', gap:5,
            }}>
              <span style={{ fontSize:11, fontWeight:800, color:'rgba(255,255,255,0.45)',
                fontFamily:"'Syne',sans-serif" }}>Weather<span style={{ color:accent }}>Pulse</span></span>
            </div>

            {/* City */}
            <div style={{ marginBottom:6 }}>
              <h2 style={{ fontSize:24, fontWeight:800, color:textCol, margin:0, letterSpacing:-0.8,
                fontFamily:"'Syne',sans-serif" }}>{currentWeather.city}</h2>
              <p style={{ fontSize:11, color:textSub, margin:'3px 0 0',
                fontFamily:"'DM Mono',monospace", letterSpacing:1.5, textTransform:'uppercase' }}>
                {currentWeather.country} · {now}
              </p>
            </div>

            {/* Temp + icon */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:12 }}>
              <div>
                <div style={{ display:'flex', alignItems:'flex-start', gap:2 }}>
                  <span style={{ fontSize:72, fontWeight:200, color:textCol, letterSpacing:-6,
                    lineHeight:0.9, fontFamily:"'Syne',sans-serif" }}>
                    {currentWeather.temperature}
                  </span>
                  <span style={{ fontSize:28, fontWeight:200, color:textSub, marginTop:8 }}>
                    {unitSym}
                  </span>
                </div>
                <p style={{ fontSize:14, color:textSub, margin:'6px 0 0', textTransform:'capitalize',
                  fontFamily:"'Syne',sans-serif" }}>
                  {currentWeather.weather.description}
                </p>
              </div>
              <img src={getIconUrl(currentWeather.weather.icon,'4x')} alt=""
                style={{ width:88, height:88, objectFit:'contain',
                  filter:'drop-shadow(0 4px 16px rgba(0,0,0,0.25))' }}/>
            </div>

            {/* Stats strip */}
            <div style={{
              display:'flex', gap:0,
              marginTop:16, paddingTop:14,
              borderTop:`1px solid ${isSnow ? 'rgba(10,24,40,0.12)' : 'rgba(255,255,255,0.10)'}`,
            }}>
              {[
                { label:'Humidity', value:`${currentWeather.humidity}%` },
                { label:'Wind', value:`${currentWeather.wind.speed} ${currentWeather.wind.unit}` },
                { label:'Feels Like', value:`${currentWeather.feelsLike}${unitSym}` },
                { label:'Pressure', value:`${currentWeather.pressure} hPa` },
              ].map((stat,i) => (
                <div key={i} style={{ flex:1, paddingRight: i<3?12:0 }}>
                  <div style={{ fontSize:9, color:textSub, fontFamily:"'DM Mono',monospace",
                    letterSpacing:0.8, textTransform:'uppercase', marginBottom:2 }}>{stat.label}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:textCol,
                    fontFamily:"'Syne',sans-serif" }}>{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display:'flex', gap:10, padding:'0 22px 22px' }}>
          <button onClick={handleShare} style={{
            flex:1, padding:'12px 16px', borderRadius:14,
            background:`linear-gradient(135deg,${accent}28,${accent}14)`,
            border:`1px solid ${accent}45`,
            color:accent, cursor:'pointer',
            fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700,
            display:'flex', alignItems:'center', justifyContent:'center', gap:7,
            transition:'all 0.2s',
          }}
          onMouseEnter={e=>e.currentTarget.style.background=`linear-gradient(135deg,${accent}40,${accent}22)`}
          onMouseLeave={e=>e.currentTarget.style.background=`linear-gradient(135deg,${accent}28,${accent}14)`}
          >
            <Share2 size={15}/> Share
          </button>

          <button onClick={handleDownload} style={{
            flex:1, padding:'12px 16px', borderRadius:14,
            background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)',
            color:'rgba(255,255,255,0.80)', cursor:'pointer',
            fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700,
            display:'flex', alignItems:'center', justifyContent:'center', gap:7,
            transition:'background 0.2s',
          }}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.13)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.07)'}
          >
            <Download size={15}/> Download
          </button>

          <button onClick={handleCopyLink} style={{
            padding:'12px 14px', borderRadius:14,
            background: copied ? 'rgba(78,202,165,0.18)' : 'rgba(255,255,255,0.06)',
            border: copied ? '1px solid rgba(78,202,165,0.40)' : '1px solid rgba(255,255,255,0.10)',
            color: copied ? '#4ECAA5' : 'rgba(255,255,255,0.60)', cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
            transition:'all 0.2s',
          }}>
            {copied ? <Check size={15}/> : <Copy size={15}/>}
          </button>
        </div>
      </div>
    </div>
  )
}

// Trigger button
export default function WeatherShareButton() {
  const [open, setOpen] = useState(false)
  const currentWeather  = useWeatherStore((s) => s.currentWeather)

  if (!currentWeather) return null

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Share weather card"
        title="Share weather"
        style={{
          display:'flex', alignItems:'center', gap:6,
          background:'rgba(255,255,255,0.08)',
          border:'1px solid rgba(255,255,255,0.14)',
          borderRadius:12, padding:'7px 13px',
          cursor:'pointer', color:'rgba(255,255,255,0.72)',
          fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:600,
          backdropFilter:'blur(14px)',
          transition:'background 0.2s, border-color 0.2s',
          flexShrink:0,
        }}
        onMouseEnter={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.24)' }}
        onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.14)' }}
      >
        <Share2 size={14}/>
        <span style={{ display:'none' }}>Share</span>
      </button>

      {open && <ShareModal onClose={() => setOpen(false)}/>}
    </>
  )
}