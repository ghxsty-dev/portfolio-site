const ITEMS = [
  "GHXSTY",
  "GRAPHIC DESIGNER & FRONT-END DEVELOPER",
  "ISTANBUL, TR",
  "NOW PLAYING: CRYSTAL CASTLES - UNTRUST US",
  "OPEN FOR FREELANCE / COLLABS"
]

export default function Ticker() {
  const line = ITEMS.map((item) => `+++ ${item} `).join("")
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  )
}
