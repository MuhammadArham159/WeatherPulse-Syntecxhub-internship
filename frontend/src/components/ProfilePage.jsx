import { useState, useRef } from 'react'
import {
  Camera, Edit3, Check, X, Sparkles, Zap, Award,
  Heart, Cloud, TrendingUp, Droplets, Wind, Map,
  Moon, Sun, Umbrella, Snowflake, Star
} from 'lucide-react'
import useWeatherStore from '../store/weatherStore'
import { getGreeting, getCityLocalHour } from '../utils/helpers'

//Weather IQ Quiz
const QUIZ = [
  { q:'What causes thunder?',                         opts:['Clouds colliding','Rapid air expansion from lightning','Wind breaking sound barrier','Rain hitting ground'],           ans:1 },
  { q:'Which cloud type brings heavy rain?',          opts:['Cirrus','Cumulus','Cumulonimbus','Stratus'],                                                                           ans:2 },
  { q:'What is the eye of a hurricane?',              opts:['The deadliest part','A calm low-pressure center','Outer rain bands','A high-pressure zone'],                           ans:1 },
  { q:'What scale rates tornado intensity?',          opts:['Richter','Beaufort','Fujita','Saffir-Simpson'],                                                                        ans:2 },
  { q:'What is a haboob?',                            opts:['A tropical storm','A sandstorm wall','A type of hail','A sea breeze'],                                                 ans:1 },
  { q:'What causes a rainbow?',                       opts:['Reflection only','Refraction & reflection in droplets','Cloud dispersion','UV scattering'],                            ans:1 },
  { q:'At what temperature does water freeze at sea level?', opts:['0°C','-4°C','2°C','4°C'],                                                                                     ans:0 },
]

function QuizModal({ onClose }) {
  const [idx,    setIdx]    = useState(0)
  const [picked, setPicked] = useState(null)
  const [score,  setScore]  = useState(0)
  const [done,   setDone]   = useState(false)

  const q = QUIZ[idx]

  function choose(i) {
    if (picked !== null) return
    setPicked(i)
    if (i === q.ans) setScore((s) => s + 1)
    setTimeout(() => {
      if (idx + 1 >= QUIZ.length) setDone(true)
      else { setIdx((n) => n + 1); setPicked(null) }
    }, 900)
  }

  const pct    = Math.round((score / QUIZ.length) * 100)
  const medal  = pct >= 85 ? '🏆' : pct >= 60 ? '🥈' : '🌱'
  const grade  = pct >= 85 ? 'Weather Expert!' : pct >= 60 ? 'Solid Knowledge' : 'Keep Learning'

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:600,
      background:'rgba(0,0,0,0.72)', backdropFilter:'blur(14px)',
      display:'flex', alignItems:'center', justifyContent:'center', padding:20,
    }}>
      <div style={{
        width:'100%', maxWidth:480,
        background:'linear-gradient(145deg,rgba(10,20,50,0.98),rgba(6,12,30,0.98))',
        border:'1px solid rgba(255,255,255,0.12)',
        borderRadius:26, padding:'30px 28px',
        boxShadow:'0 32px 80px rgba(0,0,0,0.6)',
        position:'relative',
        animation:'profileSlideIn 0.35s cubic-bezier(0.16,1,0.3,1)',
      }}>
        <button onClick={onClose} style={{
          position:'absolute', top:16, right:16,
          background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)',
          borderRadius:10, color:'rgba(255,255,255,0.6)', cursor:'pointer',
          width:32, height:32, display:'flex', alignItems:'center', justifyContent:'center',
        }}><X size={15}/></button>

        {!done ? (
          <>
            {/* Quiz header */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <Zap size={16} color="#FFB300"/>
                <span style={{ fontSize:14, fontWeight:700, color:'#fff', fontFamily:"'Syne',sans-serif" }}>
                  Weather IQ
                </span>
              </div>
              <span style={{ fontSize:12, color:'rgba(255,255,255,0.4)',
                fontFamily:"'DM Mono',monospace" }}>
                {idx+1} / {QUIZ.length}
              </span>
            </div>

            {/* Progress bar */}
            <div style={{ height:3, background:'rgba(255,255,255,0.08)', borderRadius:2, marginBottom:22, overflow:'hidden' }}>
              <div style={{
                height:'100%', borderRadius:2,
                background:'linear-gradient(90deg,#00D4FF,#4ECAA5)',
                width:`${((idx)/QUIZ.length)*100}%`,
                transition:'width 0.4s ease',
              }}/>
            </div>

            <p style={{ fontSize:17, fontWeight:700, color:'#fff', marginBottom:20,
              lineHeight:1.45, fontFamily:"'Syne',sans-serif" }}>{q.q}</p>

            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {q.opts.map((opt,i) => {
                let bg = 'rgba(255,255,255,0.055)', border = 'rgba(255,255,255,0.09)', col = 'rgba(255,255,255,0.82)'
                if (picked !== null) {
                  if (i===q.ans)   { bg='rgba(78,202,165,0.2)'; border='rgba(78,202,165,0.6)'; col='#4ECAA5' }
                  else if (i===picked) { bg='rgba(220,60,60,0.18)'; border='rgba(220,60,60,0.5)'; col='#FF9090' }
                }
                return (
                  <button key={i} onClick={()=>choose(i)} style={{
                    padding:'12px 16px', borderRadius:13, textAlign:'left',
                    background:bg, border:`1px solid ${border}`, color:col,
                    fontFamily:"'Syne',sans-serif", fontSize:14,
                    cursor: picked!==null ? 'default' : 'pointer',
                    transition:'all 0.22s ease',
                  }}>
                    <span style={{ marginRight:10, opacity:0.45, fontFamily:"'DM Mono',monospace" }}>
                      {String.fromCharCode(65+i)}.
                    </span>
                    {opt}
                  </button>
                )
              })}
            </div>

            <p style={{ marginTop:14, fontSize:12, color:'rgba(255,255,255,0.32)',
              textAlign:'right', fontFamily:"'DM Mono',monospace" }}>
              Score: {score} pts
            </p>
          </>
        ) : (
          <div style={{ textAlign:'center', padding:'16px 0' }}>
            <div style={{ fontSize:68, marginBottom:16 }}>{medal}</div>
            <h2 style={{ fontSize:30, fontWeight:800, color:'#fff', marginBottom:8,
              fontFamily:"'Syne',sans-serif" }}>{score}/{QUIZ.length}</h2>
            <p style={{ fontSize:15, color:'rgba(255,255,255,0.55)', marginBottom:4,
              fontFamily:"'Syne',sans-serif" }}>{pct}% — {grade}</p>
            <div style={{ display:'flex', gap:10, justifyContent:'center', marginTop:24 }}>
              <button onClick={()=>{setIdx(0);setPicked(null);setScore(0);setDone(false)}} style={{
                padding:'10px 24px', borderRadius:12, cursor:'pointer',
                background:'rgba(0,212,255,0.15)', border:'1px solid rgba(0,212,255,0.35)',
                color:'#00D4FF', fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:600,
              }}>Play Again</button>
              <button onClick={onClose} style={{
                padding:'10px 24px', borderRadius:12, cursor:'pointer',
                background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)',
                color:'rgba(255,255,255,0.65)', fontFamily:"'Syne',sans-serif", fontSize:13,
              }}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Weather Fact rotator ──────────────────────────────────────────────────────
const FACTS = [
  '⚡ A lightning bolt is 5× hotter than the surface of the sun.',
  '❄️ No two snowflakes are exactly alike due to molecular variation.',
  '🌪️ Tornadoes can travel faster than 480 km/h.',
  '🌈 A full rainbow is a complete circle — ground hides the rest.',
  '💧 A single thunderstorm can drop 500,000 tons of water.',
  '🌬️ Highest wind speed recorded: 408 km/h in Australia, 1996.',
  '🌡️ Hottest temperature ever: 56.7°C in Death Valley, 1913.',
  '🥶 Coldest ever recorded: -89.2°C in Antarctica.',
  '🌩️ Earth is struck by lightning ~100 times per second.',
  '☁️ A typical cumulus cloud weighs ~500,000 kg yet floats.',
  '🌫️ Fog is simply a cloud formed at ground level.',
  '🌊 The Bhola Cyclone of 1970 killed 500,000 people.',
]

const MOODS = [
  {emoji:'😄', label:'Great', color:'#4ECAA5'},
  {emoji:'🙂', label:'Good',  color:'#60B4FF'},
  {emoji:'😐', label:'Okay',  color:'#FFB300'},
  {emoji:'😔', label:'Meh',   color:'#FF8C00'},
  {emoji:'😴', label:'Tired', color:'#9090C0'},
]

const WEATHER_PERSONALITIES = [
  "☀️ Sunshine Soul — You radiate warmth wherever you go.",
  "🌧️ Rain Lover — You find beauty in grey skies and petrichor.",
  "❄️ Snow Spirit — You love calm, quiet, and cosy moments.",
  "⛈️ Storm Chaser — You thrive on intensity and excitement!",
  "🌤️ Silver Lining — You find the bright side in any forecast.",
  "🌪️ Free Spirit — Unpredictable and full of energy.",
]

// ── Main Profile Component ────────────────────────────────────────────────────
export default function ProfilePage({ onClose }) {
  const currentWeather  = useWeatherStore((s) => s.currentWeather)
  const recentSearches  = useWeatherStore((s) => s.recentSearches)
  const theme           = useWeatherStore((s) => s.theme)

  const [name,     setName]     = useState(() => localStorage.getItem('wp_name')   || 'Explorer')
  const [bio,      setBio]      = useState(() => localStorage.getItem('wp_bio')    || 'Weather enthusiast & cloud watcher ☁️')
  const [avatar,   setAvatar]   = useState(() => localStorage.getItem('wp_avatar') || null)
  const [editing,  setEditing]  = useState(false)
  const [tempName, setTempName] = useState(name)
  const [tempBio,  setTempBio]  = useState(bio)
  const [mood,     setMood]     = useState(() => localStorage.getItem('wp_mood') || null)
  const [quiz,     setQuiz]     = useState(false)
  const [factIdx,  setFactIdx]  = useState(() => new Date().getDay() % FACTS.length)
  const [personality, setPersonality] = useState(null)

  const fileRef = useRef(null)
  const tz      = currentWeather?.timezone ?? 0
  const greeting = getGreeting(tz)
  const hour     = tz !== null ? getCityLocalHour(tz) : new Date().getHours()
  const isNight  = hour >= 21 || hour < 5

  // Theme-based accent colour
  const THEME_ACCENT = {
    day:'#FFB300', sunrise:'#FF8C42', sunset:'#FF6820',
    night:'#60B4FF', rain:'#60B4FF', storm:'#FFF176',
    snow:'#A8D8FF', cloudy:'#90A8C0', mist:'#B0C8D8',
  }[theme] || '#00D4FF'

  function saveProfile() {
    setName(tempName); setBio(tempBio)
    localStorage.setItem('wp_name', tempName)
    localStorage.setItem('wp_bio',  tempBio)
    setEditing(false)
  }

  function handleAvatar(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setAvatar(ev.target.result)
      localStorage.setItem('wp_avatar', ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  function selectMood(m) {
    setMood(m); localStorage.setItem('wp_mood', m)
  }

  function spinPersonality() {
    const p = WEATHER_PERSONALITIES[Math.floor(Math.random() * WEATHER_PERSONALITIES.length)]
    setPersonality(p)
  }

  const initials = name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0,2) || 'WP'
  const citiesVisited = recentSearches.length
  const quizzesDone   = Number(localStorage.getItem('wp_quizzes') || 0)

  // Days active
  const joined = Number(localStorage.getItem('wp_joined') || 0)
  const daysActive = joined ? Math.max(1, Math.floor((Date.now()-joined)/86400000)) : 1

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:400,
      background:'rgba(0,0,0,0.6)',
      backdropFilter:'blur(18px)',
      display:'flex', alignItems:'flex-start', justifyContent:'flex-end',
      padding:14,
    }}>
      <style>{`
        @keyframes profileSlideIn { from{opacity:0;transform:translateX(32px)} to{opacity:1;transform:translateX(0)} }
        @keyframes avatarShine    { 0%,100%{opacity:0} 50%{opacity:0.7} }
      `}</style>

      <div style={{
        width:'100%', maxWidth:420,
        height:'calc(100vh - 28px)',
        background:`linear-gradient(160deg,
          rgba(${isNight?'4,8,22':'6,14,32'},0.97) 0%,
          rgba(${isNight?'2,5,14':'4,10,24'},0.99) 100%)`,
        border:'1px solid rgba(255,255,255,0.11)',
        borderLeft:`3px solid ${THEME_ACCENT}40`,
        borderRadius:24, overflow:'hidden',
        display:'flex', flexDirection:'column',
        boxShadow:`0 24px 80px rgba(0,0,0,0.55), 0 0 40px ${THEME_ACCENT}15`,
        animation:'profileSlideIn 0.38s cubic-bezier(0.16,1,0.3,1)',
      }}>

        {/* ── Header */}
        <div style={{
          padding:'18px 20px 14px',
          borderBottom:'1px solid rgba(255,255,255,0.07)',
          background:`linear-gradient(135deg,${THEME_ACCENT}10,transparent)`,
          display:'flex', alignItems:'center', justifyContent:'space-between',
          flexShrink:0,
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{
              width:8, height:28, borderRadius:3,
              background:`linear-gradient(180deg,${THEME_ACCENT},${THEME_ACCENT}60)`,
              boxShadow:`0 0 10px ${THEME_ACCENT}50`,
            }}/>
            <span style={{ fontSize:16, fontWeight:800, color:'#fff',
              fontFamily:"'Syne',sans-serif" }}>My Profile</span>
          </div>
          <button onClick={onClose} style={{
            background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.11)',
            borderRadius:10, color:'rgba(255,255,255,0.6)', cursor:'pointer',
            padding:'5px 12px', fontFamily:"'Syne',sans-serif", fontSize:13,
            display:'flex', alignItems:'center', gap:5,
            transition:'background 0.15s',
          }}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.07)'}
          >
            <X size={13}/> Close
          </button>
        </div>

        {/* ── Scrollable body  */}
        <div style={{ flex:1, overflowY:'auto', padding:'18px 20px',
          scrollbarWidth:'none', msOverflowStyle:'none' }}>

          {/* Greeting banner */}
          <div style={{
            background:`linear-gradient(135deg,${THEME_ACCENT}18,${THEME_ACCENT}08)`,
            border:`1px solid ${THEME_ACCENT}28`,
            borderRadius:18, padding:'14px 18px', marginBottom:18,
            display:'flex', alignItems:'center', gap:12,
          }}>
            <span style={{ fontSize:30 }}>{greeting.emoji}</span>
            <div>
              <p style={{ fontSize:19, fontWeight:800, color:'#fff', margin:0,
                letterSpacing:-0.5, fontFamily:"'Syne',sans-serif" }}>
                {greeting.text}, {name.split(' ')[0]}!
              </p>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.42)', margin:'3px 0 0',
                fontFamily:"'DM Mono',monospace" }}>
                {currentWeather
                  ? `${currentWeather.temperature}° in ${currentWeather.city} · ${currentWeather.weather.description}`
                  : 'Welcome back to WeatherPulse'}
              </p>
            </div>
          </div>

          {/* Avatar + info */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:20 }}>
            {/* Avatar */}
            <div style={{ position:'relative', marginBottom:14 }}>
              <div style={{
                width:96, height:96, borderRadius:'50%',
                background: avatar ? 'transparent'
                  : `linear-gradient(135deg,${THEME_ACCENT}60,${THEME_ACCENT}30)`,
                border:`3px solid ${THEME_ACCENT}55`,
                overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center',
                cursor:'pointer', boxShadow:`0 0 20px ${THEME_ACCENT}30`,
                transition:'box-shadow 0.2s',
              }}
              onClick={() => fileRef.current?.click()}
              onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 0 32px ${THEME_ACCENT}55`}
              onMouseLeave={e=>e.currentTarget.style.boxShadow=`0 0 20px ${THEME_ACCENT}30`}
              >
                {avatar
                  ? <img src={avatar} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                  : <span style={{ fontSize:34, fontWeight:800, color:'#fff',
                      fontFamily:"'Syne',sans-serif" }}>{initials}</span>
                }
              </div>
              {/* Camera badge */}
              <div style={{
                position:'absolute', bottom:2, right:2,
                width:28, height:28, borderRadius:'50%',
                background: THEME_ACCENT,
                display:'flex', alignItems:'center', justifyContent:'center',
                cursor:'pointer', border:'2px solid rgba(4,10,24,1)',
                boxShadow:`0 2px 8px rgba(0,0,0,0.4)`,
                transition:'transform 0.15s',
              }}
              onClick={() => fileRef.current?.click()}
              onMouseEnter={e=>e.currentTarget.style.transform='scale(1.1)'}
              onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}
              >
                <Camera size={13} color="#fff"/>
              </div>
              <input ref={fileRef} type="file" accept="image/*"
                style={{ display:'none' }} onChange={handleAvatar}/>
            </div>

            {/* Name / bio */}
            {!editing ? (
              <div style={{ textAlign:'center' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, marginBottom:6 }}>
                  <h2 style={{ fontSize:22, fontWeight:800, color:'#fff', margin:0,
                    fontFamily:"'Syne',sans-serif" }}>{name}</h2>
                  <button onClick={() => { setEditing(true); setTempName(name); setTempBio(bio) }}
                    style={{ background:'none', border:'none', cursor:'pointer', padding:4,
                      borderRadius:6, transition:'background 0.15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.08)'}
                    onMouseLeave={e=>e.currentTarget.style.background='none'}
                  >
                    <Edit3 size={14} color="rgba(255,255,255,0.4)"/>
                  </button>
                </div>
                <p style={{ fontSize:13, color:'rgba(255,255,255,0.48)', lineHeight:1.55,
                  maxWidth:260, textAlign:'center', fontFamily:"'Syne',sans-serif" }}>
                  {bio}
                </p>
              </div>
            ) : (
              <div style={{ width:'100%' }}>
                <input value={tempName} onChange={(e) => setTempName(e.target.value)}
                  placeholder="Your name"
                  style={{
                    width:'100%', background:'rgba(255,255,255,0.07)',
                    border:`1px solid ${THEME_ACCENT}40`, borderRadius:12,
                    color:'#fff', fontFamily:"'Syne',sans-serif", fontSize:15,
                    padding:'10px 14px', outline:'none', marginBottom:8,
                  }}/>
                <textarea value={tempBio} onChange={(e) => setTempBio(e.target.value)}
                  placeholder="Your bio..." rows={3}
                  style={{
                    width:'100%', background:'rgba(255,255,255,0.07)',
                    border:`1px solid ${THEME_ACCENT}40`, borderRadius:12,
                    color:'#fff', fontFamily:"'Syne',sans-serif", fontSize:13,
                    padding:'10px 14px', outline:'none', resize:'none', marginBottom:10,
                  }}/>
                <div style={{ display:'flex', gap:8 }}>
                  <button onClick={saveProfile} style={{
                    flex:1, padding:'9px', borderRadius:11,
                    background:`${THEME_ACCENT}22`, border:`1px solid ${THEME_ACCENT}50`,
                    color: THEME_ACCENT, cursor:'pointer',
                    fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:600,
                    display:'flex', alignItems:'center', justifyContent:'center', gap:6,
                  }}><Check size={14}/> Save</button>
                  <button onClick={() => { setEditing(false); setTempName(name); setTempBio(bio) }} style={{
                    flex:1, padding:'9px', borderRadius:11,
                    background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)',
                    color:'rgba(255,255,255,0.55)', cursor:'pointer',
                    fontFamily:"'Syne',sans-serif", fontSize:13,
                    display:'flex', alignItems:'center', justifyContent:'center', gap:6,
                  }}><X size={14}/> Cancel</button>
                </div>
              </div>
            )}
          </div>

          {/* Stats row */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:18 }}>
            {[
              { icon:Map,        label:'Cities',      value:citiesVisited, color:'#60B4FF'  },
              { icon:Award,      label:'Quizzes',     value:quizzesDone,   color:'#FFB300'  },
              { icon:TrendingUp, label:'Days Active', value:daysActive,    color: THEME_ACCENT },
            ].map(({ icon:Icon, label, value, color },i) => (
              <div key={i} style={{
                background:'rgba(255,255,255,0.05)',
                border:'1px solid rgba(255,255,255,0.08)',
                borderRadius:16, padding:'12px 10px', textAlign:'center',
              }}>
                <Icon size={18} color={color} style={{ marginBottom:6 }}/>
                <div style={{ fontSize:24, fontWeight:800, color:'#fff', lineHeight:1,
                  fontFamily:"'Syne',sans-serif" }}>{value}</div>
                <div style={{ fontSize:9, color:'rgba(255,255,255,0.35)', marginTop:3,
                  letterSpacing:0.8, textTransform:'uppercase', fontFamily:"'DM Mono',monospace" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Mood tracker */}
          <div style={{
            background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
            borderRadius:18, padding:'14px 16px', marginBottom:14,
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:12 }}>
              <div style={{ width:3, height:14, borderRadius:2,
                background:'linear-gradient(#FFB300,#FF8C00)', boxShadow:'0 0 8px rgba(255,179,0,0.4)' }}/>
              <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.80)',
                fontFamily:"'Syne',sans-serif" }}>Today's Mood</span>
            </div>
            <div style={{ display:'flex', gap:7, justifyContent:'space-between' }}>
              {MOODS.map((m) => (
                <button key={m.label} onClick={() => selectMood(m.label)} style={{
                  flex:1, padding:'10px 4px',
                  background: mood===m.label ? `${m.color}20` : 'rgba(255,255,255,0.04)',
                  border:`1px solid ${mood===m.label ? m.color+'50' : 'rgba(255,255,255,0.07)'}`,
                  borderRadius:13, cursor:'pointer',
                  display:'flex', flexDirection:'column', alignItems:'center', gap:4,
                  transition:'all 0.2s',
                  boxShadow: mood===m.label ? `0 0 12px ${m.color}30` : 'none',
                }}>
                  <span style={{ fontSize:22 }}>{m.emoji}</span>
                  <span style={{ fontSize:9, color: mood===m.label ? m.color : 'rgba(255,255,255,0.38)',
                    fontFamily:"'DM Mono',monospace", letterSpacing:0.5 }}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Fact of the day */}
          <div style={{
            background:`linear-gradient(135deg,rgba(0,212,255,0.07),rgba(78,202,165,0.05))`,
            border:`1px solid rgba(0,212,255,0.18)`,
            borderRadius:18, padding:'14px 16px', marginBottom:14,
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:10 }}>
              <div style={{ width:3, height:14, borderRadius:2,
                background:'linear-gradient(#00D4FF,#0088CC)', boxShadow:'0 0 8px rgba(0,212,255,0.4)' }}/>
              <Zap size={13} color="#FFB300"/>
              <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.80)',
                fontFamily:"'Syne',sans-serif" }}>Fact of the Day</span>
            </div>
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.75)', lineHeight:1.62,
              margin:0, fontFamily:"'Syne',sans-serif" }}>
              {FACTS[factIdx]}
            </p>
            <button onClick={() => setFactIdx((i) => (i+1)%FACTS.length)} style={{
              marginTop:10, padding:'5px 14px', borderRadius:8, fontSize:11,
              background:'rgba(0,212,255,0.10)', border:'1px solid rgba(0,212,255,0.2)',
              color:'rgba(0,212,255,0.8)', cursor:'pointer',
              fontFamily:"'DM Mono',monospace", letterSpacing:0.5,
              transition:'background 0.15s',
            }}>Next fact →</button>
          </div>

          {/* Fun Zone */}
          <div style={{
            background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
            borderRadius:18, padding:'14px 16px', marginBottom:14,
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:12 }}>
              <div style={{ width:3, height:14, borderRadius:2,
                background:`linear-gradient(${THEME_ACCENT},${THEME_ACCENT}60)`,
                boxShadow:`0 0 8px ${THEME_ACCENT}50` }}/>
              <Sparkles size={13} color="rgba(255,255,255,0.5)"/>
              <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.80)',
                fontFamily:"'Syne',sans-serif" }}>Fun Zone</span>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {/* Quiz button */}
              <button onClick={() => {
                setQuiz(true)
                const prev = Number(localStorage.getItem('wp_quizzes')||0)
                localStorage.setItem('wp_quizzes', String(prev+1))
                if (!localStorage.getItem('wp_joined')) localStorage.setItem('wp_joined', String(Date.now()))
              }} style={{
                padding:'13px 16px', borderRadius:14, textAlign:'left',
                background:'linear-gradient(135deg,rgba(0,212,255,0.12),rgba(78,202,165,0.08))',
                border:'1px solid rgba(0,212,255,0.22)', color:'#fff',
                cursor:'pointer', fontFamily:"'Syne',sans-serif",
                display:'flex', alignItems:'center', gap:12,
                transition:'background 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={e=>{e.currentTarget.style.background='linear-gradient(135deg,rgba(0,212,255,0.2),rgba(78,202,165,0.14))';e.currentTarget.style.boxShadow='0 4px 20px rgba(0,212,255,0.15)'}}
              onMouseLeave={e=>{e.currentTarget.style.background='linear-gradient(135deg,rgba(0,212,255,0.12),rgba(78,202,165,0.08))';e.currentTarget.style.boxShadow='none'}}
              >
                <Award size={22} color="#FFB300"/>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, marginBottom:2 }}>Weather IQ Quiz ⚡</div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.42)',
                    fontFamily:"'DM Mono',monospace" }}>7 questions · Test your meteorology</div>
                </div>
              </button>

              {/* Personality spinner */}
              <button onClick={spinPersonality} style={{
                padding:'13px 16px', borderRadius:14, textAlign:'left',
                background:'rgba(255,180,50,0.07)', border:'1px solid rgba(255,180,50,0.18)',
                color:'#fff', cursor:'pointer', fontFamily:"'Syne',sans-serif",
                display:'flex', alignItems:'center', gap:12,
                transition:'background 0.15s',
              }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(255,180,50,0.14)'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(255,180,50,0.07)'}
              >
                <Heart size={22} color="#FF8888"/>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, marginBottom:2 }}>Weather Personality 🔮</div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.42)',
                    fontFamily:"'DM Mono',monospace" }}>Discover your weather persona</div>
                </div>
              </button>

              {/* Personality result */}
              {personality && (
                <div style={{
                  padding:'12px 14px', borderRadius:13,
                  background:'rgba(255,200,80,0.08)', border:'1px solid rgba(255,200,80,0.20)',
                  fontSize:13, color:'rgba(255,255,255,0.82)',
                  fontFamily:"'Syne',sans-serif", lineHeight:1.55,
                }}>
                  {personality}
                </div>
              )}
            </div>
          </div>

          {/* Current weather mini card */}
          {currentWeather && (
            <div style={{
              background:`linear-gradient(135deg,${THEME_ACCENT}12,${THEME_ACCENT}06)`,
              border:`1px solid ${THEME_ACCENT}28`,
              borderRadius:18, padding:'14px 16px',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:12 }}>
                <div style={{ width:3, height:14, borderRadius:2,
                  background:`linear-gradient(${THEME_ACCENT},${THEME_ACCENT}60)` }}/>
                <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.75)',
                  fontFamily:"'Syne',sans-serif" }}>Your City Right Now</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontSize:36, fontWeight:200, color:'#fff', letterSpacing:-2,
                    lineHeight:1, fontFamily:"'Syne',sans-serif" }}>
                    {currentWeather.temperature}°
                  </div>
                  <div style={{ fontSize:13, color:'rgba(255,255,255,0.52)',
                    textTransform:'capitalize', fontFamily:"'Syne',sans-serif", marginTop:3 }}>
                    {currentWeather.weather.description}
                  </div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.32)', marginTop:2,
                    fontFamily:"'DM Mono',monospace" }}>
                    {currentWeather.city}, {currentWeather.country}
                  </div>
                </div>
                <img src={`https://openweathermap.org/img/wn/${currentWeather.weather.icon}@2x.png`}
                  alt="icon" style={{ width:68, height:68, objectFit:'contain',
                    filter:`drop-shadow(0 0 12px ${THEME_ACCENT}40)` }}/>
              </div>
              <div style={{ display:'flex', gap:16, marginTop:10 }}>
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.42)',
                  display:'flex', alignItems:'center', gap:4, fontFamily:"'DM Mono',monospace" }}>
                  <Droplets size={12}/>{currentWeather.humidity}%
                </span>
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.42)',
                  display:'flex', alignItems:'center', gap:4, fontFamily:"'DM Mono',monospace" }}>
                  <Wind size={12}/>{currentWeather.wind.speed} {currentWeather.wind.unit}
                </span>
              </div>
            </div>
          )}
{/* ── Minimal Earth Credit Line ──────────────────────────────── */}
<div style={{
  marginTop: 40,
  padding: '20px 0',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 12,
  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
  position: 'relative'
}}>
  {/* Heart & World Emoji Pair */}
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: 10,
    fontSize: 22 
  }}>
    <span style={{ 
      animation: 'wp-heart-beat 1.5s ease-in-out infinite',
      display: 'inline-block' 
    }}>❤️</span>
    <span style={{ color: 'rgba(255,255,255,0.2)' }}>for the</span>
    <span style={{ 
      animation: 'wp-earth-rotate 15s linear infinite',
      display: 'inline-block' 
    }}>🌍</span>
  </div>


  <style>{`
    @keyframes wp-heart-beat {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.18); }
    }
    @keyframes wp-earth-rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `}</style>
</div>

<div style={{ height: 24 }}/>
          <div style={{ height:24 }}/>
        </div>
      </div>

      {quiz && <QuizModal onClose={() => setQuiz(false)}/>}
    </div>
  )
}