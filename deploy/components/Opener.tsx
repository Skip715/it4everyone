/** Homepage opener: charcoal screen, the logo square draws, strokes draw, the dot pulses, name rises, curtain lifts.
 *  Animated by HomeMotion. Plays once per visit (and again whenever the header logo is clicked). */
export default function Opener() {
  return (
    <div className="op" id="op" aria-hidden="true">
      <div className="in">
        <svg className="m" viewBox="0 0 48 48">
          <defs><linearGradient id="opLogo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#42A5F5" /><stop offset="100%" stopColor="#1565C0" /></linearGradient></defs>
          <rect id="oSq" x=".35" y=".35" width="47.3" height="47.3" rx="10" />
          <rect id="oDot" x="12" y="9" width="6" height="6" rx="1.5" />
          <rect className="st" x="13.5" y="18" width="3" height="14" rx="1.5" />
          <rect className="st" x="20" y="16" width="18" height="4" rx="2" />
          <rect className="st" x="26.5" y="20" width="5" height="15" rx="2" />
        </svg>
        <svg className="word" viewBox="0 6 200 34" aria-label="IT4Everyone">
          <text x="100" y="22" textAnchor="middle" fontFamily="Segoe UI,system-ui,sans-serif" fontWeight="800" fontSize="17" fill="#fff" letterSpacing="0.3">IT <tspan fill="#42A5F5">4</tspan>EVERYONE</text>
          <text x="100" y="36" textAnchor="middle" fontFamily="Segoe UI,system-ui,sans-serif" fontWeight="500" fontSize="9" fill="#5BA4D4" letterSpacing="2.5">YOUR DELL SPECIALIST</text>
        </svg>
      </div>
      <button className="skip" id="skip" type="button">Skip intro</button>
    </div>
  )
}
