/**
 * The waste-sorting robot students build in Discover level 6. Each group with
 * a `part` class slides into place once when the page opens.
 */
export function SortingRobot() {
  return (
    <svg
      className="robot"
      viewBox="-30 80 640 440"
      role="img"
      aria-label="رسم لروبوت فرز المخلفات وأجزائه: حساس مسافة، ذراع فرز، لوحة تحكم، محركات، وتطبيق موبايل"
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
        <text x="122" y="131" className="callout end">حساس مسافة</text>
        <path d="M402 126h52" className="lead" />
        <text x="462" y="133" className="callout start">ذراع فرز</text>
        <path d="M222 388H132" className="lead" />
        <text x="122" y="395" className="callout end">لوحة تحكم</text>
        <path d="M192 474h-60" className="lead" />
        <text x="122" y="481" className="callout end">محركات</text>
        <text x="528" y="456" className="callout mid">تطبيق موبايل</text>
      </g>
    </svg>
  )
}
