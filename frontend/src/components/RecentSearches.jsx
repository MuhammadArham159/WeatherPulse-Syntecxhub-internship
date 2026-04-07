import { History, X, MapPin } from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { useWeather } from '../hooks/useWeather'

export default function RecentSearches() {
  const { recentSearches, clearRecentSearches } = useWeatherStore()
  const { fetchByCity } = useWeather()

  if (!recentSearches || recentSearches.length === 0) return null

  return (
    <div style={{
      background:'rgba(0,0,0,0.20)',
      border:'1px solid rgba(255,255,255,0.08)',
      borderRadius:16,
      backdropFilter:'blur(16px)',
      overflow:'hidden',
    }}>
      {/* Heading */}
      <div style={{
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'9px 14px 8px',
        borderBottom:'1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <History size={12} color="rgba(255,255,255,0.42)"/>
          <span style={{
            fontSize:10, color:'rgba(255,255,255,0.50)',
            fontFamily:"'DM Mono',monospace", letterSpacing:1.8, textTransform:'uppercase',
          }}>Recent</span>
        </div>
        <button onClick={clearRecentSearches} aria-label="Clear"
          style={{
            background:'none', border:'none', cursor:'pointer', padding:2,
            display:'flex', borderRadius:4, transition:'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background='none'}
        >
          <X size={11} color="rgba(255,255,255,0.35)"/>
        </button>
      </div>

      {/* Items */}
      <div style={{ padding:'6px 8px 8px', display:'flex', flexDirection:'column', gap:2 }}>
        {recentSearches.map((s, i) => (
          <button key={i} onClick={() => fetchByCity(s.name)}
            aria-label={`Search ${s.name}`}
            style={{
              display:'flex', alignItems:'center', gap:8,
              width:'100%', padding:'7px 8px',
              background:'none', border:'none', cursor:'pointer',
              borderRadius:10, textAlign:'left',
              transition:'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.07)'}
            onMouseLeave={e => e.currentTarget.style.background='none'}
          >
            <MapPin size={11} color="rgba(78,202,165,0.65)" style={{ flexShrink:0 }}/>
            <span style={{
              fontSize:13, color:'rgba(255,255,255,0.72)',
              fontFamily:"'Syne',sans-serif", fontWeight:500,
            }}>{s.name}</span>
            <span style={{
              fontSize:10, color:'rgba(255,255,255,0.32)',
              fontFamily:"'DM Mono',monospace", marginLeft:'auto',
            }}>{s.country}</span>
          </button>
        ))}
      </div>
    </div>
  )
}