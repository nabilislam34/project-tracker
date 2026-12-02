const buildings = [
  { x: 0, w: 90, h: 260 },
  { x: 80, w: 60, h: 380 },
  { x: 135, w: 110, h: 220 },
  { x: 240, w: 70, h: 470 },
  { x: 305, w: 120, h: 300 },
  { x: 420, w: 80, h: 410 },
  { x: 495, w: 140, h: 250 },
  { x: 630, w: 70, h: 520 },
  { x: 695, w: 110, h: 330 },
  { x: 800, w: 90, h: 440 },
  { x: 885, w: 130, h: 270 },
  { x: 1010, w: 75, h: 490 },
  { x: 1080, w: 120, h: 350 },
  { x: 1195, w: 85, h: 420 },
  { x: 1275, w: 125, h: 290 },
]

const windowColors = ['#18e0ff', '#ff2e88', '#d4a64a']

const windows = []
buildings.forEach((b, i) => {
  for (let y = 900 - b.h + 20; y < 880; y += 22) {
    for (let x = b.x + 10; x < b.x + b.w - 10; x += 16) {
      if ((x * 7 + y * 13 + i * 31) % 9 < 2) {
        windows.push({ x, y, color: windowColors[(x + y) % 3] })
      }
    }
  }
})

const CityBackground = () => (
  <div className="city" aria-hidden="true">
    <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMax slice">
      <circle cx="1120" cy="170" r="70" fill="#c1121f" opacity="0.35" />
      <circle cx="1120" cy="170" r="50" fill="#ff2e88" opacity="0.25" />

      {buildings.map((b, i) => (
        <rect key={i} x={b.x} y={900 - b.h} width={b.w} height={b.h} fill="#0b0b12" stroke="#1c1c2a" />
      ))}

      {windows.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width="6" height="8" fill={w.color} opacity="0.55" />
      ))}

      <line x1="270" y1="430" x2="270" y2="380" stroke="#555" strokeWidth="2" />
      <circle cx="270" cy="378" r="4" fill="#c1121f" className="blink" />
      <line x1="660" y1="380" x2="660" y2="320" stroke="#555" strokeWidth="2" />
      <circle cx="660" cy="318" r="4" fill="#c1121f" className="blink" />

      <rect className="neon-sign pink" x="330" y="620" width="6" height="90" fill="#ff2e88" />
      <rect className="neon-sign cyan" x="920" y="650" width="70" height="5" fill="#18e0ff" />
      <rect className="neon-sign gold" x="1100" y="560" width="6" height="110" fill="#d4a64a" />

      <g className="car">
        <rect x="0" y="0" width="46" height="10" rx="5" fill="#1a1a26" />
        <rect x="40" y="3" width="6" height="4" fill="#18e0ff" />
        <rect x="0" y="3" width="4" height="4" fill="#c1121f" />
      </g>
    </svg>
    <div className="rain" />
  </div>
)

export default CityBackground
