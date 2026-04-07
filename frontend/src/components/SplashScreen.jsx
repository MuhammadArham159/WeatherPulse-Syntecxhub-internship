import { useEffect, useState } from 'react'
import useWeatherStore from '../store/weatherStore'

function AnimatedLogo({ size = 160, animate = true }) {
  const s = size
  return (
    <div style={{ position:'relative', width:s, height:s * 0.85 }}>
      <style>{`
        @keyframes boltPulse {
          0%,100% { filter:drop-shadow(0 0 8px rgba(0,212,255,0.9)) drop-shadow(0 0 24px rgba(0,212,255,0.5)); }
          35%     { filter:drop-shadow(0 0 22px rgba(0,212,255,1))   drop-shadow(0 0 70px rgba(0,212,255,0.85)); }
          55%     { filter:drop-shadow(0 0 4px  rgba(0,212,255,0.4)) drop-shadow(0 0 10px rgba(0,212,255,0.25)); }
          70%     { filter:drop-shadow(0 0 32px rgba(0,212,255,1))   drop-shadow(0 0 85px rgba(0,212,255,0.9)); }
        }
        @keyframes boltFlashLogo {
          0%,44%,56%,67%,100% { opacity:1; }
          48%,52%,64%         { opacity:0.10; }
          50%,61%             { opacity:1; }
        }
        @keyframes cloudFloatLogo { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
        @keyframes glowRingLogo   { 0%,100%{opacity:0.28;transform:scale(1)} 50%{opacity:0.65;transform:scale(1.09)} }
        @keyframes sheenSwipe     { 0%{opacity:0;transform:translateX(-90px) skewX(-20deg)} 45%{opacity:0.55} 100%{opacity:0;transform:translateX(90px) skewX(-20deg)} }
        @keyframes sunRaySpinL    { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes sunRaySpinR    { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
      `}</style>

      <svg
        width={s} height={s * 0.85} viewBox="0 0 160 136"
        fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ animation: animate ? 'cloudFloatLogo 4s ease-in-out infinite' : 'none' }}
      >
        <defs>
          <radialGradient id="sp_cloudGrad" cx="50%" cy="45%" r="65%">
            <stop offset="0%"   stopColor="#1E3A6E"/>
            <stop offset="55%"  stopColor="#152C58"/>
            <stop offset="100%" stopColor="#0A1830"/>
          </radialGradient>
          <radialGradient id="sp_cloudEdge" cx="50%" cy="50%" r="52%">
            <stop offset="0%"   stopColor="rgba(40,80,160,0.28)"/>
            <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
          </radialGradient>
          <linearGradient id="sp_boltGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#AAFBFF"/>
            <stop offset="35%"  stopColor="#00D4FF"/>
            <stop offset="100%" stopColor="#0080CC"/>
          </linearGradient>
          <filter id="sp_boltGlow">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="sp_cloudShadow">
            <feDropShadow dx="0" dy="5" stdDeviation="9" floodColor="#000" floodOpacity="0.45"/>
          </filter>
        </defs>

        {/* Glow ring behind cloud */}
        <ellipse cx="80" cy="86" rx="73" ry="39" fill="none"
          stroke="rgba(0,160,255,0.14)" strokeWidth="1.5"
          style={{ animation: animate ? 'glowRingLogo 3.2s ease-in-out infinite' : 'none' }}/>

        {/* Cloud body — layered depth */}
        <ellipse cx="80" cy="93" rx="68" ry="30" fill="#090F1E"/>
        <ellipse cx="52" cy="101" rx="38" ry="26" fill="#0B1728"/>
        <ellipse cx="110" cy="99" rx="34" ry="24" fill="#0B1728"/>
        <ellipse cx="60" cy="79"  rx="40" ry="34" fill="#0E1D36" filter="url(#sp_cloudShadow)"/>
        <ellipse cx="82" cy="67"  rx="52" ry="42" fill="url(#sp_cloudGrad)"/>
        <ellipse cx="102" cy="75" rx="38" ry="34" fill="#162A50"/>
        <ellipse cx="82" cy="47"  rx="32" ry="28" fill="#1C3868"/>
        <ellipse cx="92" cy="37"  rx="22" ry="20" fill="#203C74"/>

        {/* Glass inner sheen */}
        <ellipse cx="80" cy="81" rx="66" ry="32" fill="url(#sp_cloudEdge)" opacity="0.45"/>
        <ellipse cx="65" cy="54" rx="20" ry="9"
          fill="rgba(140,195,255,0.22)" transform="rotate(-25 65 54)"
          style={{ animation: animate ? 'sheenSwipe 4.5s ease-in-out 1.2s infinite' : 'none' }}/>

        {/* Bottom reflection */}
        <ellipse cx="80" cy="114" rx="55" ry="7.5" fill="rgba(0,100,220,0.11)"/>

        {/* Lightning bolt */}
        <polygon points="93,14 68,70 86,70 76,122 107,62 90,62"
          fill="url(#sp_boltGrad)" filter="url(#sp_boltGlow)"
          style={{ animation: animate
            ? 'boltPulse 2.6s ease-in-out infinite, boltFlashLogo 5.5s ease-in-out 1.2s infinite'
            : 'none' }}/>
        <polygon points="93,14 68,70 86,70 76,122 107,62 90,62"
          fill="none" stroke="rgba(0,212,255,0.4)" strokeWidth="2"
          style={{ animation: animate ? 'boltPulse 2.6s ease-in-out infinite' : 'none' }}/>

        {/* Bolt highlight */}
        <polygon points="91,22 80,58 88,58 82,90 98,56 90,56"
          fill="rgba(190,248,255,0.52)"/>
      </svg>
    </div>
  )
}

//Splash Screen 
function SplashScreen() {
  const [phase, setPhase] = useState('in')
  const setSplashDone = useWeatherStore((s) => s.setSplashDone)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('show'), 60)
    const t2 = setTimeout(() => setPhase('out'),  3600)
    const t3 = setTimeout(() => setSplashDone(),  4200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [setSplashDone])

  const visible = phase !== 'in'

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:9999,
      background:'#FFFFFF',
      display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center',
      overflow:'hidden',
      fontFamily:"'Syne', sans-serif",
      transition:'opacity 0.7s ease, transform 0.7s ease',
      opacity:  phase === 'out' ? 0 : 1,
      transform: phase === 'out' ? 'scale(1.03)' : 'scale(1)',
    }}>
      <style>{`
        @keyframes sp_ringExpand  { 0%{transform:translate(-50%,-50%) scale(0.8);opacity:0.5} 100%{transform:translate(-50%,-50%) scale(2.6);opacity:0} }
        @keyframes sp_dotFloat    { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-10px) scale(1.1)} }
        @keyframes sp_dotPulse    { 0%,100%{opacity:0.3;transform:scale(0.65)} 50%{opacity:1;transform:scale(1.25)} }
        @keyframes sp_progressFwd { from{width:0%} to{width:100%} }
        @keyframes sp_fadeSlideUp { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes sp_bgDot       { 0%,100%{opacity:0.06} 50%{opacity:0.12} }
        @keyframes sp_lineGrow    { from{scaleX:0} to{scaleX:1} }
        @keyframes sp_tagReveal   { from{opacity:0;letter-spacing:6px} to{opacity:1;letter-spacing:2.8px} }
      `}</style>

      {/* Subtle dot-grid background pattern */}
      <div style={{
        position:'absolute', inset:0, zIndex:0,
        backgroundImage:'radial-gradient(circle, rgba(0,180,220,0.12) 1px, transparent 1px)',
        backgroundSize:'36px 36px',
        animation:'sp_bgDot 4s ease-in-out infinite',
      }}/>

      {/* Soft colour orbs — very light on white */}
      <div style={{
        position:'absolute', width:500, height:500, borderRadius:'50%',
        background:'radial-gradient(circle, rgba(0,200,240,0.08) 0%, transparent 70%)',
        top:-120, left:-150, zIndex:1, pointerEvents:'none',
      }}/>
      <div style={{
        position:'absolute', width:420, height:420, borderRadius:'50%',
        background:'radial-gradient(circle, rgba(0,170,220,0.06) 0%, transparent 70%)',
        bottom:-100, right:-100, zIndex:1, pointerEvents:'none',
      }}/>

      {/* Expanding rings behind logo */}
      {[0.6, 1.4, 2.4].map((dl,i) => (
        <div key={i} style={{
          position:'absolute', top:'42%', left:'50%',
          width:220, height:220, borderRadius:'50%',
          border:'1.5px solid rgba(0,180,220,0.2)',
          animation:`sp_ringExpand 4.8s ease-out ${dl}s infinite`,
          zIndex:2, pointerEvents:'none',
        }}/>
      ))}

      {/* Logo */}
      <div style={{
        position:'relative', zIndex:10,
        opacity:  visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.88)',
        transition:'opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)',
        marginBottom:20,
        animation: visible ? 'sp_dotFloat 4.5s ease-in-out 1s infinite' : 'none',
      }}>
        <AnimatedLogo size={148} animate={visible}/>
      </div>

      {/* Wordmark — dark on white */}
      <div style={{
        position:'relative', zIndex:10, textAlign:'center',
        opacity:  visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(18px)',
        transition:'opacity 0.9s ease 0.32s, transform 0.9s ease 0.32s',
      }}>
        {/* Main wordmark */}
        <div style={{
          fontSize:44, fontWeight:800, letterSpacing:-2,
          fontFamily:"'Syne', sans-serif",
          lineHeight:1,
        }}>
          <span style={{ color:'#0A1628' }}>Weather</span>
          <span style={{
            background:'linear-gradient(135deg, #00C4EF 0%, #0088CC 55%, #00D8FF 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            filter:'drop-shadow(0 0 12px rgba(0,196,239,0.35))',
          }}>Pulse</span>
        </div>

        {/* Horizontal rule */}
        <div style={{
          width:200, height:1.5, margin:'12px auto 10px',
          background:'linear-gradient(90deg, transparent, rgba(0,180,220,0.4), transparent)',
          transformOrigin:'center',
          animation: visible ? 'sp_lineGrow 1s ease-out 0.8s both' : 'none',
        }}/>

        {/* Tagline */}
        <div style={{
          fontSize:11, color:'rgba(10,22,40,0.42)',
          fontFamily:"'DM Mono', monospace", fontWeight:300,
          animation: visible ? 'sp_tagReveal 1.2s ease-out 0.9s both' : 'none',
          opacity:0,
        }}>
          FEEL THE WEATHER · DON'T JUST SEE IT
        </div>
      </div>

      {/* Loading bar — cyan on light grey track */}
      <div style={{
        position:'absolute', bottom:52, left:'50%', transform:'translateX(-50%)',
        width:220, height:2.5, borderRadius:4,
        background:'rgba(0,0,0,0.07)', overflow:'hidden',
        opacity: visible ? 1 : 0, transition:'opacity 0.5s ease 0.7s',
        zIndex:10,
      }}>
        <div style={{
          height:'100%', borderRadius:4,
          background:'linear-gradient(90deg, #00C4EF, #0088CC)',
          boxShadow:'0 0 10px rgba(0,196,239,0.6)',
          animation:'sp_progressFwd 3.2s ease-out 0.8s forwards',
          width:'0%',
        }}/>
      </div>

      {/* Loading dots */}
      <div style={{
        position:'absolute', bottom:68,
        display:'flex', gap:7, zIndex:10,
        opacity: visible ? 1 : 0, transition:'opacity 0.5s ease 1.1s',
      }}>
        {[0, 0.22, 0.44].map((dl,i) => (
          <div key={i} style={{
            width:7, height:7, borderRadius:'50%',
            background: i===1 ? '#00C4EF' : 'rgba(0,196,239,0.5)',
            animation:`sp_dotPulse 1.4s ease-in-out ${dl}s infinite`,
          }}/>
        ))}
      </div>

      {/* Version badge */}
      <div style={{
        position:'absolute', bottom:24, right:28,
        fontSize:9, color:'rgba(10,22,40,0.25)',
        fontFamily:"'DM Mono', monospace", letterSpacing:2,
        zIndex:10,
        opacity: visible ? 1 : 0, transition:'opacity 0.4s ease 1.3s',
      }}>
        v2.0 · LIVE
      </div>

      {/* Live badge top-right */}
      <div style={{
        position:'absolute', top:28, right:28,
        display:'flex', alignItems:'center', gap:6,
        background:'rgba(0,196,239,0.1)', border:'1.5px solid rgba(0,196,239,0.25)',
        borderRadius:50, padding:'5px 14px',
        zIndex:10,
        opacity: visible ? 1 : 0, transition:'opacity 0.5s ease 1s',
      }}>
        <div style={{
          width:6, height:6, borderRadius:'50%', background:'#00C4EF',
          boxShadow:'0 0 8px rgba(0,196,239,0.8)',
          animation:'sp_dotPulse 1.6s ease-in-out infinite',
        }}/>
        <span style={{ fontSize:10, color:'#0088CC',
          fontFamily:"'DM Mono', monospace", letterSpacing:1.5,
          fontWeight:500 }}>
          LIVE WEATHER
        </span>
      </div>
    </div>
  )
}

export { AnimatedLogo }
export default SplashScreen