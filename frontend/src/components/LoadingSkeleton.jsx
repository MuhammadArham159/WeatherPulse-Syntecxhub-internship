function Bone({ w='100%', h=18, r=8, mb=0 }) {
  return (
    <div className="skeleton" style={{
      width:w, height:h, borderRadius:r, marginBottom:mb, flexShrink:0,
    }}/>
  )
}

export default function LoadingSkeleton() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12, width:'100%' }}>
      {/* City */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <div style={{ flex:1 }}>
          <Bone w={180} h={32} r={10} mb={8}/>
          <Bone w={90}  h={14} r={6}/>
        </div>
        <div className="skeleton" style={{ width:76, height:76, borderRadius:'50%', flexShrink:0 }}/>
      </div>

      {/* Temperature */}
      <Bone w={160} h={80} r={14}/>

      {/* Description */}
      <Bone w={220} h={18} r={8} mb={4}/>
      <Bone w={160} h={13} r={6}/>

      {/* Temp range bar */}
      <Bone w="100%" h={38} r={12}/>

      {/* Stats 2×2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
        <Bone h={64} r={14}/>
        <Bone h={64} r={14}/>
        <Bone h={64} r={14}/>
        <Bone h={64} r={14}/>
      </div>

      {/* Sunrise/Sunset */}
      <div style={{ display:'flex', gap:8 }}>
        <Bone h={52} r={14}/>
        <Bone h={52} r={14}/>
      </div>
    </div>
  )
}