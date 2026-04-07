
export function getCityLocalHour(timezone) {
  const cityMs = Date.now() + (timezone || 0) * 1000
  return new Date(cityMs).getUTCHours()
}

export function getCityLocalTime(timezone) {
  const cityMs = Date.now() + (timezone || 0) * 1000
  const d = new Date(cityMs)
  return {
    hours:   d.getUTCHours(),
    minutes: d.getUTCMinutes(),
    seconds: d.getUTCSeconds(),
    day:     d.getUTCDay(),
    date:    d.getUTCDate(),
    month:   d.getUTCMonth(),
    year:    d.getUTCFullYear(),
    d,
  }
}
export function getThemeFromWeather(weather, timezone) {
  if (!weather) return 'day'
  const hour = getCityLocalHour(timezone)
  const id   = weather.id

  // Precipitation 
  if (id >= 200 && id < 300) return 'storm'
  if (id >= 300 && id < 600) return 'rain'
  if (id >= 600 && id < 700) return 'snow'
  if (id >= 700 && id < 800) return 'mist'
  if (id === 804)             return 'cloudy'   
  if (id >= 802 && id < 804)  return 'cloudy'   

  // Time-based for clear
  if (hour >= 5  && hour < 7)  return 'sunrise'
  if (hour >= 7  && hour < 17) return 'day'
  if (hour >= 17 && hour < 20) return 'sunset'
  return 'night'
}
export function getGreeting(timezone) {
  const hour = getCityLocalHour(timezone)
  if (hour >= 5  && hour < 12) return { text:'Good Morning',   emoji:'🌅' }
  if (hour >= 12 && hour < 17) return { text:'Good Afternoon', emoji:'☀️' }
  if (hour >= 17 && hour < 21) return { text:'Good Evening',   emoji:'🌇' }
  return                              { text:'Good Night',      emoji:'🌙' }
}

export function getVibeMessage(weatherId, temp, humidity, windSpeed, timezone) {
  // Use city local hour
  const hour    = timezone !== undefined ? getCityLocalHour(timezone) : new Date().getHours()
  const isNight = hour >= 21 || hour < 5
  const isMorning = hour >= 5 && hour < 10
  const isAfternoon = hour >= 12 && hour < 17
  const isEvening = hour >= 17 && hour < 21

  // NIGHT vibes 
  if (isNight) {
    if (weatherId >= 200 && weatherId < 300)
      return { emoji:'⛈️', rating:'Storm Tonight',   message:'Active storm at night. Stay indoors, close windows and unplug electronics.',           color:'#FFF176' }
    if (weatherId >= 300 && weatherId < 600)
      return { emoji:'🌧️', rating:'Rainy Night',     message:'Rain pattering on the window — ideal white noise for sleep. Stay cosy inside.',       color:'#90CAFF' }
    if (weatherId >= 600 && weatherId < 700)
      return { emoji:'❄️', rating:'Snowy Night',     message:'Snow falling quietly. Roads may ice overnight — plan your morning commute now.',        color:'#C2DCEE' }
    if (temp > 30)
      return { emoji:'🌙', rating:'Warm Night',      message:'Hot and humid tonight. Use a fan or AC — a cooler room means deeper sleep.',           color:'#FFB300' }
    if (temp < 5)
      return { emoji:'🌙', rating:'Cold Night',      message:'Temperature dropping. Extra blankets and warm socks will make tonight comfortable.',    color:'#A8D8FF' }
    return   { emoji:'🌙', rating:'Quiet Night',     message:'Peaceful conditions. Wind down, rest well — perfect sleeping weather.',                 color:'#8AABFF' }
  }

  // MORNING vibes
  if (isMorning) {
    if (weatherId >= 200 && weatherId < 300)
      return { emoji:'⛈️', rating:'Stormy Morning',  message:'Thunderstorm at dawn. Delay outdoor plans and check if it clears by midday.',          color:'#FFF176' }
    if (weatherId >= 300 && weatherId < 600)
      return { emoji:'☔', rating:'Rainy Start',      message:'Wet morning ahead. Grab your umbrella and waterproof jacket before leaving.',          color:'#60B4FF' }
    if (weatherId >= 600 && weatherId < 700)
      return { emoji:'❄️', rating:'Snowy Morning',   message:'Fresh snowfall overnight. Allow extra time for your commute — roads may be slippery.', color:'#C2DCEE' }
    if (temp > 32)
      return { emoji:'☀️', rating:'Hot Early',       message:`Already ${temp}° this morning. It'll be scorching later — plan outdoor tasks now.`,    color:'#FF8C00' }
    if (temp >= 18 && temp <= 28)
      return { emoji:'🏃', rating:'Perfect Morning',  message:'Ideal morning conditions. Great time for a run, walk, or outdoor breakfast.',         color:'#4ECAA5' }
    return   { emoji:'🌤️', rating:'Good Morning',    message:'Nice start to the day. Layers recommended — temperatures may shift later.',            color:'#60D4B4' }
  }

  // AFTERNOON vibes
  if (isAfternoon) {
    if (weatherId >= 200 && weatherId < 300)
      return { emoji:'⛈️', rating:'Afternoon Storm', message:'Active thunderstorm. Move indoors immediately — avoid open areas.',                    color:'#FFF176' }
    if (weatherId >= 300 && weatherId < 600)
      return { emoji:'🌧️', rating:'Rainy Afternoon', message:'Persistent rain — perfect for a café, reading, or deep work indoors.',                 color:'#60B4FF' }
    if (temp > 38)
      return { emoji:'🥵', rating:'Extreme Heat',    message:`${temp}° — dangerous heat. Avoid direct sun between 12–4PM. Hydrate every 20 min.`,   color:'#FF4500' }
    if (temp > 32)
      return { emoji:'😓', rating:'Hot & Humid',     message:'High afternoon heat. Light clothes, sunscreen SPF 50+, and keep water handy.',         color:'#FF8C00' }
    if (humidity > 78)
      return { emoji:'💧', rating:'Very Muggy',      message:'High humidity makes it feel much hotter. Breathable fabrics and shade are essential.', color:'#60B4FF' }
    if (windSpeed > 45)
      return { emoji:'💨', rating:'Windy Afternoon', message:'Strong gusts — hold onto your hat! Avoid cycling and check outdoor furniture.',        color:'#B0C8E8' }
    if (temp >= 18 && temp <= 28 && weatherId >= 800)
      return { emoji:'🌞', rating:'Perfect Afternoon', message:'Ideal conditions. Great for outdoor activities, sports, or a walk.',                  color:'#4ECAA5' }
    return   { emoji:'😊', rating:'All Good',         message:'Comfortable afternoon. Enjoy your day however you like — conditions are fine.',       color:'#4ECAA5' }
  }

  // EVENING vibes
  if (isEvening) {
    if (weatherId >= 200 && weatherId < 300)
      return { emoji:'⛈️', rating:'Stormy Evening',  message:'Evening thunderstorm. Stay indoors and away from windows.',                            color:'#FFF176' }
    if (weatherId >= 300 && weatherId < 600)
      return { emoji:'🌧️', rating:'Rainy Evening',   message:'Evening rain — cosy inside with a hot drink is the move tonight.',                    color:'#60B4FF' }
    if (temp >= 15 && temp <= 25)
      return { emoji:'🌆', rating:'Nice Evening',    message:'Lovely evening weather. Good for a walk, dinner out, or sitting on the balcony.',     color:'#4ECAA5' }
    if (temp > 30)
      return { emoji:'🌡️', rating:'Warm Evening',   message:'Warm night ahead. Stay hydrated and find somewhere cool for the evening.',             color:'#FFB300' }
    return   { emoji:'🌃', rating:'Evening Chill',   message:'Temperature dropping as the sun sets. Grab a light jacket if heading out.',           color:'#8AABFF' }
  }

  // Fallback
  return { emoji:'😊', rating:'All Good', message:'Comfortable conditions. Enjoy your day.', color:'#4ECAA5' }
}
// Wind direction from degrees
export function getWindDirection(deg) {
  return ['N','NE','E','SE','S','SW','W','NW'][Math.round(deg / 45) % 8]
}

export function formatTime(unix, timezone, format = 'time') {
  const cityMs = (unix + (timezone || 0)) * 1000
  const d      = new Date(cityMs)
  if (format === 'hour') {
    const h = d.getUTCHours()
    return `${h % 12 || 12}${h >= 12 ? 'PM' : 'AM'}`
  }
  const hh = String(d.getUTCHours()).padStart(2,'0')
  const mm = String(d.getUTCMinutes()).padStart(2,'0')
  return `${hh}:${mm}`
}

export function getIconUrl(code, size = '2x') {
  return `https://openweathermap.org/img/wn/${code}@${size}.png`
}

export function debounce(fn, delay) {
  let t
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay) }
}

export function isSevereWeather(id, wind, temp) {
  return (id >= 200 && id < 300) || wind > 60 || temp > 42 || temp < -15
}

export function getUVLabel(uv) {
  if (uv <= 2)  return { label:'Low',       color:'#4ECAA5' }
  if (uv <= 5)  return { label:'Moderate',  color:'#FFB300' }
  if (uv <= 7)  return { label:'High',      color:'#FF8C00' }
  if (uv <= 10) return { label:'Very High', color:'#E53935' }
  return              { label:'Extreme',    color:'#8E24AA' }
}