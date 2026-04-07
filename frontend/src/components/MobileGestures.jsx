import { useEffect, useRef, useCallback } from 'react'
import useWeatherStore from '../store/weatherStore'
import { useWeather } from '../hooks/useWeather'

// Mobile gesture handler:
// • Swipe left/right on hero → cycle through recent searches
// • Pull down on hero → refresh current weather
// • Swipe up on forecast section → scroll naturally (pass-through)
export default function MobileGestures({ children }) {
  const wrapRef       = useRef(null)
  const touchStart    = useRef(null)
  const touchMove     = useRef(null)
  const pulling       = useRef(false)
  const pullIndicator = useRef(null)

  const { recentSearches, currentWeather } = useWeatherStore()
  const { fetchByCity, fetchByCoords }     = useWeather()

  const refresh = useCallback(() => {
    if (currentWeather?.city) fetchByCity(currentWeather.city)
  }, [currentWeather, fetchByCity])

  const swipeToRecent = useCallback((direction) => {
    if (!recentSearches.length || !currentWeather) return
    const currentIdx = recentSearches.findIndex((s) => s.name === currentWeather.city)
    let nextIdx

    if (direction === 'left') {
      nextIdx = currentIdx < recentSearches.length - 1 ? currentIdx + 1 : 0
    } else {
      nextIdx = currentIdx > 0 ? currentIdx - 1 : recentSearches.length - 1
    }

    const next = recentSearches[nextIdx]
    if (next) fetchByCity(next.name)
  }, [recentSearches, currentWeather, fetchByCity])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return

    function onTouchStart(e) {
      touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      touchMove.current  = null
    }

    function onTouchMove(e) {
      if (!touchStart.current) return
      touchMove.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }

      const dy = touchMove.current.y - touchStart.current.y
      const dx = Math.abs(touchMove.current.x - touchStart.current.x)

      // Pull-to-refresh: downward pull > 60px on hero section, vertical movement dominant
      if (dy > 60 && dx < 40 && window.scrollY < 20) {
        pulling.current = true
        if (pullIndicator.current) {
          const pct = Math.min(dy / 120, 1)
          pullIndicator.current.style.opacity = String(pct)
          pullIndicator.current.style.transform = `translateX(-50%) translateY(${Math.min(dy * 0.4, 48)}px)`
        }
      }
    }

    function onTouchEnd() {
      if (!touchStart.current || !touchMove.current) {
        touchStart.current = null; return
      }

      const dx = touchMove.current.x - touchStart.current.x
      const dy = touchMove.current.y - touchStart.current.y
      const absDx = Math.abs(dx), absDy = Math.abs(dy)

      // Pull-to-refresh
      if (pulling.current) {
        pulling.current = false
        if (pullIndicator.current) {
          pullIndicator.current.style.opacity = '0'
          pullIndicator.current.style.transform = 'translateX(-50%) translateY(0)'
        }
        refresh()
        touchStart.current = null; return
      }

      // Horizontal swipe (city cycling) — min 80px, must be more horizontal than vertical
      if (absDx > 80 && absDx > absDy * 1.6 && window.scrollY < window.innerHeight * 0.5) {
        swipeToRecent(dx < 0 ? 'left' : 'right')
      }

      touchStart.current = null
      touchMove.current  = null
    }

    el.addEventListener('touchstart', onTouchStart, { passive:true })
    el.addEventListener('touchmove',  onTouchMove,  { passive:true })
    el.addEventListener('touchend',   onTouchEnd)

    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove',  onTouchMove)
      el.removeEventListener('touchend',   onTouchEnd)
    }
  }, [refresh, swipeToRecent])

  return (
    <div ref={wrapRef} style={{ position:'relative', minHeight:'100%' }}>
      {/* Pull-to-refresh indicator */}
      <div
        ref={pullIndicator}
        style={{
          position:'fixed', top:72, left:'50%',
          transform:'translateX(-50%) translateY(0)',
          zIndex:300, opacity:0,
          transition:'opacity 0.2s ease',
          pointerEvents:'none',
          display:'flex', alignItems:'center', gap:8,
          background:'rgba(0,0,0,0.55)', backdropFilter:'blur(14px)',
          border:'1px solid rgba(255,255,255,0.14)',
          borderRadius:50, padding:'6px 16px',
        }}
      >
        <div style={{
          width:14, height:14, borderRadius:'50%',
          border:'2px solid rgba(255,255,255,0.3)',
          borderTop:'2px solid #00D4FF',
          animation:'wp-spin 0.8s linear infinite',
        }}/>
        <span style={{
          fontSize:11, color:'rgba(255,255,255,0.7)',
          fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:'uppercase',
        }}>
          Release to refresh
        </span>
      </div>

      {/* Swipe hint — mobile only, dismisses after first swipe */}
      <div id="swipe-hint" style={{
        position:'fixed', bottom:100, left:'50%', transform:'translateX(-50%)',
        zIndex:100, pointerEvents:'none',
        display:'flex', alignItems:'center', gap:8,
        background:'rgba(0,0,0,0.45)', backdropFilter:'blur(12px)',
        border:'1px solid rgba(255,255,255,0.10)',
        borderRadius:50, padding:'6px 14px',
        opacity:0, animation:'swipeHintFade 4s ease-in-out 3s forwards',
      }}>
        <style>{`
          @keyframes swipeHintFade { 0%{opacity:0} 15%{opacity:0.9} 75%{opacity:0.9} 100%{opacity:0} }
        `}</style>
        <span style={{ fontSize:14 }}>←</span>
        <span style={{ fontSize:10, color:'rgba(255,255,255,0.55)',
          fontFamily:"'DM Mono',monospace", letterSpacing:1 }}>Swipe to change city</span>
        <span style={{ fontSize:14 }}>→</span>
      </div>

      {children}
    </div>
  )
}
