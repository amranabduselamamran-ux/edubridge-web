import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { post, sessions } from './content'

const days = [
  [
    'Opening',
    'Ethiopian high school and gap-year students joined the free online bootcamp on U.S. college applications.',
    68,
  ],
  [
    'Activities',
    'Ms. Kaku shared her experience. The session explored how universities evaluate activities outside the classroom.',
    73,
  ],
  [
    'Essays',
    'Students explored the Common App and the supplemental essays that individual colleges ask for.',
    76,
  ],
  [
    'Financial aid',
    'The discussion covered application logistics, financial aid, university interviews and the F-1 student visa.',
    78,
  ],
  [
    'Q&A',
    'The team invited questions from all four earlier sessions and closed the bootcamp on July 24.',
    82,
  ],
] as const

export function Crossing() {
  const [day, setDay] = useState(0)
  const tabs = useRef<HTMLDivElement>(null)
  const start = useRef<[number, number] | null>(null)
  function move(next: number, focus = false) {
    if (next < 0 || next >= days.length) return
    setDay(next)
    if (focus) tabs.current?.querySelectorAll('button')[next].focus()
  }
  return (
    <div
      className="crossing"
      onTouchStart={(e) => {
        const t = e.touches[0]
        start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null
      }}
      onTouchEnd={(e) => {
        if (!start.current) return
        const t = e.changedTouches[0],
          dx = t.clientX - start.current[0],
          dy = t.clientY - start.current[1]
        start.current = null
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 2))
          move(day - Math.sign(dx))
      }}
    >
      <div className="valley" aria-hidden="true">
        <svg viewBox="0 0 600 126" preserveAspectRatio="none">
          <g
            className="sunrise"
            style={{
              transform:
                'translate(' + day * 96 + 'px,' + (day - 2) ** 2 * 6 + 'px)',
            }}
          >
            <circle cx="108" cy="40" r="33" fill="#f6bd58" />
            <circle cx="108" cy="40" r="39" fill="none" stroke="#f6bd58" />
          </g>
          <path
            fill="#63b7aa"
            opacity=".32"
            d="M0 52L36 44 69 58 102 49 150 72 213 47 242 50 273 38 318 57 344 57 404 82 480 55 516 57 552 34 600 48V126H0Z"
          />
          <path
            fill="#23897f"
            opacity=".4"
            d="M0 56L28 62 73 76 134 65 207 93 268 83 304 93 344 79 385 74 433 54 472 68 539 58 600 31V126H0Z"
          />
          <path
            fill="#114c4c"
            opacity=".8"
            d="M0 62L72 87 130 81 223 112 297 126H0ZM353 126L417 110 490 81 531 78 600 56V126Z"
          />
          <g stroke="#073c40" strokeWidth="2" fill="none">
            <path d="M0 94Q100 72 180 18Q300 152 420 18Q500 72 600 94" />
            {Array.from({ length: 39 }, (_, i) => {
              const x = (i + 1) * 15
              const t = (x - 180) / 240
              const s =
                (100 - Math.sqrt(10000 - 20 * Math.min(x, 600 - x))) / 20
              const y =
                x < 180 || x > 420
                  ? 94 - 44 * s - 32 * s * s
                  : 18 + 268 * t * (1 - t)
              return <path key={x} strokeWidth="1" d={`M${x} 106V${y}`} />
            })}
            <path strokeWidth="7" d="M180 10V126M420 10V126M0 106H600" />
          </g>
        </svg>
        <div
          className="runner"
          style={{ transform: 'translateX(' + day * 100 + '%)' }}
        >
          <i />
        </div>
      </div>
      <div
        ref={tabs}
        className="dates"
        role="tablist"
        aria-label="July 2026 bootcamp sessions"
      >
        {days.map(([title], i) => (
          <button
            key={title}
            role="tab"
            id={'day' + i}
            aria-controls="session"
            aria-selected={day === i}
            tabIndex={day === i ? 0 : -1}
            onClick={() => move(i)}
            onKeyDown={(e) => {
              const keys: Record<string, number> = {
                ArrowRight: (day + 1) % 5,
                ArrowLeft: (day + 4) % 5,
                Home: 0,
                End: 4,
              }
              if (Object.hasOwn(keys, e.key)) {
                e.preventDefault()
                move(keys[e.key], true)
              }
            }}
          >
            Jul {20 + i}
            <span>{title}</span>
          </button>
        ))}
      </div>
      <div
        id="session"
        role="tabpanel"
        aria-labelledby={'day' + day}
        aria-live="polite"
      >
        <div className="pages">
          {days.map((entry, i) => (
            <div key={i} aria-hidden={day !== i}>
              <small>
                Day {i + 1} / July {20 + i}, 2026
              </small>
              <h4>{sessions[i]}</h4>
              <p>{entry[1]}</p>
            </div>
          ))}
        </div>
        <div className="controls">
          <a className="link" href={post(days[day][2])}>
            Day {day + 1} on Telegram <ArrowUpRight size={16} />
          </a>
          <button
            aria-label="Previous session"
            disabled={!day}
            onClick={() => move(day - 1)}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            aria-label="Next session"
            disabled={day === 4}
            onClick={() => move(day + 1)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
