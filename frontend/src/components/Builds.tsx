import { useState, type ReactNode } from 'react'
import type { BuildId } from '../data/offers'

/** Decorative: the words beside each drawing always name the product. */
export function Build({ id }: { id: BuildId }) {
  // The key restarts the assembly animation when the drawing changes.
  const Drawing = DRAWINGS[id]
  return <Drawing key={id} />
}

const Frame = ({ children }: { children: ReactNode }) => (
  <svg className="build" viewBox="0 0 640 440" aria-hidden="true">
    {children}
  </svg>
)

const Window = ({ dark = false }: { dark?: boolean }) => (
  <g className="part">
    <rect x="80" y="50" width="480" height="340" rx="22" className={dark ? 'navy' : 'paper ink'} />
    <circle cx="112" cy="80" r="8" className="orange" />
    <circle cx="138" cy="80" r="8" className="steel" />
    <circle cx="164" cy="80" r="8" className="steel" />
  </g>
)

function Game() {
  return (
    <Frame>
      <Window />
      <g className="part part-b">
        <path d="M82 340h476v28a20 20 0 0 1-20 20H102a20 20 0 0 1-20-20z" className="navy" />
        <rect x="370" y="250" width="110" height="24" rx="6" className="navy" />
        <rect x="230" y="200" width="100" height="24" rx="6" className="navy" />
      </g>
      <g className="part part-c">
        <rect x="140" y="276" width="56" height="64" rx="14" className="orange" />
        <circle cx="158" cy="300" r="6" className="navy" />
        <circle cx="180" cy="300" r="6" className="navy" />
        <path d="M206 262q34-70 66-72" className="ink no-fill dash" />
      </g>
      <g className="part part-d">
        <path d="M425 190l12 24 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4z" className="orange" transform="translate(0 -20)" />
        <circle cx="280" cy="172" r="13" className="orange" />
        <text x="520" y="90" className="latin" textAnchor="end">SCORE 120</text>
      </g>
    </Frame>
  )
}

function Scanner() {
  return (
    <Frame>
      <g className="part">
        <rect x="210" y="20" width="220" height="400" rx="34" className="navy" />
        <rect x="224" y="46" width="192" height="340" rx="16" className="paper" />
      </g>
      <g className="part part-b">
        <path d="M296 130h48v26l14 26v104a14 14 0 0 1-14 14h-48a14 14 0 0 1-14-14V182l14-26z" className="steel ink" />
        <rect x="292" y="108" width="56" height="22" rx="6" className="navy" />
      </g>
      <g className="part part-c">
        <path d="M250 118V88h30M390 118V88h-30M250 292v30h30M390 292v30h-30" className="scan" />
      </g>
      <g className="part part-d">
        <rect x="372" y="196" width="196" height="76" rx="20" className="orange" />
        <text x="470" y="243" className="label-in big">بلاستيك</text>
        <rect x="252" y="340" width="136" height="12" rx="6" className="steel" />
        <rect x="252" y="340" width="118" height="12" rx="6" className="navy" />
      </g>
    </Frame>
  )
}

function Terminal() {
  return (
    <Frame>
      <Window dark />
      <g className="part part-b mono">
        <text x="112" y="140">1  Sandwich   25</text>
        <text x="112" y="176">2  Juice      15</text>
        <text x="112" y="212">3  Cake       20</text>
      </g>
      <g className="part part-c mono">
        <text x="112" y="270" className="hot">&gt; 2 x 3</text>
        <text x="112" y="310">Total: 45 EGP</text>
        <rect x="112" y="330" width="16" height="26" className="orange cursor" />
      </g>
      <g className="part part-d">
        <rect x="438" y="272" width="164" height="136" rx="18" className="paper ink" />
        <path d="M466 312h108M466 340h108M466 368h64" className="ink" />
        <circle cx="596" cy="276" r="26" className="orange" />
        <path d="M584 276l9 10 16-20" className="ink no-fill" />
      </g>
    </Frame>
  )
}

/** A bedroom at night. The visitor turns its light on. */
function Room() {
  const [lit, setLit] = useState(false)
  return (
    <>
      <svg
        className={lit ? 'build scene lit' : 'build scene'}
        viewBox="0 0 640 640"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <rect width="640" height="640" className="wall" />
        <rect y="548" width="640" height="92" className="floor" />

        <g transform="translate(36 0)">
          <rect x="58" y="92" width="168" height="196" rx="16" className="sky" />
          <path d="M176 132a34 34 0 1 0 22 58a28 28 0 0 1-22-58z" className="paper" />
          <circle cx="92" cy="140" r="4" className="paper" />
          <circle cx="118" cy="206" r="3" className="paper" />
          <circle cx="96" cy="250" r="4" className="paper" />
          <path d="M142 92v196M58 190h168" className="window-bars" />
          <rect x="58" y="92" width="168" height="196" rx="16" className="window-frame" />
        </g>

        <g className="light">
          <path d="M352 178h116l128 370H224z" opacity="0.32" />
          <ellipse cx="410" cy="548" rx="186" ry="16" opacity="0.5" />
        </g>
        <path d="M410 0v112" className="white-line thin" />
        <circle cx="410" cy="180" r="26" className="bulb" />
        <path d="M344 180c0-44 28-72 66-72s66 28 66 72z" className="orange" />

        <rect x="520" y="250" width="120" height="10" rx="5" className="paper" />
        <rect x="540" y="196" width="18" height="54" rx="3" className="orange" />
        <rect x="562" y="206" width="16" height="44" rx="3" className="paper" />
        <rect x="582" y="190" width="20" height="60" rx="3" className="pale" />

        <path d="M262 424l-14 124M560 424l14 124" className="white-line" />
        <rect x="226" y="410" width="372" height="18" rx="9" className="paper" />
        <rect x="428" y="312" width="142" height="92" rx="10" className="navy" />
        <path d="M450 340h54M450 358h82M450 376h38" className="screen-text" />
        <rect x="412" y="400" width="174" height="11" rx="5" className="steel" />

        <circle cx="292" cy="396" r="15" className="navy" />
        <circle cx="354" cy="396" r="15" className="navy" />
        <rect x="274" y="344" width="98" height="44" rx="12" className="orange" />
        <rect x="292" y="298" width="62" height="42" rx="12" className="paper" />
        <circle cx="311" cy="319" r="6" className="navy" />
        <circle cx="336" cy="319" r="6" className="navy" />
        <path d="M323 298v-18" className="white-line thin" />
        <circle cx="323" cy="276" r="7" className="orange" />

        <rect x="54" y="470" width="140" height="78" rx="18" className="pale" />
        <rect x="66" y="446" width="76" height="42" rx="18" className="paper" />
        <path d="M60 548v-84M194 548v-50" className="white-line" />
      </svg>
      <button className="light-switch" type="button" onClick={() => setLit(!lit)}>
        {lit ? 'اطفي النور' : 'ولّع النور'}
      </button>
    </>
  )
}

function Website() {
  return (
    <Frame>
      <Window />
      <g className="part part-b">
        <rect x="112" y="116" width="416" height="112" rx="14" className="navy" />
        <rect x="330" y="142" width="170" height="18" rx="9" className="paper" />
        <rect x="380" y="174" width="120" height="12" rx="6" className="steel" />
        <circle cx="180" cy="172" r="34" className="orange" />
      </g>
      <g className="part part-c">
        <rect x="112" y="250" width="126" height="110" rx="12" className="steel" />
        <rect x="257" y="250" width="126" height="110" rx="12" className="steel" />
        <rect x="402" y="250" width="126" height="110" rx="12" className="steel" />
      </g>
      <g className="part part-d">
        <path d="M470 300l12 74 20-22 28 32 18-16-28-32 28-14z" className="orange ink" />
      </g>
    </Frame>
  )
}

/** The waste-sorting robot from Mini Maker Camp and Discover level 6. */
function Robot() {
  return (
    <svg
      className="build"
      viewBox="-30 80 640 440"
      aria-hidden="true"
    >
      <line x1="60" y1="506" x2="540" y2="506" className="ink" />

      <g className="part part-wheels">
        <circle cx="228" cy="470" r="36" className="navy" />
        <circle cx="228" cy="470" r="13" className="paper" />
        <circle cx="392" cy="470" r="36" className="navy" />
        <circle cx="392" cy="470" r="13" className="paper" />
        <rect x="262" y="458" width="96" height="18" rx="4" className="steel" />
      </g>

      <g className="part part-body">
        <rect x="180" y="252" width="260" height="192" rx="16" className="paper ink" />
        <line x1="310" y1="252" x2="310" y2="352" className="ink" />
        <text x="375" y="312" className="label-in">بلاستيك</text>
        <text x="245" y="312" className="label-in">معدن</text>
      </g>

      <g className="part part-board">
        <rect x="222" y="352" width="176" height="72" rx="8" className="navy" />
        <rect x="286" y="370" width="48" height="36" rx="3" className="paper" />
        <path d="M296 370v-8M310 370v-8M324 370v-8M296 406v8M310 406v8M324 406v8" className="pin" />
        <circle cx="246" cy="388" r="7" className="orange" />
        <path d="M352 376h28M352 388h28M352 400h16" className="pin" />
      </g>

      <g className="part part-arm">
        <path d="M222 252l88-46 88 46" className="ink no-fill" />
        <line x1="310" y1="206" x2="372" y2="150" className="arm" />
        <circle cx="310" cy="206" r="15" className="orange" />
        <rect x="360" y="116" width="34" height="46" rx="7" className="steel ink" transform="rotate(42 377 139)" />
      </g>

      <g className="part part-sensor">
        <rect x="196" y="104" width="112" height="56" rx="10" className="navy" />
        <circle cx="226" cy="132" r="19" className="paper" />
        <circle cx="278" cy="132" r="19" className="paper" />
        <circle cx="226" cy="132" r="9" className="navy" />
        <circle cx="278" cy="132" r="9" className="navy" />
        <path d="M252 160v75" className="ink" />
      </g>

      <g className="part part-phone">
        <rect x="484" y="270" width="88" height="152" rx="14" className="navy" />
        <rect x="492" y="284" width="72" height="122" rx="6" className="paper" />
        <rect x="502" y="346" width="20" height="46" className="orange" />
        <rect x="532" y="318" width="20" height="74" className="navy" />
        <path d="M456 300q-14 18 0 36M470 308q-8 10 0 20" className="ink no-fill" />
      </g>

      <g className="callouts">
        <path d="M196 124H132" className="lead" />
        <text x="122" y="131" className="callout end">حساس</text>
        <path d="M402 126h52" className="lead" />
        <text x="462" y="133" className="callout start">دراع فرز</text>
        <path d="M222 388H132" className="lead" />
        <text x="122" y="395" className="callout end">لوحة تحكم</text>
        <path d="M192 474h-60" className="lead" />
        <text x="122" y="481" className="callout end">مواتير</text>
        <text x="528" y="456" className="callout mid">موبايل</text>
      </g>
    </svg>
  )
}

const DRAWINGS: Record<BuildId, () => ReactNode> = {
  robot: Robot,
  game: Game,
  scanner: Scanner,
  terminal: Terminal,
  room: Room,
  website: Website,
}
