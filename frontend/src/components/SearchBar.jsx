import { useState, useRef, useEffect, useCallback } from 'react'
import { Search, MapPin, X, Loader2, Navigation } from 'lucide-react'
import { useWeather } from '../hooks/useWeather'
import { debounce } from '../utils/helpers'
import useWeatherStore from '../store/weatherStore'

export default function SearchBar() {
  const [query,       setQuery]       = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [open,        setOpen]        = useState(false)
  const [searching,   setSearching]   = useState(false)
  const [focused,     setFocused]     = useState(false)

  const inputRef = useRef(null)
  const wrapRef  = useRef(null)

  const { fetchByCity, fetchByCoords, fetchSuggestions } = useWeather()
  const loading = useWeatherStore((s) => s.loading)

  const debouncedFetch = useCallback(
    debounce(async (q) => {
      if (q.length < 2) { setSuggestions([]); return }
      setSearching(true)
      const res = await fetchSuggestions(q)
      setSuggestions(res)
      setOpen(res.length > 0)
      setSearching(false)
    }, 400),
    [fetchSuggestions]
  )

  function handleChange(e) {
    const val = e.target.value
    setQuery(val)
    if (val.length < 2) { setSuggestions([]); setOpen(false) }
    else debouncedFetch(val)
  }

  function handleSelect(s) {
    setQuery(s.displayName)
    setOpen(false); setSuggestions([])
    fetchByCity(s.name)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!query.trim()) return
    setOpen(false); fetchByCity(query.trim())
  }

  function handleGeolocate() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (p) => fetchByCoords(p.coords.latitude, p.coords.longitude),
      () => {}
    )
  }

  function handleClear() {
    setQuery(''); setSuggestions([]); setOpen(false)
    inputRef.current?.focus()
  }

  useEffect(() => {
    function outside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false); setFocused(false)
      }
    }
    document.addEventListener('mousedown', outside)
    return () => document.removeEventListener('mousedown', outside)
  }, [])

  return (
    <div ref={wrapRef} className="wp-search-wrap">
      <form onSubmit={handleSubmit}>
        <div className="wp-search-bar">
          {/* Search icon or spinner */}
          <div style={{ flexShrink:0, display:'flex', alignItems:'center' }}>
            {loading || searching
              ? <Loader2 size={16} color="rgba(78,202,165,0.9)"
                  style={{ animation:'wp-spin 0.9s linear infinite' }}/>
              : <Search size={16} color={focused ? 'rgba(78,202,165,0.85)' : 'rgba(255,255,255,0.4)'}
                  style={{ transition:'color 0.2s' }}/>
            }
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            onFocus={() => setFocused(true)}
            placeholder="Search city or country…"
            autoComplete="off"
            aria-label="Search for a city"
            className="wp-search-input"
          />

          {/* Clear button */}
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              style={{
                background:'rgba(255,255,255,0.08)',
                border:'none', borderRadius:'50%',
                width:20, height:20, cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center',
                flexShrink:0, transition:'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.16)'}
              onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.08)'}
            >
              <X size={11} color="rgba(255,255,255,0.6)"/>
            </button>
          )}

          <div className="wp-search-divider"/>

          {/* Geolocate button */}
          <button
            type="button"
            onClick={handleGeolocate}
            aria-label="Use my location"
            title="Use my location"
            style={{
              background:'none', border:'none', cursor:'pointer',
              display:'flex', alignItems:'center', gap:5,
              color:'rgba(255,255,255,0.5)', flexShrink:0,
              padding:'2px 4px', borderRadius:8,
              fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:500,
              transition:'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color='rgba(78,202,165,0.9)'}
            onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.5)'}
          >
            <Navigation size={14}/>
            <span style={{ display:'none', '@media(minWidth:700px)':{display:'inline'} }}>
              Locate
            </span>
          </button>
        </div>
      </form>

      {/* Suggestions dropdown */}
      {open && suggestions.length > 0 && (
        <div className="wp-search-dropdown">
          {/* Header */}
          <div style={{
            padding:'10px 16px 8px',
            borderBottom:'1px solid rgba(255,255,255,0.06)',
          }}>
            <span style={{
              fontSize:9, color:'rgba(255,255,255,0.28)',
              fontFamily:"'DM Mono',monospace", letterSpacing:2, textTransform:'uppercase',
            }}>
              {suggestions.length} location{suggestions.length > 1 ? 's' : ''} found
            </span>
          </div>

          {/* Results */}
          {suggestions.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSelect(s)}
              aria-label={`Select ${s.displayName}`}
              style={{
                display:'flex', alignItems:'center', gap:12,
                width:'100%', padding:'12px 16px',
                background:'none', border:'none',
                cursor:'pointer', textAlign:'left',
                borderBottom: i < suggestions.length-1
                  ? '1px solid rgba(255,255,255,0.05)'
                  : 'none',
                transition:'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(78,202,165,0.07)'}
              onMouseLeave={e => e.currentTarget.style.background='none'}
            >
              {/* Pin dot */}
              <div style={{
                width:28, height:28, borderRadius:'50%',
                background:'rgba(78,202,165,0.12)',
                border:'1px solid rgba(78,202,165,0.22)',
                display:'flex', alignItems:'center', justifyContent:'center',
                flexShrink:0,
              }}>
                <MapPin size={12} color="rgba(78,202,165,0.85)"/>
              </div>

              <div style={{ flex:1, minWidth:0 }}>
                <div style={{
                  fontSize:14, fontWeight:600, color:'rgba(255,255,255,0.90)',
                  fontFamily:"'Syne',sans-serif",
                  overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
                }}>
                  {s.name}
                </div>
                <div style={{
                  fontSize:11, color:'rgba(255,255,255,0.38)',
                  fontFamily:"'DM Mono',monospace", letterSpacing:0.5, marginTop:2,
                }}>
                  {s.state ? `${s.state}, ` : ''}{s.country}
                </div>
              </div>

              {/* Country badge */}
              <div style={{
                fontSize:10, color:'rgba(255,255,255,0.35)',
                background:'rgba(255,255,255,0.06)',
                border:'1px solid rgba(255,255,255,0.08)',
                borderRadius:6, padding:'2px 8px',
                fontFamily:"'DM Mono',monospace", letterSpacing:1,
                flexShrink:0,
              }}>
                {s.country}
              </div>
            </button>
          ))}

          {/* Footer hint */}
          <div style={{
            padding:'8px 16px 10px',
            borderTop:'1px solid rgba(255,255,255,0.06)',
            textAlign:'center',
          }}>
            <span style={{
              fontSize:9, color:'rgba(255,255,255,0.2)',
              fontFamily:"'DM Mono',monospace", letterSpacing:1.5,
            }}>
              PRESS ENTER TO SEARCH · ESC TO CLOSE
            </span>
          </div>
        </div>
      )}
    </div>
  )
}