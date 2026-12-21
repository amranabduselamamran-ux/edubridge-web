import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Copy,
  GraduationCap,
  Mail,
  Megaphone,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { email, post, resources, telegram, updates } from './content'

const goals = [
  {
    name: 'Bootcamps',
    icon: GraduationCap,
    title: 'College Application Bootcamp',
    context: 'Completed Cohort · July 20 to 24, 2026',
    steps: [
      ['July 20', 'Opening session', 68],
      ['July 22', 'Common App & essays', 76],
      ['July 24', 'Final Q&A and recap', 82],
    ],
    action: 'Get bootcamp slides',
    href: post(83),
  },
  {
    name: 'Study resources',
    icon: BookOpen,
    title: 'Prepare for Grade 12 exams',
    context: 'Revision materials from November 2025 to November 2026',
    steps: [
      ['Review', 'Subject notes', 24],
      ['Practice', 'MatricMate Ethiopia', 99],
      ['Revise', 'Final exam tips', 55],
    ],
    action: 'Open revision materials',
    href: post(24),
  },
  {
    name: 'Community & updates',
    icon: Megaphone,
    title: 'Follow student announcements',
    context: 'Channel highlights · July to December 2026',
    steps: [
      ['July', 'Senior roadmap', 87],
      ['November', 'UWC Ethiopia notice', 100],
      ['December', 'SAT test-day tips', 104],
    ],
    action: 'Follow EduBridge',
    href: telegram,
  },
  {
    name: 'Contact & support',
    icon: Mail,
    title: 'Ask the EduBridge team',
    context: 'For questions about study materials or college applications',
    steps: [
      ['Find', 'Read the FAQ', '#faq'],
      ['Discuss', 'Comment on Telegram', 99],
      ['Contact', 'Email the team', 'mailto:' + email],
    ],
    action: 'Open Telegram',
    href: telegram,
  },
] as const

export function Pathway() {
  const [index, select] = useState(0)
  const goal = goals[index]
  return (
    <section className="wrap" id="path">
      <small>Pathway explorer</small>
      <h2>Bridge Your Path</h2>
      <div className="explorer">
        <div className="choices" role="group" aria-label="Choose your goal">
          {goals.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon size={20} />
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="route">
          <div key={index} className="journey">
            <h3>{goal.title}</h3>
            <p>{goal.context}</p>
            <div className="diagram">
              <svg
                viewBox="0 0 600 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <g stroke="currentColor" fill="none" strokeWidth="2">
                  <path d="M0 82Q65 64 100 12Q300 150 500 12Q535 64 600 82" />
                  <path d="M100 4V100M500 4V100" strokeWidth="7" />
                  {Array.from({ length: 19 }, (_, i) => (
                    <path
                      key={i}
                      opacity=".5"
                      d={`M${120 + i * 20} 88V${81 - 69 * ((i - 9) / 10) ** 2}`}
                    />
                  ))}
                  <path d="M0 88H600" strokeWidth="6" />
                  <path className="trace" d="M0 88H600" strokeWidth="4" />
                </g>
              </svg>
              {goal.steps.map(([label, text, link]) => (
                <a
                  key={label}
                  href={typeof link === 'number' ? post(link) : link}
                >
                  <b>{label}</b>
                  {text}
                </a>
              ))}
            </div>
            <a className="btn primary" href={goal.href}>
              {goal.action} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Tools({ entries }: { entries: string[][] }) {
  const modal = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  )
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = [
    ...entries,
    ...resources.map(([type, title, id]) => [
      'Resources · ' + type,
      title,
      post(id),
    ]),
    ...updates.map(([date, , title, id]) => [
      'Announcements · ' + date,
      title,
      post(id),
    ]),
  ].filter((row) =>
    query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((term) => row.join(' ').toLowerCase().includes(term)),
  )
  function open() {
    if (modal.current?.open) {
      modal.current.close()
      return
    }
    document.querySelector<HTMLDialogElement>('dialog[open]')?.close()
    setQuery('')
    setActive(0)
    modal.current?.showModal()
    input.current?.focus()
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  useEffect(() => {
    document
      .getElementById('hit' + active)
      ?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [active, query])
  return (
    <div className="tools">
      <button
        aria-label="Search site"
        aria-keyshortcuts="Control+k Meta+k"
        onClick={open}
      >
        <Search size={18} />
        <kbd>
          {/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}
        </kbd>
      </button>
      <button
        aria-label={dark ? 'Use light mode' : 'Use dark mode'}
        onClick={() => {
          const theme = dark ? 'light' : 'dark'
          document.documentElement.dataset.theme = theme
          setDark(!dark)
          try {
            localStorage.setItem('theme', theme)
          } catch {
            /* Storage may be disabled. */
          }
        }}
      >
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <dialog
        ref={modal}
        className="popup"
        aria-label="Search EduBridge"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        <div className="flex items-center gap-3 p-4">
          <Search size={18} />
          <input
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls="hits"
            aria-activedescendant={results.length ? 'hit' + active : undefined}
            aria-label="Search EduBridge"
            placeholder="Search the site"
            className="min-w-0 flex-1 p-2"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (!results.length) return
              if (e.key === 'Enter') {
                e.preventDefault()
                document.getElementById('hit' + active)?.click()
              }
              if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
                e.preventDefault()
                setActive(
                  (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) %
                    results.length,
                )
              }
            }}
          />
          <button
            aria-label="Close search"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <div id="hits" role="listbox" aria-label="Search results">
          {results.map(([group, title, url], i) => (
            <a
              key={group + title}
              href={url}
              role="option"
              id={'hit' + i}
              tabIndex={-1}
              aria-selected={active === i}
              onClick={() => {
                modal.current?.close()
                if (url.startsWith('#question')) {
                  const el = document.querySelector<HTMLDetailsElement>(url)
                  if (el) {
                    el.open = true
                    el.querySelector('summary')?.focus()
                  }
                }
              }}
            >
              <small>{group}</small>
              {title}
            </a>
          ))}
        </div>
        {!results.length && (
          <p className="p-5">No matches. Try “SAT” or “bootcamp”.</p>
        )}
      </dialog>
    </div>
  )
}

export function CopyEmail() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [status])
  return (
    <button
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setStatus('Email copied!')
        } catch {
          setStatus('Select the address to copy')
        }
      }}
    >
      <Copy size={17} />
      <span role="status">{status || 'Copy email'}</span>
    </button>
  )
}
