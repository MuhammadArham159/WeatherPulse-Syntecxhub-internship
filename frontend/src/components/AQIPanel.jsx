import { Wind, AlertCircle, CheckCircle, Info } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'

const AQI_CONFIG = {
  1: { label:'Good',      desc:'Air quality is excellent. Perfect for outdoor activities.', color:'#4ECAA5', bg:'rgba(78,202,165,0.12)', border:'rgba(78,202,165,0.30)', icon:CheckCircle, barColor:'#4ECAA5' },
  2: { label:'Fair',      desc:'Acceptable quality. Unusually sensitive people should limit prolonged outdoor exertion.', color:'#FFD740', bg:'rgba(255,215,64,0.10)', border:'rgba(255,215,64,0.28)', icon:Info,         barColor:'#FFD740' },
  3: { label:'Moderate',  desc:'Sensitive groups may experience health effects. General public is less likely affected.', color:'#FF9800', bg:'rgba(255,152,0,0.10)',  border:'rgba(255,152,0,0.28)',  icon:AlertCircle,  barColor:'#FF9800' },
  4: { label:'Poor',      desc:'Everyone may begin to experience health effects. Sensitive groups should stay indoors.',  color:'#FF5252', bg:'rgba(255,82,82,0.10)',  border:'rgba(255,82,82,0.28)',  icon:AlertCircle,  barColor:'#FF5252' },
  5: { label:'Very Poor', desc:'Health warning — everyone is likely to be affected. Avoid all outdoor activities.',       color:'#B040FF', bg:'rgba(176,64,255,0.10)', border:'rgba(176,64,255,0.28)', icon:AlertCircle,  barColor:'#B040FF' },
}

const POLLUTANTS = [
  { key:'pm2_5', label:'PM2.5', unit:'μg/m³', good:12,  mod:35  },
  { key:'pm10',  label:'PM10',  unit:'μg/m³', good:54,  mod:154 },
  { key:'no2',   label:'NO₂',   unit:'μg/m³', good:53,  mod:100 },
  { key:'o3',    label:'O₃',    unit:'μg/m³', good:54,  mod:70  },
  { key:'co',    label:'CO',    unit:'μg/m³', good:4400, mod:9400 },
]

function PollutantBar({ label, value, unit, good, mod }) {
  const pct = Math.min(100, (value / (mod * 1.5)) * 100)
  const col  = value <= good ? '#4ECAA5' : value <= mod ? '#FFD740' : '#FF5252'

  return (
    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
      <span style={{
        fontSize:10, color:'rgba(255,255,255,0.40)', fontFamily:"'DM Mono',monospace",
        letterSpacing:0.8, minWidth:44, textAlign:'right',
      }}>{label}</span>
      <div style={{ flex:1, height:4, borderRadius:2, background:'rgba(255,255,255,0.08)', overflow:'hidden' }}>
        <div style={{
          height:'100%', borderRadius:2, background:col,
          width:`${pct}%`, transition:'width 0.8s ease',
          boxShadow:`0 0 6px ${col}60`,
        }}/>
      </div>
      <span style={{
        fontSize:10, color:'rgba(255,255,255,0.50)', fontFamily:"'DM Mono',monospace",
        minWidth:60, textAlign:'right',
      }}>
        {typeof value === 'number' ? value.toFixed(1) : '—'} <span style={{ opacity:0.5 }}>{unit}</span>
      </span>
    </div>
  )
}

export default function AQIPanel() {
  const airQuality = useWeatherStore((s) => s.airQuality)

  if (!airQuality || !airQuality.aqi) return null

  const cfg = AQI_CONFIG[airQuality.aqi] || AQI_CONFIG[1]
  const { icon: StatusIcon } = cfg

  return (
    <div style={{
      background:'rgba(255,255,255,0.038)',
      border:'1px solid rgba(255,255,255,0.10)',
      borderRadius:22, overflow:'hidden',
    }}>
      {/* Heading */}
      <div style={{
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'18px 22px 14px',
        borderBottom:'1px solid rgba(255,255,255,0.07)',
        background:'rgba(255,255,255,0.025)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{
            width:4, height:20, borderRadius:3,
            background:`linear-gradient(180deg,${cfg.color},${cfg.color}66)`,
            boxShadow:`0 0 10px ${cfg.color}55`, flexShrink:0,
          }}/>
          <Wind size={15} color="rgba(255,255,255,0.55)" style={{ flexShrink:0 }}/>
          <span style={{ fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.88)',
            fontFamily:"'Syne',sans-serif" }}>
            Air Quality
          </span>
          <span style={{
            fontSize:10, color:'rgba(255,255,255,0.35)',
            fontFamily:"'DM Mono',monospace", letterSpacing:1.5,
            background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)',
            borderRadius:50, padding:'2px 8px',
          }}>AQI INDEX</span>
        </div>

        {/* AQI badge */}
        <div style={{
          display:'flex', alignItems:'center', gap:6,
          background: cfg.bg, border:`1px solid ${cfg.border}`,
          borderRadius:50, padding:'5px 13px',
        }}>
          <StatusIcon size={13} color={cfg.color}/>
          <span style={{ fontSize:12, fontWeight:700, color:cfg.color,
            fontFamily:"'Syne',sans-serif" }}>
            {cfg.label}
          </span>
        </div>
      </div>

      <div style={{ padding:'18px 22px' }}>
        {/* AQI scale visual */}
        <div style={{ marginBottom:16 }}>
          <div style={{ display:'flex', gap:3, height:8, borderRadius:4, overflow:'hidden', marginBottom:8 }}>
            {[1,2,3,4,5].map((level) => {
              const c = AQI_CONFIG[level]
              return (
                <div key={level} style={{
                  flex:1, background: level === airQuality.aqi ? c.color : `${c.color}30`,
                  borderRadius: level===1?'4px 0 0 4px': level===5?'0 4px 4px 0':'0',
                  transition:'background 0.4s ease',
                  position:'relative',
                }}>
                  {level === airQuality.aqi && (
                    <div style={{
                      position:'absolute', top:'-6px', left:'50%',
                      transform:'translateX(-50%)',
                      width:0, height:0,
                      borderLeft:'5px solid transparent',
                      borderRight:'5px solid transparent',
                      borderTop:`6px solid ${c.color}`,
                    }}/>
                  )}
                </div>
              )
            })}
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            {['Good','Fair','Mod','Poor','V.Poor'].map((l,i) => (
              <span key={i} style={{
                fontSize:8, fontFamily:"'DM Mono',monospace",
                color: i+1===airQuality.aqi ? AQI_CONFIG[i+1].color : 'rgba(255,255,255,0.22)',
                letterSpacing:0.5, fontWeight: i+1===airQuality.aqi ? 500 : 300,
              }}>{l}</span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p style={{
          fontSize:13, color:'rgba(255,255,255,0.58)', lineHeight:1.6,
          margin:'0 0 16px', fontFamily:"'Syne',sans-serif",
        }}>
          {cfg.desc}
        </p>

        {/* Pollutant bars */}
        <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
            <span style={{ fontSize:10, color:'rgba(255,255,255,0.28)',
              fontFamily:"'DM Mono',monospace", letterSpacing:1.5, textTransform:'uppercase' }}>
              Pollutants
            </span>
            <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.06)' }}/>
          </div>
          {POLLUTANTS.map((p) => (
            <PollutantBar
              key={p.key}
              label={p.label}
              value={airQuality.components?.[p.key] ?? null}
              unit={p.unit}
              good={p.good}
              mod={p.mod}
            />
          ))}
        </div>
      </div>
    </div>
  )
}