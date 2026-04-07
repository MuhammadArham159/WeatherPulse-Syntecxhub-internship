import useWeatherStore from '../store/weatherStore'

function UnitToggle() {
  const { units, setUnits } = useWeatherStore()

  function toggle() {
    setUnits(units === 'metric' ? 'imperial' : 'metric')
  }

  return (
    <button onClick={toggle} aria-label="Toggle temperature unit"
      style={{
        display:'flex', alignItems:'center', gap:1,
        background:'rgba(255,255,255,0.1)',
        border:'1px solid rgba(255,255,255,0.18)',
        borderRadius:12, backdropFilter:'blur(16px)',
        WebkitBackdropFilter:'blur(16px)',
        padding:'8px 14px', cursor:'pointer',
        fontFamily:"'Outfit',sans-serif",
        fontSize:14, fontWeight:500,
        boxShadow:'0 2px 12px rgba(0,0,0,0.2)',
        flexShrink:0,
      }}>
      <span style={{ color: units==='metric' ? '#fff' : 'rgba(255,255,255,0.35)', transition:'color 0.2s' }}>°C</span>
      <span style={{ color:'rgba(255,255,255,0.25)', margin:'0 5px' }}>/</span>
      <span style={{ color: units==='imperial' ? '#fff' : 'rgba(255,255,255,0.35)', transition:'color 0.2s' }}>°F</span>
    </button>
  )
}

export default UnitToggle