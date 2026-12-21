import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Mail,
  Menu,
  Plus,
  Search,
  Send,
  Telescope,
  X,
} from 'lucide-react'
import { email, post, resources, sessions, telegram, updates } from './content'
import './App.css'
import { CopyEmail, Tools, Pathway } from './Experience'

const links = [
  'Path',
  'Programs',
  'Resources',
  'Announcements',
  'About',
  'FAQ',
  'Contact',
]
const programs = [
  {
    icon: BookOpen,
    title: 'Exam preparation',
    text: 'Review Grade 12 subjects, work through physics formulas and practice for the SAT.',
    href: '#resources',
    action: 'Find study materials',
  },
  {
    icon: GraduationCap,
    title: 'College applications',
    text: 'Plan your senior year, build a U.S. college list and learn how to approach essays and financial aid.',
    href: '#college',
    action: 'Explore the bootcamp',
  },
  {
    icon: Telescope,
    title: 'Scholarships & opportunities',
    text: 'Browse past scholarship announcements, summer programs and application timelines.',
    href: '#updates',
    action: 'Browse announcements',
  },
]

function Brand() {
  return (
    <a
      href="#home"
      className="flex items-center gap-2.5 font-bold text-xl tracking-tight"
    >
      <img
        width="64"
        height="64"
        src="/brand/logo.jpg"
        className="emblem"
        alt=""
      />
      <span>
        EduBridge <span className="text-teal-700">Ethiopia</span>
      </span>
    </a>
  )
}

function Join() {
  return (
    <a className="btn primary" href={telegram}>
      <Send size={17} /> Join Telegram
    </a>
  )
}

function NavLinks() {
  return links.map((label) => (
    <a
      key={label}
      href={'#' + (label === 'Announcements' ? 'updates' : label.toLowerCase())}
    >
      {label}
    </a>
  ))
}

function Header() {
  const progress = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function update() {
      if (progress.current)
        progress.current.style.transform =
          'scaleX(' +
          Math.max(
            0,
            Math.min(
              1,
              scrollY /
                Math.max(
                  1,
                  document.documentElement.scrollHeight - innerHeight,
                ),
            ),
          ) +
          ')'
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])
  const drawer = useRef<HTMLDialogElement>(null)
  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="wrap flex items-center justify-between h-18 lg:h-20">
        <div ref={progress} className="progress" />
        <Brand />
        <nav className="hidden xl:flex gap-5">
          <NavLinks />
        </nav>
        <Tools
          entries={[
            ['Explore', 'Bridge Your Path', '#path'],
            ...links.map((label) => [
              'Jump',
              label,
              label === 'Announcements'
                ? '#updates'
                : '#' + label.toLowerCase(),
            ]),
            [
              'Programs',
              'College Application Bootcamp · July 2026',
              '#college',
            ],
            ...programs.map(({ title, href }) => ['Programs', title, href]),
            ['Contact', 'Join Telegram', telegram],
            ['Contact', email, 'mailto:' + email],
            ...questions.map(([q], i) => ['FAQ', q, '#question' + i]),
          ]}
        />
        <div className="hidden lg:block">
          <Join />
        </div>
        <button
          className="xl:hidden p-2"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <dialog
        ref={drawer}
        aria-label="Navigation"
        onClick={(event) => {
          if (
            event.target === drawer.current ||
            (event.target as Element).closest('a,button')
          )
            drawer.current?.close()
        }}
      >
        <div className="p-6 h-full">
          <button aria-label="Close menu" className="ml-auto block p-2">
            <X />
          </button>
          <nav className="grid gap-6 my-8">
            <NavLinks />
          </nav>
          <Join />
        </div>
      </dialog>
    </header>
  )
}

function Library() {
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const matches = resources.filter(
    ([category, title]) =>
      (subject === 'All' || category === subject) &&
      (category + ' ' + title)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <section className="wrap" id="resources">
      <small>Resources</small>
      <div className="flex flex-wrap justify-between items-center gap-5">
        <h2>Study materials</h2>
        <label className="flex items-center gap-2 border border-slate-300 p-3 rounded-lg w-full sm:w-80 focus-within:ring-2 ring-teal-700">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search resources"
            className="w-full outline-none"
            placeholder="Search resources"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2 my-7">
        {['All', ...new Set(resources.map((row) => row[0]))].map((category) => (
          <button
            key={category}
            className="filter"
            aria-pressed={category === subject}
            onClick={() => setSubject(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-x-12" aria-live="polite">
        {matches
          .slice(0, expanded ? undefined : 6)
          .map(([category, title, id]) => (
            <a key={id} className="row" href={post(id)}>
              <div>
                <span>{category} · Telegram</span>
                {title}
              </div>
              <ArrowUpRight />
            </a>
          ))}
        {!matches.length && (
          <p>
            No resources found.{' '}
            <button
              className="link"
              onClick={() => {
                setSubject('All')
                setQuery('')
              }}
            >
              Reset filters
            </button>
          </p>
        )}
      </div>
      {matches.length > 6 && (
        <button className="link mt-7" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer resources' : 'Show all resources'}
        </button>
      )}
    </section>
  )
}

function Announcements() {
  const [all, setAll] = useState(false)
  return (
    <section className="wrap" id="updates">
      <small>Channel archive</small>
      <h2>Announcements</h2>
      <p className="mt-4 mb-8">
        These are past notices. Check with each provider for current deadlines.
      </p>
      {updates.slice(0, all ? undefined : 4).map(([date, type, title, id]) => (
        <a className="row" key={id} href={post(id)}>
          <div className="md:flex items-center">
            <span className="md:w-36">{date}</span>
            <span className="md:w-40">{type}</span>
            {title}
          </div>
          <ArrowUpRight />
        </a>
      ))}
      <button className="link mt-7" onClick={() => setAll(!all)}>
        {all ? 'Show fewer posts' : 'View full archive'}
      </button>
    </section>
  )
}

const questions = [
  [
    'Who is EduBridge for?',
    'We share study materials for Ethiopian secondary students and college application guidance for high school and gap-year students.',
  ],
  [
    'Was the July 2026 bootcamp free?',
    'Yes. Students joined online for free, even after the registration form closed.',
  ],
  [
    'Where can I find the bootcamp materials?',
    <>
      Read the <a href={post(83)}>presentation slides</a>,{' '}
      <a href={post(84)}>Ms. Kaku’s slides</a> and the{' '}
      <a href={post(87)}>senior roadmap</a> on Telegram.
    </>,
  ],
  [
    'When is the next bootcamp?',
    <>
      We have no new date to share here. Follow{' '}
      <a href={telegram}>EduBridge Ethiopia on Telegram</a> for announcements.
    </>,
  ],
  [
    'How can I ask a question?',
    <>
      Comment on a channel post or email us at{' '}
      <a href={'mailto:' + email}>{email}</a>.
    </>,
  ],
] as const

export default function App() {
  const recap = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const target = location.hash.slice(1) || location.pathname.split('/')[1]
    if (target)
      document.getElementById(target)?.scrollIntoView({ behavior: 'instant' })
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      }),
    )
    document
      .querySelectorAll('section')
      .forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <div
          id="home"
          className="hero"
          onPointerMove={(event) => {
            if (
              event.pointerType !== 'mouse' ||
              matchMedia('(prefers-reduced-motion: reduce)').matches
            )
              return
            const el = event.currentTarget
            const rect = el.getBoundingClientRect()
            el.style.setProperty('--x', event.clientX - rect.left + 'px')
            el.style.setProperty('--y', event.clientY - rect.top + 'px')
          }}
        >
          <div className="wrap relative z-10">
            <div className="seal">
              <img
                src="/brand/logo.jpg"
                width="84"
                height="84"
                alt="EduBridge Ethiopia"
              />
              <div className="badge">Student-led in Ethiopia</div>
            </div>
            <h1>
              From exams
              <br />
              to <span>college</span>
            </h1>
            <p>
              Study for Grade 12 exams, find scholarships and plan your U.S.
              college applications with guidance from fellow Ethiopian students.
            </p>
            <div className="flex flex-wrap gap-3">
              <Join />
              <a className="btn" href="#path">
                Bridge Your Path <ArrowDown size={17} />
              </a>
            </div>
          </div>
          <img src="/brand/bridge.svg" alt="" fetchPriority="high" />
        </div>
        <Pathway />
        <section id="programs" className="wrap">
          <small>Programs</small>
          <h2>How we help</h2>
          <div className="bento">
            {' '}
            <article id="about" className="card mission">
              <div>
                <small>About EduBridge</small>
                <h2>Students helping students</h2>
              </div>
              <p className="text-base">
                We’re a student-led initiative in Ethiopia. We share study
                notes, exam strategies and scholarship information so that
                students can prepare for national exams and explore higher
                education, whatever their background.
              </p>
            </article>
            {programs.map(({ icon: Icon, title, href, text, action }) => (
              <a className="card" key={title} href={href}>
                <Icon size={46} />
                <h3>{title}</h3>
                <p>{text}</p>
                <strong>
                  {action} <ArrowRight size={16} />
                </strong>
              </a>
            ))}
          </div>
        </section>
        <div className="tint">
          <section id="college" className="wrap split">
            <div>
              <small className="badge">Completed Cohort</small>
              <h2>College Application Bootcamp</h2>
              <p className="my-5">July 20 to 24, 2026</p>
              <p>
                High school and gap-year students met on Google Meet for free
                sessions from 6:00 to 7:20 PM East Africa Time.
              </p>
              <a className="link mt-6" href={post(87)}>
                Read the 2026 to 2027 senior roadmap <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="self-center">
              <button
                className="btn primary"
                onClick={() => recap.current?.showModal()}
              >
                View cohort recap <ArrowRight size={18} />
              </button>
            </div>
            <dialog
              ref={recap}
              className="popup"
              aria-label="Bootcamp recap"
              onClick={(e) => {
                if (e.target === recap.current) recap.current.close()
              }}
            >
              <div className="p-6">
                <button
                  className="float-right"
                  aria-label="Close recap"
                  onClick={() => recap.current?.close()}
                >
                  <X />
                </button>
                <small>Completed Cohort</small>
                <h3>July 20 to 24, 2026</h3>
                {sessions.map((title, i) => (
                  <div className="row" key={title}>
                    <span className="min-w-14">Jul {20 + i}</span>
                    {title}
                  </div>
                ))}
                <a className="link mt-5" href={post(83)}>
                  Bootcamp slides <ArrowUpRight size={17} />
                </a>
                <a className="link mt-5 ml-4" href={post(84)}>
                  Ms. Kaku’s slides
                </a>
              </div>
            </dialog>
          </section>
        </div>
        <Library />
        <div className="tint">
          <Announcements />
        </div>
        <section id="faq" className="wrap split border-t border-slate-200">
          <div>
            <small>FAQ</small>
            <h2>Common questions</h2>
          </div>
          <div>
            {questions.map(([q, a], i) => (
              <details id={'question' + i} key={q} name="faq">
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="bg-teal-950 text-white">
          <section
            id="contact"
            className="wrap flex flex-wrap items-center justify-between gap-7"
          >
            <div>
              <small className="!text-teal-200">Contact</small>
              <h2>Ask us a question</h2>
            </div>
            <a className="btn" href={'mailto:' + email}>
              <Mail size={18} />
              {email}
            </a>
            <CopyEmail />
          </section>
        </div>
      </main>
      <footer className="wrap grid gap-9 py-14 lg:grid-cols-3 items-start">
        <Brand />
        <nav aria-label="Footer" className="grid grid-cols-2 gap-4">
          <NavLinks />
        </nav>
        <div className="grid justify-items-start gap-5 lg:justify-self-end">
          <a className="link" href={'mailto:' + email}>
            {email}
          </a>
          <Join />
        </div>
      </footer>
    </>
  )
}
