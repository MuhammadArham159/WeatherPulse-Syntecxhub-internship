import { useEffect, useRef } from 'react'
import useWeatherStore from '../store/weatherStore'
const STYLES = `
  @keyframes cloudDrift1 { 0%,100%{transform:translateX(0)} 50%{transform:translateX(22px)} }
  @keyframes cloudDrift2 { 0%,100%{transform:translateX(0)} 50%{transform:translateX(-18px)} }
  @keyframes cloudDrift3 { 0%,100%{transform:translateX(0)} 50%{transform:translateX(14px)} }
  @keyframes sunPulse    { 0%,100%{opacity:0.18;transform:scale(1)} 50%{opacity:0.36;transform:scale(1.1)} }
  @keyframes sunRotate   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes sunRotateR  { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
  @keyframes moonGlow    { 0%,100%{filter:drop-shadow(0 0 18px rgba(210,225,255,0.3))} 50%{filter:drop-shadow(0 0 40px rgba(210,225,255,0.65))} }
  @keyframes starTwinkle { 0%,100%{opacity:0.15;r:1} 50%{opacity:1;r:2} }
  @keyframes rainFall    { 0%{transform:translateY(-50px);opacity:0} 15%{opacity:0.75} 90%{opacity:0.75} 100%{transform:translateY(120px);opacity:0} }
  @keyframes snowFall    { 0%{transform:translateY(-30px) translateX(0);opacity:0} 10%{opacity:0.8} 90%{opacity:0.8} 100%{transform:translateY(700px) translateX(25px);opacity:0} }
  @keyframes boltSplash1 { 0%,78%,84%,100%{opacity:0} 79%,83%{opacity:1} 81%{opacity:0.05} }
  @keyframes boltSplash2 { 0%,65%,72%,100%{opacity:0} 66%,70%{opacity:0.85} 68%{opacity:0.04} }
  @keyframes mistDrift   { 0%,100%{transform:translateX(0);opacity:0.82} 50%{transform:translateX(28px);opacity:1} }
  @keyframes grassSway   { 0%,100%{transform:rotate(-2deg)} 50%{transform:rotate(2deg)} }
  @keyframes cityLight   { 0%,100%{opacity:0.5} 50%{opacity:1} }
  @keyframes doodleStroke { 0%{stroke-dashoffset:2000} 100%{stroke-dashoffset:0} }
`

function SceneDay() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <radialGradient id="dSkyGrad" cx="50%" cy="0%" r="100%">
          <stop offset="0%"   stopColor="#5FC0EC"/>
          <stop offset="45%"  stopColor="#3AA4D8"/>
          <stop offset="100%" stopColor="#1A70A8"/>
        </radialGradient>
        <radialGradient id="dSunHalo" cx="76%" cy="13%" r="28%">
          <stop offset="0%"   stopColor="#FFF8CC" stopOpacity="0.88"/>
          <stop offset="40%"  stopColor="#FFE030" stopOpacity="0.5"/>
          <stop offset="75%"  stopColor="#FFB000" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#FF8000" stopOpacity="0"/>
        </radialGradient>
        <style>{STYLES}</style>
      </defs>

      {/* Sky */}
      <rect width="1440" height="900" fill="url(#dSkyGrad)"/>
      <rect width="1440" height="900" fill="url(#dSunHalo)"/>

      {/* SUN — Doodle style with rough circle + rays */}
      <g transform="translate(1090,118)">
        {/* Outer glow halos */}
        <circle r="120" fill="rgba(255,220,50,0.06)" style={{ animation:'sunPulse 4s ease-in-out infinite' }}/>
        <circle r="85"  fill="rgba(255,200,30,0.10)" style={{ animation:'sunPulse 3.5s ease-in-out 0.5s infinite' }}/>
        <circle r="60"  fill="rgba(255,180,0,0.15)"/>

        {/* Sun core — slightly irregular doodle circle */}
        <circle r="48" fill="#FFE040"/>
        <circle r="44" fill="#FFD200"/>
        <circle r="40" fill="#FFC800"/>

        {/* Doodle rays — outer ring */}
        <g style={{ animation:'sunRotate 22s linear infinite' }}>
          {Array.from({length:12},(_,i) => {
            const a  = (i * 30) * Math.PI / 180
            const r1 = 55, r2 = 78 + (i%2)*8
            return <line key={i}
              x1={r1*Math.cos(a)} y1={r1*Math.sin(a)}
              x2={r2*Math.cos(a)} y2={r2*Math.sin(a)}
              stroke="#FFD700" strokeWidth={i%2===0?4:2.5}
              strokeLinecap="round" opacity={i%2===0?0.9:0.65}/>
          })}
        </g>
        {/* Inner rays — counter-rotate */}
        <g style={{ animation:'sunRotateR 30s linear infinite' }}>
          {Array.from({length:8},(_,i) => {
            const a  = ((i * 45)+22) * Math.PI / 180
            return <line key={i}
              x1={58*Math.cos(a)} y1={58*Math.sin(a)}
              x2={70*Math.cos(a)} y2={70*Math.sin(a)}
              stroke="#FFAA00" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
          })}
        </g>

        {/* Doodle sun face details */}
        <circle cx="12" cy="-10" r="5"  fill="#E8B000" opacity="0.4"/>
        <circle cx="-14" cy="-8" r="4"  fill="#E8B000" opacity="0.35"/>
      </g>

      {/* Cloud 1 — centre-left area */}
      <g style={{ animation:'cloudDrift1 28s ease-in-out infinite' }} transform="translate(320,210)">
        <ellipse cx="0"   cy="0"   rx="110" ry="48" fill="rgba(255,255,255,0.95)"/>
        <ellipse cx="-80" cy="10"  rx="70"  ry="44" fill="#ffffff"/>
        <ellipse cx="80"  cy="12"  rx="65"  ry="40" fill="rgba(255,255,255,0.97)"/>
        <ellipse cx="-30" cy="-35" rx="60"  ry="45" fill="#ffffff"/>
        <ellipse cx="35"  cy="-40" rx="68"  ry="50" fill="#ffffff"/>
        <ellipse cx="0"   cy="-55" rx="45"  ry="38" fill="#ffffff"/>
        {/* Doodle cloud outline */}
        <path d="M-180,20 Q-120,-40 -60,-55 Q0,-70 50,-52 Q95,-70 130,-40 Q170,0 170,18"
          fill="none" stroke="rgba(200,220,240,0.4)" strokeWidth="2.5" strokeLinecap="round"/>
        <ellipse cx="0" cy="22" rx="105" ry="14" fill="rgba(180,210,235,0.22)"/>
      </g>

      {/* Cloud 2 — centre area */}
      <g style={{ animation:'cloudDrift2 36s ease-in-out infinite' }} transform="translate(720,170)">
        <ellipse cx="0"   cy="0"   rx="90"  ry="40" fill="rgba(255,255,255,0.92)"/>
        <ellipse cx="-65" cy="8"   rx="58"  ry="37" fill="#ffffff"/>
        <ellipse cx="65"  cy="10"  rx="55"  ry="34" fill="rgba(255,255,255,0.95)"/>
        <ellipse cx="-20" cy="-32" rx="52"  ry="40" fill="#ffffff"/>
        <ellipse cx="28"  cy="-36" rx="58"  ry="44" fill="#ffffff"/>
        <ellipse cx="0"   cy="-20" rx="140" ry="14" fill="rgba(185,215,238,0.2)"/>
      </g>

      {/* Cloud 3 — far left small */}
      <g style={{ animation:'cloudDrift3 22s ease-in-out infinite' }} transform="translate(100,280)">
        <ellipse cx="0" cy="0"   rx="65"  ry="28" fill="rgba(255,255,255,0.85)"/>
        <ellipse cx="-44" cy="6" rx="42"  ry="26" fill="rgba(255,255,255,0.88)"/>
        <ellipse cx="44"  cy="8" rx="38"  ry="24" fill="rgba(255,255,255,0.85)"/>
        <ellipse cx="0"  cy="-22" rx="40" ry="30" fill="#ffffff"/>
      </g>

      {/* Horizon atmospheric haze */}
      <rect x="0" y="580" width="1440" height="50" fill="rgba(210,240,220,0.14)"/>

      {/* Rolling green hills — doodle style with stroke outlines */}
      {/* Hill 3 — distant */}
      <path d="M0,680 C160,580 340,620 520,660 C700,700 880,620 1060,655 C1240,690 1380,650 1440,640 L1440,900 L0,900 Z"
        fill="#4A9E50" opacity="0.75"/>
      <path d="M0,680 C160,580 340,620 520,660 C700,700 880,620 1060,655 C1240,690 1380,650 1440,640"
        fill="none" stroke="rgba(40,100,45,0.25)" strokeWidth="3" strokeLinecap="round"/>

      {/* Hill 2 */}
      <path d="M0,740 C200,650 400,690 600,720 C800,750 1000,670 1200,710 C1360,740 1440,715 1440,715 L1440,900 L0,900 Z"
        fill="#3D9040"/>
      <path d="M0,740 C200,650 400,690 600,720 C800,750 1000,670 1200,710 C1360,740 1440,715 1440,715"
        fill="none" stroke="rgba(30,80,35,0.3)" strokeWidth="3" strokeLinecap="round"/>

      {/* Hill 1 — foreground */}
      <path d="M0,800 C240,730 460,760 680,785 C900,810 1120,755 1320,790 C1420,805 1440,800 1440,800 L1440,900 L0,900 Z"
        fill="#2E8030"/>
      <path d="M0,800 C240,730 460,760 680,785 C900,810 1120,755 1320,790 C1420,805 1440,800 1440,800"
        fill="none" stroke="rgba(20,70,25,0.35)" strokeWidth="2.5" strokeLinecap="round"/>

      {/* Foreground grass */}
      <path d="M0,850 C180,830 360,845 540,835 C720,825 900,842 1080,832 C1260,822 1380,840 1440,835 L1440,900 L0,900 Z"
        fill="#28701A"/>

      {/* Doodle flowers / grass tufts */}
      {[80,200,350,520,680,820,980,1100,1260,1380].map((x,i) => (
        <g key={i} transform={`translate(${x},${820+i%3*12})`}
          style={{ animation:`grassSway ${2.5+i%3*0.8}s ease-in-out ${i*0.3}s infinite` }}>
          <line x1="0" y1="0" x2="-3" y2="-16" stroke="#1A5A12" strokeWidth="2" strokeLinecap="round"/>
          <line x1="0" y1="0" x2="3"  y2="-14" stroke="#1A5A12" strokeWidth="2" strokeLinecap="round"/>
          <line x1="0" y1="0" x2="0"  y2="-18" stroke="#1A5A12" strokeWidth="2.5" strokeLinecap="round"/>
          {i%3===0 && <circle cx="0" cy="-20" r="4" fill={i%2===0?"#FF9090":"#FFDD40"} opacity="0.9"/>}
        </g>
      ))}

      {/* Birds — simple doodle V shapes */}
      {[[280,120],[440,95],[460,105],[820,140],[840,128]].map(([x,y],i) => (
        <path key={i} d={`M${x},${y} Q${x+10},${y-8} ${x+20},${y}`}
          fill="none" stroke="rgba(30,50,80,0.55)" strokeWidth="1.8" strokeLinecap="round"/>
      ))}
    </svg>
  )
}

//NIGHT SCENE 
function SceneNight() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <radialGradient id="nSky" cx="50%" cy="0%" r="100%">
          <stop offset="0%"   stopColor="#030812"/>
          <stop offset="55%"  stopColor="#04091E"/>
          <stop offset="100%" stopColor="#020610"/>
        </radialGradient>
        <radialGradient id="moonHalo" cx="70%" cy="12%" r="22%">
          <stop offset="0%"  stopColor="rgba(200,220,255,0.07)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
        </radialGradient>
        <style>{STYLES}</style>
      </defs>

      <rect width="1440" height="900" fill="url(#nSky)"/>
      <rect width="1440" height="900" fill="url(#moonHalo)"/>

      {/* Stars — dense field */}
      {[
        {x:60,y:45,r:1.6},{x:180,y:28,r:1.1},{x:300,y:70,r:2.0},{x:420,y:22,r:1.3},
        {x:540,y:58,r:1.7},{x:660,y:35,r:1.0},{x:760,y:72,r:1.5},{x:860,y:25,r:1.8},
        {x:980,y:55,r:1.2},{x:1080,y:38,r:2.1},{x:1200,y:80,r:1.4},{x:1340,y:48,r:1.6},
        {x:130,y:120,r:1.0},{x:260,y:140,r:0.8},{x:400,y:108,r:1.4},{x:580,y:128,r:0.9},
        {x:740,y:98,r:1.6},{x:900,y:135,r:1.1},{x:1040,y:115,r:0.8},{x:1260,y:132,r:1.5},
        {x:40,y:185,r:0.8},{x:360,y:195,r:1.3},{x:680,y:178,r:0.9},{x:1000,y:190,r:1.5},
        {x:1360,y:168,r:1.0},{x:220,y:245,r:0.7},{x:820,y:238,r:1.2},{x:1140,y:255,r:0.8},
        {x:500,y:295,r:1.0},{x:1280,y:278,r:0.7},{x:150,y:320,r:0.9},{x:680,y:310,r:1.1},
        {x:950,y:285,r:0.8},{x:1180,y:305,r:1.3},{x:80,y:360,r:0.7},{x:440,y:345,r:1.0},
      ].map((s,i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r}
          fill="rgba(218,232,255,0.88)"
          style={{ animation:`starTwinkle ${1.5+(i%5)*0.4}s ease-in-out ${i*0.15}s infinite` }}/>
      ))}

      {/* Milky way band — subtle */}
      <ellipse cx="720" cy="180" rx="700" ry="80"
        fill="rgba(80,100,180,0.04)" transform="rotate(-15 720 180)"/>
      <ellipse cx="720" cy="180" rx="500" ry="50"
        fill="rgba(100,120,200,0.03)" transform="rotate(-15 720 180)"/>

      {/* MOON — Doodle illustrated, upper-right area */}
      <g transform="translate(1020,115)" style={{ animation:'moonGlow 5s ease-in-out infinite' }}>
        {/* Moon glow halo */}
        <circle r="90" fill="rgba(200,220,255,0.05)" style={{ animation:'sunPulse 5s ease-in-out infinite' }}/>
        <circle r="65" fill="rgba(200,220,255,0.07)"/>
        {/* Moon disc */}
        <circle r="52" fill="#F0E8C0"/>
        <circle r="48" fill="#EDE5BC"/>
        <circle r="44" fill="#E8DEB4"/>
        {/* Craters — doodle style */}
        <circle cx="12"  cy="-18" r="9"   fill="rgba(160,140,85,0.28)" stroke="rgba(140,120,70,0.2)" strokeWidth="1"/>
        <circle cx="-20" cy="5"   r="7"   fill="rgba(155,135,80,0.24)" stroke="rgba(135,115,65,0.18)" strokeWidth="1"/>
        <circle cx="18"  cy="20"  r="10"  fill="rgba(158,138,82,0.26)" stroke="rgba(138,118,68,0.2)"  strokeWidth="1"/>
        <circle cx="-8"  cy="-28" r="5"   fill="rgba(152,132,78,0.20)"/>
        <circle cx="30"  cy="-5"  r="4"   fill="rgba(152,132,78,0.18)"/>
        {/* Moon doodle outline */}
        <circle r="52" fill="none" stroke="rgba(255,245,200,0.12)" strokeWidth="1.5"/>
        {/* Sheen highlight */}
        <ellipse cx="-16" cy="-18" rx="14" ry="9" fill="rgba(255,255,240,0.25)" transform="rotate(-25 -16 -18)"/>
      </g>

      {/* Night clouds */}
      <g opacity="0.22" style={{ animation:'cloudDrift1 45s ease-in-out infinite' }}>
        <ellipse cx="300" cy="220" rx="160" ry="55" fill="#2A3550"/>
        <ellipse cx="240" cy="238" rx="100" ry="48" fill="#2A3550"/>
        <ellipse cx="362" cy="236" rx="92"  ry="44" fill="#2A3550"/>
        <ellipse cx="300" cy="188" rx="95"  ry="55" fill="#303C5C"/>
      </g>
      <g opacity="0.18" style={{ animation:'cloudDrift2 38s ease-in-out infinite' }}>
        <ellipse cx="600" cy="200" rx="140" ry="48" fill="#252F48"/>
        <ellipse cx="545" cy="218" rx="88"  ry="42" fill="#252F48"/>
        <ellipse cx="655" cy="216" rx="82"  ry="38" fill="#252F48"/>
      </g>

      {/* Silhouette hills / city */}
      <path d="M0,700 C180,620 360,660 560,650 C760,640 940,600 1140,640 C1300,668 1400,650 1440,645 L1440,900 L0,900 Z"
        fill="#060E14"/>
      <path d="M0,760 C240,700 480,730 720,720 C960,710 1200,680 1440,720 L1440,900 L0,900 Z"
        fill="#04080E"/>

      {/* City skyline silhouette */}
      {[
        [80,  710,12,50], [100, 730,8,30], [150, 705,14,55], [200, 720,10,40],
        [280, 700,16,60], [310, 715,10,45], [380, 695,18,65], [430, 710,12,50],
        [520, 698,20,70], [560, 718,10,42], [640, 702,15,58], [700, 720,12,50],
        [780, 694,22,76], [840, 710,12,50], [920, 696,18,64], [980, 716,14,54],
        [1060,700,20,68], [1120,715,10,45], [1180,698,16,62],[1240,712,12,48],
        [1320,696,18,64], [1380,710,10,40],
      ].map(([x,y,w,h],i) => (
        <rect key={i} x={x-w/2} y={y-h} width={w} height={h}
          fill="#03060A"/>
      ))}

      {/* City lights */}
      {[90,160,290,400,540,660,800,950,1080,1200,1340].map((x,i) => (
        <g key={i}>
          <rect x={x-1} y={740+(i%4)*8} width="2.5" height={6+i%3*4}
            fill={`rgba(255,${185+i%3*25},${80+i%4*30},${0.5+i%3*0.15})`}
            style={{ animation:`cityLight ${1.8+i%3*0.6}s ease-in-out ${i*0.18}s infinite` }}/>
          {i%3===0 && (
            <circle cx={x} cy={738+(i%4)*8} r="2.2"
              fill="rgba(255,220,100,0.7)"
              style={{ animation:`cityLight ${2.2+i%3*0.4}s ease-in-out ${i*0.12}s infinite` }}/>
          )}
        </g>
      ))}
    </svg>
  )
}

//SUNRISE SCENE 
function SceneSunrise() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <radialGradient id="srGlow" cx="50%" cy="100%" r="75%">
          <stop offset="0%"   stopColor="#FFD060" stopOpacity="0.95"/>
          <stop offset="28%"  stopColor="#FF8020" stopOpacity="0.72"/>
          <stop offset="60%"  stopColor="#E02868" stopOpacity="0.35"/>
          <stop offset="85%"  stopColor="#481255" stopOpacity="0.15"/>
          <stop offset="100%" stopColor="#050520" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="srSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#08081C"/>
          <stop offset="38%" stopColor="#1E1030"/>
          <stop offset="68%" stopColor="#5C1C1A"/>
          <stop offset="100%" stopColor="#C24020"/>
        </linearGradient>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#srSky)"/>
      <rect width="1440" height="900" fill="url(#srGlow)"/>

      {/* Horizon glow bands */}
      <rect x="0" y="785" width="1440" height="28" fill="rgba(255,200,70,0.40)"/>
      <rect x="0" y="762" width="1440" height="28" fill="rgba(255,155,40,0.25)"/>
      <rect x="0" y="742" width="1440" height="25" fill="rgba(255,110,20,0.15)"/>

      {/* Sun just rising — at horizon centre */}
      <g transform="translate(720,790)">
        <circle r="100" fill="rgba(255,190,40,0.12)"/>
        <circle r="70"  fill="rgba(255,170,30,0.20)"/>
        <circle r="50"  fill="rgba(255,150,20,0.30)"/>
        <circle r="38"  fill="#FFB830"/>
        <circle r="32"  fill="#FFA020"/>
        <circle r="26"  fill="#FF9010"/>
        {/* Rising rays */}
        <g style={{ animation:'sunRotate 20s linear infinite' }}>
          {Array.from({length:10},(_,i) => {
            const a = (i*36-90)*Math.PI/180
            return <line key={i}
              x1={42*Math.cos(a)} y1={42*Math.sin(a)}
              x2={(62+i%2*10)*Math.cos(a)} y2={(62+i%2*10)*Math.sin(a)}
              stroke="#FFD040" strokeWidth={i%2===0?3.5:2} strokeLinecap="round" opacity="0.75"/>
          })}
        </g>
      </g>

      {/* Silhouette rocks / landscape — golden hour style */}
      <path d="M0,850 L90,765 L155,800 L220,730 L300,790 L380,715 L460,770 L540,800 L620,758 L680,810 L760,770 L840,820 L920,748 L1000,808 L1080,766 L1160,828 L1240,758 L1320,812 L1440,780 L1440,900 L0,900 Z"
        fill="#060610"/>
      <path d="M0,880 L120,855 L280,870 L480,858 L680,872 L880,860 L1080,875 L1280,862 L1440,870 L1440,900 L0,900 Z"
        fill="#040408"/>

      {/* Warm clouds at horizon catching sunrise */}
      <g opacity="0.8" style={{ animation:'cloudDrift1 35s ease-in-out infinite' }}>
        <ellipse cx="300" cy="360" rx="170" ry="60" fill="rgba(120,55,38,0.7)"/>
        <ellipse cx="240" cy="378" rx="108" ry="54" fill="rgba(130,60,40,0.7)"/>
        <ellipse cx="362" cy="376" rx="100" ry="50" fill="rgba(128,58,39,0.7)"/>
        <ellipse cx="300" cy="328" rx="106" ry="58" fill="rgba(165,82,52,0.65)"/>
      </g>
      <g opacity="0.78" style={{ animation:'cloudDrift2 28s ease-in-out infinite' }}>
        <ellipse cx="1080" cy="320" rx="185" ry="66" fill="rgba(138,68,44,0.72)"/>
        <ellipse cx="1018" cy="340" rx="118" ry="58" fill="rgba(148,74,46,0.72)"/>
        <ellipse cx="1145" cy="338" rx="108" ry="54" fill="rgba(145,72,45,0.72)"/>
        <ellipse cx="1080" cy="286" rx="115" ry="60" fill="rgba(178,92,56,0.68)"/>
      </g>
    </svg>
  )
}

//SUNSET SCENE
function SceneSunset() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <radialGradient id="ssGlow" cx="68%" cy="98%" r="68%">
          <stop offset="0%"   stopColor="#FFBB40" stopOpacity="0.95"/>
          <stop offset="30%"  stopColor="#FF6818" stopOpacity="0.72"/>
          <stop offset="60%"  stopColor="#C82840" stopOpacity="0.38"/>
          <stop offset="85%"  stopColor="#601050" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#020308" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#030408"/>
          <stop offset="32%" stopColor="#160818"/>
          <stop offset="65%" stopColor="#521010"/>
          <stop offset="100%" stopColor="#A82E10"/>
        </linearGradient>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#ssSky)"/>
      <rect width="1440" height="900" fill="url(#ssGlow)"/>

      {/* Sun partially below horizon — right side */}
      <g transform="translate(980,870)">
        <circle r="110" fill="rgba(255,180,30,0.12)"/>
        <circle r="78"  fill="rgba(255,160,20,0.22)"/>
        <circle r="58"  fill="rgba(255,140,10,0.35)"/>
        <circle r="46"  fill="#FFA020"/>
        <circle r="38"  fill="#FF8810"/>
        {/* Only top portion visible */}
      </g>

      {/* Rock silhouettes — dramatic */}
      <path d="M680,900 L720,820 L760,848 L810,782 L868,830 L920,800 L980,840 L1040,810 L1100,858 L1160,818 L1220,862 L1280,828 L1360,870 L1440,845 L1440,900 Z"
        fill="#030305"/>
      <path d="M0,900 L0,858 L55,826 L115,862 L195,808 L275,848 L355,800 L415,842 L480,878 L555,818 L625,854 L668,834 L680,900 Z"
        fill="#040406"/>

      {/* Warm sunset clouds */}
      <g opacity="0.82" style={{ animation:'cloudDrift1 32s ease-in-out infinite' }}>
        <ellipse cx="480" cy="260" rx="200" ry="72" fill="rgba(158,72,28,0.75)"/>
        <ellipse cx="415" cy="280" rx="128" ry="63" fill="rgba(168,78,30,0.75)"/>
        <ellipse cx="548" cy="278" rx="118" ry="59" fill="rgba(165,76,29,0.75)"/>
        <ellipse cx="480" cy="226" rx="122" ry="64" fill="rgba(195,98,40,0.70)"/>
      </g>
    </svg>
  )
}

// RAIN SCENE
function SceneRain() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <linearGradient id="rnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#171E2A"/>
          <stop offset="100%" stopColor="#0C1218"/>
        </linearGradient>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#rnSky)"/>

      {/* Heavy storm clouds — full coverage */}
      {[
        {x:160,  y:110, rx:230, ry:95,  op:0.96},
        {x:560,  y:92,  rx:275, ry:105, op:0.98},
        {x:980,  y:105, rx:250, ry:92,  op:0.95},
        {x:1330, y:115, rx:220, ry:88,  op:0.92},
        {x:370,  y:175, rx:195, ry:75,  op:0.88},
        {x:780,  y:168, rx:210, ry:80,  op:0.90},
        {x:1140, y:172, rx:200, ry:76,  op:0.88},
      ].map((c,i) => (
        <g key={i} style={{ animation:`cloudDrift${i%3+1} ${30+i*6}s ease-in-out ${i*1.5}s infinite` }}>
          <ellipse cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill={`rgba(50,60,75,${c.op})`}/>
          <ellipse cx={c.x-c.rx*0.3} cy={c.y-c.ry*0.4} rx={c.rx*0.6} ry={c.ry*0.72} fill={`rgba(45,55,70,${c.op})`}/>
          <ellipse cx={c.x+c.rx*0.28} cy={c.y-c.ry*0.35} rx={c.rx*0.55} ry={c.ry*0.68} fill={`rgba(48,58,73,${c.op})`}/>
          <ellipse cx={c.x} cy={c.y+c.ry*0.65} rx={c.rx*0.85} ry={c.ry*0.28} fill={`rgba(32,40,52,0.6)`}/>
        </g>
      ))}

      {/* Doodle raindrops */}
      {Array.from({length:80},(_,i) => (
        <line key={i}
          x1={i*18+8} y1={200+i%5*35}
          x2={i*18-6}  y2={280+i%5*35+85}
          stroke={`rgba(130,185,235,${0.28+i%4*0.11})`}
          strokeWidth={0.8+i%2*0.4} strokeLinecap="round"
          style={{ animation:`rainFall ${0.68+i%4*0.12}s linear ${i%5*0.1}s infinite` }}/>
      ))}

      {/* Puddle reflections */}
      <ellipse cx="380" cy="885" rx="115" ry="10" fill="rgba(75,115,175,0.25)"/>
      <ellipse cx="880" cy="880" rx="88"  ry="9"  fill="rgba(75,115,175,0.20)"/>
      <ellipse cx="1200" cy="888" rx="70" ry="8"  fill="rgba(75,115,175,0.18)"/>

      {/* Hills */}
      <path d="M0,755 C200,668 420,708 640,718 C860,728 1060,658 1280,688 C1380,703 1440,698 1440,698 L1440,900 L0,900 Z"
        fill="#0C1510" opacity="0.92"/>
      <path d="M0,820 C280,760 540,790 800,780 C1060,770 1280,735 1440,768 L1440,900 L0,900 Z"
        fill="#08100C"/>
    </svg>
  )
}

//STORM SCENE
function SceneStorm() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050508"/>
          <stop offset="100%" stopColor="#08080E"/>
        </linearGradient>
        <filter id="stBolt"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#stSky)"/>

      {/* Ultra-dark storm clouds */}
      {[
        {x:170,  y:120, rx:256, ry:112},
        {x:590,  y:100, rx:305, ry:124},
        {x:1020, y:115, rx:285, ry:110},
        {x:1360, y:138, rx:228, ry:98},
        {x:395,  y:205, rx:208, ry:82},
        {x:808,  y:198, rx:228, ry:85},
        {x:1195, y:205, rx:208, ry:80},
      ].map((c,i) => (
        <g key={i}>
          <ellipse cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="rgba(22,22,32,0.99)"/>
          <ellipse cx={c.x-c.rx*0.28} cy={c.y-c.ry*0.38} rx={c.rx*0.58} ry={c.ry*0.72} fill="rgba(18,18,28,0.98)"/>
          <ellipse cx={c.x+c.rx*0.24} cy={c.y-c.ry*0.32} rx={c.rx*0.52} ry={c.ry*0.68} fill="rgba(20,20,30,0.98)"/>
          <ellipse cx={c.x} cy={c.y+c.ry*0.68} rx={c.rx*0.82} ry={c.ry*0.26} fill="rgba(12,12,20,0.82)"/>
        </g>
      ))}

      {/* Lightning bolt 1 */}
      <g style={{ animation:'boltSplash1 6.5s ease-in-out 0.3s infinite', opacity:0 }}>
        <polygon points="648,198 618,328 645,328 622,488 668,302 643,302"
          fill="#FFFDE0" filter="url(#stBolt)"/>
      </g>
      {/* Lightning bolt 2 */}
      <g style={{ animation:'boltSplash2 8.8s ease-in-out 3.5s infinite', opacity:0 }}>
        <polygon points="1035,210 1008,318 1028,318 1012,448 1048,308 1030,308"
          fill="#FFF8CC" opacity="0.88"/>
      </g>

      {/* Heavy rain */}
      {Array.from({length:100},(_,i) => (
        <line key={i}
          x1={i*15+5}  y1={225+i%5*28}
          x2={i*15-10} y2={315+i%5*28+100}
          stroke={`rgba(115,168,218,${0.22+i%4*0.10})`}
          strokeWidth={0.7+i%3*0.3} strokeLinecap="round"
          style={{ animation:`rainFall ${0.58+i%4*0.10}s linear ${i%6*0.07}s infinite` }}/>
      ))}

      <path d="M0,808 C360,748 720,788 1080,768 C1260,758 1380,775 1440,770 L1440,900 L0,900 Z"
        fill="#040408"/>
    </svg>
  )
}

//SNOW SCENE 
function SceneSnow() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <linearGradient id="snSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#D0E8F8"/>
          <stop offset="60%" stopColor="#B5D5EE"/>
          <stop offset="100%" stopColor="#92B8D8"/>
        </linearGradient>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#snSky)"/>

      {/* Snow clouds */}
      {[
        {x:270,  y:125, rx:205, ry:80},
        {x:700,  y:110, rx:245, ry:88},
        {x:1165, y:120, rx:225, ry:82},
        {x:490,  y:198, rx:165, ry:64},
        {x:970,  y:192, rx:175, ry:68},
      ].map((c,i) => (
        <g key={i} style={{ animation:`cloudDrift${i%3+1} ${38+i*6}s ease-in-out ${i*2}s infinite` }}>
          <ellipse cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="rgba(232,244,252,0.96)"/>
          <ellipse cx={c.x-c.rx*0.3} cy={c.y-c.ry*0.4} rx={c.rx*0.62} ry={c.ry*0.73} fill="rgba(238,248,255,0.98)"/>
          <ellipse cx={c.x+c.rx*0.28} cy={c.y-c.ry*0.35} rx={c.rx*0.58} ry={c.ry*0.69} fill="rgba(235,246,254,0.97)"/>
          <ellipse cx={c.x} cy={c.y-c.ry*0.6} rx={c.rx*0.46} ry={c.ry*0.56} fill="#f8fdff"/>
        </g>
      ))}

      {/* Snowflakes */}
      {Array.from({length:60},(_,i) => (
        <circle key={i} cx={i*24+10} cy={210+i%6*55}
          r={2+i%3*1.2} fill="rgba(255,255,255,0.88)"
          style={{ animation:`snowFall ${2.8+i%5*0.7}s linear ${i%7*0.28}s infinite` }}/>
      ))}

      {/* Snow-covered hills */}
      <path d="M0,678 C180,582 380,638 580,648 C780,658 980,594 1180,638 C1340,672 1440,660 1440,660 L1440,900 L0,900 Z"
        fill="#D2E8F5"/>
      <path d="M0,738 C230,668 462,702 692,712 C922,722 1132,668 1352,698 C1420,710 1440,706 1440,706 L1440,900 L0,900 Z"
        fill="#E8F5FF"/>
      {/* Snow top strokes */}
      <path d="M0,736 C230,666 462,700 692,710 C922,720 1132,666 1352,696 C1420,708 1440,704 1440,704"
        fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" opacity="0.9"/>
      <path d="M0,676 C180,580 380,636 580,646 C780,656 980,592 1180,636 C1340,670 1440,658 1440,658"
        fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="6" strokeLinecap="round"/>
      <path d="M0,800 C360,775 720,790 1080,778 C1260,772 1380,782 1440,778 L1440,900 L0,900 Z"
        fill="#F0F9FF"/>

      {/* Pine tree silhouettes */}
      {[80,200,340,540,740,940,1100,1280].map((x,i) => {
        const h = 80+i%3*20
        return (
          <g key={i} transform={`translate(${x},${748-h})`}>
            <polygon points={`0,${h} ${-h*0.35},0 ${h*0.35},0`} fill="#1A3A1A" opacity="0.8"/>
            <polygon points={`0,${h*0.7} ${-h*0.3},${h*0.15} ${h*0.3},${h*0.15}`} fill="#2A5028" opacity="0.85"/>
            <rect x="-3" y={h} width="6" height={h*0.15} fill="#4A2A10" opacity="0.7"/>
            {/* Snow on top */}
            <ellipse cx="0" cy={h*0.1} rx={h*0.22} ry={h*0.08} fill="rgba(240,248,255,0.88)"/>
          </g>
        )
      })}
    </svg>
  )
}

//CLOUDY SCENE 
function SceneCloudy() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <linearGradient id="clSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#28363F"/>
          <stop offset="100%" stopColor="#182430"/>
        </linearGradient>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#clSky)"/>

      {/* Dense overcast cloud layers */}
      {[
        {x:195,  y:95,  rx:305, ry:115, op:0.90},
        {x:680,  y:80,  rx:368, ry:125, op:0.94},
        {x:1200, y:98,  rx:328, ry:112, op:0.90},
        {x:430,  y:195, rx:258, ry:94,  op:0.84},
        {x:912,  y:188, rx:288, ry:98,  op:0.86},
        {x:1400, y:200, rx:220, ry:84,  op:0.82},
        {x:-50,  y:205, rx:210, ry:82,  op:0.80},
      ].map((c,i) => (
        <g key={i} style={{ animation:`cloudDrift${i%3+1} ${32+i*5}s ease-in-out ${i*2.5}s infinite` }}>
          <ellipse cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill={`rgba(68,80,95,${c.op})`}/>
          <ellipse cx={c.x-c.rx*0.28} cy={c.y-c.ry*0.38} rx={c.rx*0.60} ry={c.ry*0.72} fill={`rgba(65,77,92,${c.op})`}/>
          <ellipse cx={c.x+c.rx*0.25} cy={c.y-c.ry*0.32} rx={c.rx*0.55} ry={c.ry*0.68} fill={`rgba(66,78,93,${c.op})`}/>
          <ellipse cx={c.x} cy={c.y+c.ry*0.62} rx={c.rx*0.82} ry={c.ry*0.26} fill={`rgba(48,60,74,0.52)`}/>
        </g>
      ))}

      {/* Moody dark hills */}
      <path d="M0,720 C200,635 420,680 638,690 C858,700 1058,640 1278,668 C1382,682 1440,678 1440,678 L1440,900 L0,900 Z"
        fill="#18221A" opacity="0.92"/>
      <path d="M0,792 C265,725 530,758 798,748 C1068,738 1282,705 1440,742 L1440,900 L0,900 Z"
        fill="#101810"/>
    </svg>
  )
}

//MIST SCENE
function SceneMist() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
      <defs>
        <linearGradient id="msGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9AADB8"/>
          <stop offset="100%" stopColor="#6A8090"/>
        </linearGradient>
        <style>{STYLES}</style>
      </defs>
      <rect width="1440" height="900" fill="url(#msGrad)"/>

      {[340,510,640,760,870].map((y,i) => (
        <rect key={i} x="0" y={y} width="1440" height="75"
          fill={`rgba(195,210,220,${0.32-i*0.04})`}
          style={{ animation:`mistDrift ${8+i*2}s ease-in-out ${i*1.5}s infinite` }}/>
      ))}

      <path d="M0,705 C200,605 440,658 680,668 C920,678 1140,618 1380,648 C1430,655 1440,652 1440,652 L1440,900 L0,900 Z"
        fill="rgba(75,98,88,0.48)"/>
      <path d="M0,790 C280,728 560,758 840,748 C1120,738 1320,712 1440,748 L1440,900 L0,900 Z"
        fill="rgba(55,75,65,0.65)"/>
    </svg>
  )
}

const SCENES = {
  day: SceneDay, sunrise: SceneSunrise, sunset: SceneSunset,
  night: SceneNight, rain: SceneRain, storm: SceneStorm,
  snow: SceneSnow, cloudy: SceneCloudy, mist: SceneMist,
}

const BG_MAP = {
  day:'bg-day', sunrise:'bg-sunrise', sunset:'bg-sunset', night:'bg-night',
  rain:'bg-rain', storm:'bg-storm', snow:'bg-snow', cloudy:'bg-cloudy', mist:'bg-mist',
}

const VIGNETTE_CLASS = {
  day:'vignette-day', sunrise:'', sunset:'', night:'', rain:'',
  storm:'', snow:'vignette-snow', cloudy:'', mist:'vignette-snow',
}

export default function WeatherBackground() {
  const theme     = useWeatherStore((s) => s.theme)
  const canvasRef = useRef(null)
  const animRef   = useRef(null)
  const ptRef     = useRef([])

  const SceneComp = SCENES[theme] || SCENES.day
  const bgClass   = BG_MAP[theme] || 'bg-day'
  const vigClass  = VIGNETTE_CLASS[theme] || ''

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    function resize() {
      canvas.width  = canvas.offsetWidth  || window.innerWidth
      canvas.height = canvas.offsetHeight || window.innerHeight
      build()
    }

    function build() {
      const W = canvas.width, H = canvas.height
      const cfg = {
        day:    {n:45,  t:'dust'  }, sunrise:{n:38,t:'dust'},
        sunset: {n:50,  t:'ember' }, night:  {n:90,t:'star'},
        rain:   {n:170, t:'rain'  }, storm:  {n:220,t:'rain'},
        snow:   {n:110, t:'snow'  }, cloudy: {n:0,  t:'none'},
        mist:   {n:0,   t:'none'  },
      }[theme] || {n:0,t:'none'}

      ptRef.current = Array.from({length:cfg.n}, () => {
        if (cfg.t==='rain') return { x:Math.random()*W, y:Math.random()*H, len:Math.random()*20+7, spd:Math.random()*14+9, op:Math.random()*0.45+0.22, w:Math.random()*1.1+0.4 }
        if (cfg.t==='snow') return { x:Math.random()*W, y:Math.random()*H, r:Math.random()*3.8+1, spd:Math.random()*1.0+0.3, drift:(Math.random()-0.5)*0.8, op:Math.random()*0.72+0.25, sw:Math.random()*0.6 }
        if (cfg.t==='dust') return { x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.8+0.4, spd:Math.random()*0.28+0.07, dx:(Math.random()-0.5)*0.32, op:Math.random()*0.32+0.06 }
        if (cfg.t==='ember') return { x:Math.random()*W, y:H*0.4+Math.random()*H*0.6, r:Math.random()*2.5+0.6, spd:Math.random()*0.5+0.14, dx:(Math.random()-0.5)*0.5, op:Math.random()*0.55+0.15, hue:Math.random()*30+5 }
        if (cfg.t==='star') return { x:Math.random()*W, y:Math.random()*H*0.68, r:Math.random()*1.5+0.2, tw:Math.random()*Math.PI*2, spd:Math.random()*0.024+0.008, base:Math.random()*0.68+0.18 }
        return {}
      })
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    let ltTimer=0, ltFlash=0

    function draw() {
      ctx.clearRect(0,0,canvas.width,canvas.height)
      const W=canvas.width, H=canvas.height
      if (theme==='rain'||theme==='storm') {
        if (theme==='storm') {
          ltTimer++
          if (ltTimer > 180+Math.random()*260) { ltFlash=14; ltTimer=0 }
          if (ltFlash>0) { ctx.fillStyle=`rgba(185,178,95,${(ltFlash/14)*0.13})`; ctx.fillRect(0,0,W,H); ltFlash-- }
        }
        ptRef.current.forEach(p => {
          ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(0.17)
          ctx.strokeStyle=`rgba(128,175,228,${p.op})`; ctx.lineWidth=p.w; ctx.lineCap='round'
          ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,p.len); ctx.stroke(); ctx.restore()
          p.y+=p.spd; p.x+=p.spd*0.17
          if(p.y>H+24){p.y=-24;p.x=Math.random()*W} if(p.x>W+24){p.x=-24}
        })
      } else if (theme==='snow') {
        ptRef.current.forEach(p => {
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
          ctx.fillStyle=`rgba(225,240,255,${p.op})`; ctx.fill()
          p.y+=p.spd; p.x+=p.drift+Math.sin(p.y*0.042+p.sw)*0.5
          if(p.y>H+10){p.y=-10;p.x=Math.random()*W}
          if(p.x<-10){p.x=W+10} if(p.x>W+10){p.x=-10}
        })
      } else if (theme==='day'||theme==='sunrise') {
        ptRef.current.forEach(p => {
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
          ctx.fillStyle=`rgba(255,218,88,${p.op})`; ctx.fill()
          p.y-=p.spd; p.x+=p.dx; if(p.y<-6){p.y=H+6;p.x=Math.random()*W}
        })
      } else if (theme==='sunset') {
        ptRef.current.forEach(p => {
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
          ctx.fillStyle=`hsla(${p.hue},88%,68%,${p.op})`; ctx.fill()
          p.y-=p.spd; p.x+=p.dx
          if(p.y<H*0.08){p.y=H+8;p.x=Math.random()*W;p.op=Math.random()*0.55+0.15}
        })
      } else if (theme==='night') {
        ptRef.current.forEach(p => {
          p.tw+=p.spd; const op=p.base*(0.42+0.58*Math.sin(p.tw))
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
          ctx.fillStyle=`rgba(200,218,255,${op})`; ctx.fill()
        })
      }
      animRef.current = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animRef.current); ro.disconnect() }
  }, [theme])

  return (
    <>
      <div className={`wp-bg ${bgClass}`}/>
      <SceneComp />
      <div className={`wp-vignette ${vigClass}`}/>
      <div className="wp-grain"/>
      <canvas ref={canvasRef} className="wp-particles" style={{ width:'100%', height:'100%' }}/>
    </>
  )
}