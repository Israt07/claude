/* scenes.js – defines global BACKGROUNDS and PROPS objects */
window.BACKGROUNDS = {
  villageYard: () => `
    <svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg">
      <!-- light blue sky -->
      <rect width="720" height="900" fill="#87cefa"/> <!-- sky -->
      <rect y="720" width="720" height="180" fill="#d2b48c"/> <!-- tan ground -->
      <!-- house base (75% width) -->
      <rect x="90" y="500" width="540" height="220" fill="#fa8072"/> <!-- salmon plank house -->
      <!-- vertical plank lines -->
      <line x1="150" y1="500" x2="150" y2="720" stroke="#e0a899" stroke-width="2"/>
      <line x1="210" y1="500" x2="210" y2="720" stroke="#e0a899" stroke-width="2"/>
      <line x1="270" y1="500" x2="270" y2="720" stroke="#e0a899" stroke-width="2"/>
      <line x1="330" y1="500" x2="330" y2="720" stroke="#e0a899" stroke-width="2"/>
      <line x1="390" y1="500" x2="390" y2="720" stroke="#e0a899" stroke-width="2"/>
      <line x1="450" y1="500" x2="450" y2="720" stroke="#e0a899" stroke-width="2"/>
      <line x1="510" y1="500" x2="510" y2="720" stroke="#e0a899" stroke-width="2"/>
      <!-- roof (wider) -->
      <polygon points="90,500 360,340 630,500" fill="#6b8e23"/> <!-- green tin roof -->
      <!-- door (left side) -->
      <rect x="150" y="620" width="80" height="100" fill="#4169e1"/> <!-- blue door -->
      <!-- window (right side) -->
      <rect x="420" y="540" width="120" height="80" fill="#87ceeb"/> <!-- barred window (blue) -->
      <line x1="420" y1="580" x2="540" y2="580" stroke="#fff" stroke-width="4"/>
      <line x1="480" y1="540" x2="480" y2="620" stroke="#fff" stroke-width="4"/>
      <!-- palm trees -->
      <!-- left palm -->
      <!-- left palm (moved outward) -->
      <path d="M70,580 C70,400 70,200 70,180" stroke="#8b4513" stroke-width="30" fill="none"/>
      <!-- fronds -->
      <path d="M70,180 L20,60" stroke="#2e8b57" stroke-width="12"/>
      <path d="M70,180 L30,50" stroke="#2e8b57" stroke-width="12"/>
      <path d="M70,180 L50,60" stroke="#2e8b57" stroke-width="12"/>
      <path d="M70,180 L100,50" stroke="#2e8b57" stroke-width="12"/>
      <path d="M70,180 L130,60" stroke="#2e8b57" stroke-width="12"/>
      <path d="M70,180 L170,80" stroke="#2e8b57" stroke-width="12"/>
      <!-- right palm (moved outward) -->
      <path d="M650,580 C650,400 650,200 650,180" stroke="#8b4513" stroke-width="30" fill="none"/>
      <!-- fronds -->
      <path d="M650,180 L620,60" stroke="#2e8b57" stroke-width="12"/>
      <path d="M650,180 L630,50" stroke="#2e8b57" stroke-width="12"/>
      <path d="M650,180 L660,60" stroke="#2e8b57" stroke-width="12"/>
      <path d="M650,180 L700,50" stroke="#2e8b57" stroke-width="12"/>
      <path d="M650,180 L730,60" stroke="#2e8b57" stroke-width="12"/>
      <path d="M650,180 L770,80" stroke="#2e8b57" stroke-width="12"/>
    </svg>`,
  interiorWall: () => `
    <svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg">
      <!-- pink vertical plank wall -->
      <rect width="720" height="900" fill="#ffccd9"/>
      <!-- vertical planks -->
      <line x1="120" y1="0" x2="120" y2="900" stroke="#ffb6c1" stroke-width="4"/>
      <line x1="240" y1="0" x2="240" y2="900" stroke="#ffb6c1" stroke-width="4"/>
      <line x1="360" y1="0" x2="360" y2="900" stroke="#ffb6c1" stroke-width="4"/>
      <line x1="480" y1="0" x2="480" y2="900" stroke="#ffb6c1" stroke-width="4"/>
      <line x1="600" y1="0" x2="600" y2="900" stroke="#ffb6c1" stroke-width="4"/>
      <!-- window -->
      <rect x="260" y="200" width="200" height="150" fill="#fff" stroke="#ddd"/>
      <!-- light frame -->
      <rect x="260" y="200" width="200" height="150" fill="none" stroke="#fff" stroke-width="2"/>
      <!-- brown floor (bottom 25%) -->
      <rect y="675" width="720" height="225" fill="#8b4513"/>
    </svg>`
};

window.PROPS = {
  bench: () => `
    <svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg">
      <!-- plank seat -->
      <rect x="20" y="70" width="260" height="30" fill="#8b5a2b"/>
      <!-- backrest plank connecting the two back posts -->
      <rect x="30" y="0" width="240" height="20" fill="#8b5a2b"/>
      <!-- four legs -->
      <rect x="30" y="100" width="10" height="20" fill="#8b5a2b"/>
      <rect x="260" y="100" width="10" height="20" fill="#8b5a2b"/>
      <rect x="30" y="0" width="10" height="20" fill="#8b5a2b"/>
      <rect x="260" y="0" width="10" height="20" fill="#8b5a2b"/>
    </svg>`,
  tableWithPlates: () => `
    <svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
      <!-- wooden tabletop -->
      <rect x="20" y="100" width="260" height="30" fill="#8b5a2b"/>
      <!-- thick legs -->
      <rect x="30" y="130" width="30" height="30" fill="#8b5a2b"/>
      <rect x="240" y="130" width="30" height="30" fill="#8b5a2b"/>
      <!-- three large white plates -->
      <circle cx="80" cy="80" r="20" fill="#fff"/>
      <circle cx="150" cy="80" r="20" fill="#fff"/>
      <circle cx="220" cy="80" r="20" fill="#fff"/>
      <!-- orange food piles -->
      <circle cx="80" cy="80" r="6" fill="#ff8800"/>
      <circle cx="150" cy="80" r="6" fill="#ff8800"/>
      <circle cx="220" cy="80" r="6" fill="#ff8800"/>
    </svg>`,
  lantern: () => `
    <svg viewBox="0 0 100 180" xmlns="http://www.w3.org/2000/svg">
      <!-- glass body -->
      <rect x="30" y="20" width="40" height="120" fill="#e0f7ff"/>
      <!-- metal cap -->
      <rect x="20" y="10" width="60" height="20" fill="#b0b0b0"/>
      <!-- handle -->
      <rect x="45" y="5" width="10" height="10" fill="#b0b0b0"/>
      <!-- glow -->
      <circle cx="50" cy="80" r="30" fill="#ffeb99"/>
    </svg>`,
  bed: () => `
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">
      <!-- wooden frame -->
      <rect x="20" y="30" width="280" height="110" fill="#8b5a2b"/>
      <!-- mattress -->
      <rect x="30" y="40" width="260" height="80" fill="#b0c4de"/>
      <!-- pillow -->
      <rect x="250" y="45" width="30" height="25" fill="#f5f5dc"/>
      <!-- four legs -->
      <rect x="20" y="140" width="10" height="20" fill="#8b5a2b"/>
      <rect x="290" y="140" width="10" height="20" fill="#8b5a2b"/>
      <rect x="20" y="30" width="10" height="20" fill="#8b5a2b"/>
      <rect x="290" y="30" width="10" height="20" fill="#8b5a2b"/>
    </svg>`,
  bambooFence: () => `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <!-- 8 vertical bamboo poles -->
      <rect x="20" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="70" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="120" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="170" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="220" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="270" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="320" y="0" width="20" height="300" fill="#8b5a2b"/>
      <rect x="370" y="0" width="20" height="300" fill="#8b5a2b"/>
      <!-- two horizontal ties -->
      <rect x="0" y="100" width="400" height="15" fill="#6b8e23"/>
      <rect x="0" y="200" width="400" height="15" fill="#6b8e23"/>
    </svg>`,
  calendar: () => `
    <svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
      <!-- white page with light grey border -->
      <rect x="5" y="5" width="190" height="250" fill="#fff" stroke="#ccc"/>
      <!-- red header on top -->
      <rect x="5" y="5" width="190" height="30" fill="#c33"/>
      <!-- grid of 7 columns x 5 rows of small number squares -->
      <g fill="#f0f0f0">
        <!-- row 1 -->
        <rect x="10" y="45" width="20" height="20"/>
        <rect x="35" y="45" width="20" height="20"/>
        <rect x="60" y="45" width="20" height="20"/>
        <rect x="85" y="45" width="20" height="20"/>
        <rect x="110" y="45" width="20" height="20"/>
        <rect x="135" y="45" width="20" height="20"/>
        <rect x="160" y="45" width="20" height="20"/>
        <!-- row 2 -->
        <rect x="10" y="70" width="20" height="20"/>
        <rect x="35" y="70" width="20" height="20"/>
        <rect x="60" y="70" width="20" height="20"/>
        <rect x="85" y="70" width="20" height="20"/>
        <rect x="110" y="70" width="20" height="20"/>
        <rect x="135" y="70" width="20" height="20"/>
        <rect x="160" y="70" width="20" height="20"/>
        <!-- row 3 -->
        <rect x="10" y="95" width="20" height="20"/>
        <rect x="35" y="95" width="20" height="20"/>
        <rect x="60" y="95" width="20" height="20"/>
        <rect x="85" y="95" width="20" height="20"/>
        <rect x="110" y="95" width="20" height="20"/>
        <rect x="135" y="95" width="20" height="20"/>
        <rect x="160" y="95" width="20" height="20"/>
        <!-- row 4 -->
        <rect x="10" y="120" width="20" height="20"/>
        <rect x="35" y="120" width="20" height="20"/>
        <rect x="60" y="120" width="20" height="20"/>
        <rect x="85" y="120" width="20" height="20"/>
        <rect x="110" y="120" width="20" height="20"/>
        <rect x="135" y="120" width="20" height="20"/>
        <rect x="160" y="120" width="20" height="20"/>
        <!-- row 5 -->
        <rect x="10" y="145" width="20" height="20"/>
        <rect x="35" y="145" width="20" height="20"/>
        <rect x="60" y="145" width="20" height="20"/>
        <rect x="85" y="145" width="20" height="20"/>
        <rect x="110" y="145" width="20" height="20"/>
        <rect x="135" y="145" width="20" height="20"/>
        <rect x="160" y="145" width="20" height="20"/>
      </g>
      <!-- one date circled in red (e.g., third column, second row) -->
      <circle cx="60" cy="80" r="12" fill="none" stroke="#c33" stroke-width="2"/>
    </svg>`,
  document: () => `
    <svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
      <!-- paper background -->
      <rect x="0" y="0" width="200" height="260" fill="#fff" stroke="#ccc"/>
      <!-- text lines -->
      <g stroke="#999" stroke-width="2">
        <line x1="10" y1="30" x2="190" y2="30"/>
        <line x1="10" y1="50" x2="190" y2="50"/>
        <line x1="10" y1="70" x2="190" y2="70"/>
        <line x1="10" y1="90" x2="190" y2="90"/>
        <line x1="10" y1="110" x2="190" y2="110"/>
        <line x1="10" y1="130" x2="190" y2="130"/>
        <line x1="10" y1="150" x2="190" y2="150"/>
        <line x1="10" y1="170" x2="190" y2="170"/>
        <line x1="10" y1="190" x2="190" y2="190"/>
      </g>
      <!-- red seal at bottom -->
      <circle cx="170" cy="240" r="15" fill="#c33"/>
      <text x="170" y="244" font-size="12" text-anchor="middle" fill="#fff" font-family="sans-serif">印</text>
    </svg>`
};