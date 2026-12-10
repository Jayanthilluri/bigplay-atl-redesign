import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { PHOTO_SIZES } from './photos'
import { SOCIAL_LINKS } from './content/social'
import { CLOSURES, HOLIDAY_HOURS, type Closure, type HolidayHours } from './content/specialHours'

/* Internal router link for /parties (avoids full reload to a sub-route in static preview) */
const INTERNAL_ROUTES = ['/parties', '/events', '/attractions', '/specials', '/eat', '/visit', '/players-club', '/privacy-policy', '/terms-and-conditions', '/accessibility']

export function NavAnchor({ href, className, children, onClick }: { href: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  if (INTERNAL_ROUTES.includes(href)) {
    return (
      <Link to={href} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  )
}

/* Shared constants, hooks and chrome (header/footer/action bar) for the Big Play ATL website */


export const BOOK_URL = 'https://bigplayusa.intercardinc.com/OnlineScheduler/home/NjU2OQ%3D%3D/l/1011'
export const VIP_URL = '/players-club'
/* Online lane reservations (Meriq) */
export const BOWLING_URL = 'https://reservations.meriq.com/bigplayentertainment/'
/* Group/corporate event inquiry form (Toast) */
export const EVENT_INQUIRY_URL =
  'https://www.toasttab.com/invoice/lead?rx=d768e2ae-dc93-4e01-812c-29a139decb4f&ot=4c56652e-9fa4-42c5-a93e-544f9eacfb76&form=1'
/* Player's Club sign-up form (LeadConnector / GoHighLevel — same form as the old site) */
export const PLAYERS_CLUB_FORM_ID = 'aOyL3jjOgJE4dMDtOkDo'
export const SPECIALS_URL = 'https://bigplayatl.com/specials/'
export const PHONE_DISPLAY = '(470) 359-5724'
export const PHONE_TEL = 'tel:+14703595724'
export const MAPS_URL = 'https://maps.app.goo.gl/WyT2gj3aWcTminr89'
export const ADDRESS = '2480 Mt Vernon Rd, Dunwoody, GA 30338'

/* Responsive props for local photos: WebP, 800w/1600w srcset, intrinsic size (no layout shift).
   External URLs pass through unchanged. */
export function photo(src: string, sizes = '100vw') {
  const m = src.match(/^\/photos\/(.+)\.(?:jpg|webp)$/)
  if (!m) return { src }
  const [width, height] = PHOTO_SIZES[m[1]] ?? [undefined, undefined]
  return {
    src: `/photos/${m[1]}.webp`,
    srcSet: `/photos/${m[1]}-800.webp 800w, /photos/${m[1]}.webp 1600w`,
    sizes,
    width,
    height,
  }
}

/* All images are served from this site (public/). The old r2.dev storage is rate-limited. */
export const IMG = {
  logo: '/brand/logo.webp', // 372×135 (2.76:1), shown 36px tall
  vr: '/photos/valo-placeholder.webp', // stock placeholder until a real Valo Arena photo arrives
}

export const HOURS: { day: string; open: number | null; close: number | null; label: string }[] = [
  { day: 'Sunday', open: 11, close: 22, label: '11 AM – 10 PM' },
  { day: 'Monday', open: null, close: null, label: 'Closed' },
  { day: 'Tuesday', open: 15, close: 22, label: '3 – 10 PM' },
  { day: 'Wednesday', open: 15, close: 22, label: '3 – 10 PM' },
  { day: 'Thursday', open: 15, close: 22, label: '3 – 10 PM' },
  { day: 'Friday', open: 15, close: 23, label: '3 – 11 PM' },
  { day: 'Saturday', open: 11, close: 23, label: '11 AM – 11 PM' },
]

export const NAV = [
  { label: 'Attractions', href: '/attractions' },
  { label: 'Birthday parties', href: '/parties' },
  { label: 'Group events', href: '/events' },
  { label: 'Specials', href: '/specials' },
  { label: 'Eat & drink', href: '/eat' },
  { label: 'Visit us', href: '/visit' },
]

/* ---------- hooks ---------- */

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)'))
    const io = new IntersectionObserver(
      (entries) => {
        const batch = entries.filter((e) => e.isIntersecting)
        batch.forEach((entry, i) => {
          const el = entry.target as HTMLElement
          el.style.transitionDelay = `${0.1 + i * 0.15}s`
          el.classList.add('is-visible')
          io.unobserve(el)
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* The venue's clock, not the visitor's: everything is computed in Atlanta time. */
export const VENUE_TZ = 'America/New_York'
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function venueNow(date = new Date()): { day: number; hour: number; date: string } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: VENUE_TZ,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return {
    day: WEEKDAYS.indexOf(get('weekday')),
    hour: Number(get('hour')) + Number(get('minute')) / 60,
    date: `${get('year')}-${get('month')}-${get('day')}`,
  }
}

/* Calendar helpers on Atlanta dates ("YYYY-MM-DD"), done in UTC so DST never shifts a day. */
export function addDays(ymd: string, n: number) {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}
export function formatDate(ymd: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' }) {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)))
}
export function closureOn(ymd: string): Closure | undefined {
  return CLOSURES.find((c) => c.date === ymd)
}
export function holidayOn(ymd: string): HolidayHours | undefined {
  return HOLIDAY_HOURS.find((h) => ymd >= h.from && ymd <= h.to)
}
function weekdayOf(ymd: string) {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay()
}
/* The hours that actually apply on a date: a closure, else holiday hours, else the regular week. */
export function hoursOn(ymd: string, weekday = weekdayOf(ymd)): {
  open: number | null; close: number | null; label: string; closure?: Closure; holiday?: HolidayHours
} {
  const closure = closureOn(ymd)
  if (closure) return { open: null, close: null, label: 'Closed', closure }
  const holiday = holidayOn(ymd)
  if (holiday) return { open: holiday.open, close: holiday.close, label: `${formatHour(holiday.open)} – ${formatHour(holiday.close)}`, holiday }
  return HOURS[weekday]
}

export function formatHour(h: number) {
  const suffix = h >= 12 && h < 24 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12} ${suffix}`
}

export function getOpenStatus(now: { day: number; hour: number; date?: string }): { open: boolean; text: string } {
  /* Without a date (tests, old callers) fall back to the regular weekly hours. */
  const on = (i: number) => (now.date ? hoursOn(addDays(now.date, i), (now.day + i) % 7) : HOURS[(now.day + i) % 7])
  const today = on(0)
  const closedToday = 'closure' in today ? today.closure : undefined
  if (today.open !== null && today.close !== null && now.hour >= today.open && now.hour < today.close) {
    return { open: true, text: `Open now · until ${formatHour(today.close)}` }
  }
  for (let i = 0; i < 14; i++) {
    const d = on(i)
    if (d.open !== null && (i > 0 || now.hour < d.open)) {
      const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : i < 7 ? HOURS[(now.day + i) % 7].day : formatDate(addDays(now.date ?? '', i))
      const prefix = closedToday ? `Closed today · ${closedToday.reason}` : 'Closed now'
      return { open: false, text: `${prefix} · opens ${when} at ${formatHour(d.open)}` }
    }
  }
  return { open: false, text: closedToday ? `Closed today · ${closedToday.reason}` : 'Closed today' }
}

/* What to show for a weekday (0 = Sunday) in the weekly hours lists: the hours on the next
   date that weekday falls on (counting today), so this week's holiday hours and closures
   show up. Returns undefined until the browser knows today's date. */
export function weekdayHours(weekday: number, today: number | null, todayYmd: string | null) {
  if (today === null || !todayYmd) return undefined
  const date = addDays(todayYmd, (weekday - today + 7) % 7)
  const h = hoursOn(date, weekday)
  const short = formatDate(date, { month: 'short', day: 'numeric' })
  return { ...h, text: h.closure ? `Closed ${short} · ${h.closure.reason}` : h.label }
}

/* For the Specials cards: a closure on the next date this weekday falls on. */
export function nextClosureForWeekday(weekday: number, today: number | null, todayYmd: string | null) {
  const h = weekdayHours(weekday, today, todayYmd)
  if (!h?.closure || !todayYmd || today === null) return undefined
  return { ...h.closure, label: formatDate(addDays(todayYmd, (weekday - today + 7) % 7), { month: 'short', day: 'numeric' }) }
}

/* "Holiday & special hours" note: holiday-hour periods and closures in the next three weeks
   (or already under way). Renders nothing until the browser knows today's date, and nothing
   when there is nothing to announce, so it only goes in below-the-fold hours sections. */
export function SpecialHoursNotice({ todayYmd, className = '' }: { todayYmd: string | null; className?: string }) {
  if (!todayYmd) return null
  const until = addDays(todayYmd, 21)
  const long = (ymd: string) => formatDate(ymd, { weekday: 'long', month: 'long', day: 'numeric' })
  const short = (ymd: string) => formatDate(ymd, { month: 'short', day: 'numeric' })
  const items = [
    ...HOLIDAY_HOURS.filter((h) => h.to >= todayYmd && h.from <= until).map((h) => ({
      key: h.from,
      when: h.from <= todayYmd ? `Now through ${long(h.to)}` : `${short(h.from)} – ${short(h.to)}`,
      what: `${formatHour(h.open)} – ${formatHour(h.close)} every day (${h.name.toLowerCase()})`,
    })),
    ...CLOSURES.filter((c) => c.date >= todayYmd && c.date <= until).map((c) => ({
      key: c.date,
      when: long(c.date),
      what: `closed (${c.reason})`,
    })),
  ].sort((a, b) => a.key.localeCompare(b.key))
  if (!items.length) return null
  return (
    <div className={`border border-[#ff8e4d]/40 bg-[#ff8e4d]/[0.06] px-5 py-4 ${className}`} role="note">
      <p className="font-mono-label text-[11px] text-[#ff8e4d]">Holiday & special hours</p>
      <ul className="mt-2 space-y-1 text-sm text-white/85">
        {items.map((it) => (
          <li key={it.key}>
            <strong className="text-white">{it.when}</strong>: {it.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* `today` is null during prerender/first paint so server HTML and hydration match. */
export function useOpenStatus() {
  const [status, setStatus] = useState<{ open: boolean; text: string; today: number | null; date: string | null }>({
    open: false,
    text: '',
    today: null,
    date: null,
  })
  useEffect(() => {
    const update = () => {
      const now = venueNow()
      setStatus({ ...getOpenStatus(now), today: now.day, date: now.date })
    }
    update()
    const t = setInterval(update, 60_000)
    return () => clearInterval(t)
  }, [])
  return status
}

export function useHeroParallax(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (ref.current) {
          const y = Math.min(window.scrollY, window.innerHeight)
          ref.current.style.transform = `translate3d(0, ${y * 0.2}px, 0)`
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [ref])
}

/* Hero video: poster image first (prerendered, fast), then the muted, looping
   professional facility video — 480p on phones, 720p elsewhere. Skipped entirely
   for visitors who ask for reduced motion. Includes a pause control (WCAG 2.2.2). */
export function HeroVideo({ alt }: { alt: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Lighter 480p file for small screens and data-saver mode; 720p otherwise.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const small = window.matchMedia('(max-width: 767px)').matches || conn?.saveData === true
    v.src = small ? '/video/hero-sm.mp4' : '/video/hero.mp4'
    v.play().catch(() => {})
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <>
      <img src="/video/hero-poster.webp" alt={alt} fetchPriority="high" width={1280} height={720} className="absolute inset-0 w-full h-full object-cover" />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onLoadedData={() => setEnabled(true)}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${playing ? 'opacity-100' : 'opacity-0'}`}
      />
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          className="absolute z-20 right-4 top-20 md:top-auto md:bottom-6 w-11 h-11 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
        >
          {playing ? (
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden><rect x="3" y="2" width="3.5" height="12" /><rect x="9.5" y="2" width="3.5" height="12" /></svg>
          ) : (
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M4 2l10 6-10 6z" /></svg>
          )}
        </button>
      )}
    </>
  )
}

/* ---------- small pieces ---------- */

/* SEO line inside each page's H1: says what the page offers and where ("Kids' birthday
   parties in Dunwoody, GA"), while the big display slogan stays as the visual headline.
   Search engines read the whole H1: "<kicker> – <slogan>". */
export function H1Kicker({ children, tone = 'orange' }: { children: React.ReactNode; tone?: 'orange' | 'muted' }) {
  return (
    <>
      <span
        className={`block font-mono-label text-[11px] sm:text-xs leading-normal mb-4 ${
          tone === 'orange' ? 'text-[#ff8e4d]' : 'text-white/75'
        }`}
      >
        {children}
      </span>
      <span className="sr-only"> – </span>
    </>
  )
}

/* Google Map of the venue (the Google Business Profile listing). Loads only when scrolled
   near, so it never slows the first paint. To swap in Google's own embed: Google Maps →
   search the business → Share → Embed a map → copy the src="…" URL into MAP_EMBED_URL. */
export const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Big+Play+Entertainment,+2480+Mt+Vernon+Rd,+Dunwoody,+GA+30338&output=embed'

export function MapEmbed({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden border border-white/10 bg-[#0d0d0d] ${className}`}>
      <iframe
        src={MAP_EMBED_URL}
        title="Map: Big Play ATL, 2480 Mt Vernon Rd, Dunwoody, GA"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  )
}

export function KineticLine({ text, base = 0, className = '' }: { text: string; base?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(' ').map((w, i) => (
        <span className="kinetic-word" key={i}>
          <span style={{ animationDelay: `${base + i * 0.05}s` }}>{w}&nbsp;</span>
        </span>
      ))}
    </span>
  )
}

export function ArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PhoneIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function BowlingIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="10" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="13.5" cy="8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="11.2" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TicketIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 5v2M13 11v2M13 17v2" strokeLinecap="round" />
    </svg>
  )
}

/* ---------- Player's Club popup ---------- */

const POPUP_KEY = 'bp-popup-dismissed-at'
const POPUP_SNOOZE_MS = 30 * 24 * 60 * 60 * 1000 // 30 days

function popupSnoozed() {
  try {
    const at = Number(localStorage.getItem(POPUP_KEY))
    return Number.isFinite(at) && at > 0 && Date.now() - at < POPUP_SNOOZE_MS
  } catch {
    return false
  }
}

/* Shows once the visitor is engaged (scrolled 40% of the page, or 25s on site),
   never on first paint, and stays away for 30 days after it's closed. */
export function PlayersClubPopup({ delay = 25_000 }: { delay?: number }) {
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (popupSnoozed()) return
    let shown = false
    const show = () => {
      if (shown) return
      shown = true
      setVisible(true)
      cleanup()
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && window.scrollY / max > 0.4) show()
    }
    const t = setTimeout(show, delay)
    window.addEventListener('scroll', onScroll, { passive: true })
    const cleanup = () => {
      clearTimeout(t)
      window.removeEventListener('scroll', onScroll)
    }
    return cleanup
  }, [delay])

  const dismiss = () => {
    try {
      localStorage.setItem(POPUP_KEY, String(Date.now()))
    } catch {
      /* storage blocked — popup simply may show again next visit */
    }
    setClosing(true)
    setTimeout(() => setVisible(false), 350)
  }

  useEffect(() => {
    if (!visible) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    // Modal behaviour: lock page scroll, close on Escape, keep Tab inside the dialog.
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return dismiss()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([tabindex="-1"])'))
      if (!items.length) return
      const first = items[0], last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      ref={dialogRef}
      className={`fixed inset-0 z-[100] flex items-end sm:items-center justify-center transition-opacity duration-300 ${closing ? 'opacity-0' : 'opacity-100'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Join the Player's Club"
    >
      {/* backdrop */}
      <button
        className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-default"
        onClick={dismiss}
        aria-label="Close"
        tabIndex={-1}
      />
      {/* panel */}
      <div
        className={`relative w-full sm:max-w-md bg-[#0d0d0d] border-t-2 sm:border-2 border-[#42b23c] p-6 sm:p-9 pb-safe transition-transform duration-350 ${closing ? 'translate-y-8 sm:translate-y-4' : 'translate-y-0'}`}
        style={{ transitionDuration: '350ms' }}
      >
        <button
          ref={closeRef}
          onClick={dismiss}
          aria-label="Close popup"
          className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center text-white/70 hover:text-[#42b23c] text-2xl leading-none"
        >
          ×
        </button>

        <p className="font-mono-label text-[12px] text-[#ff8e4d]">Free to join · No spam, just perks</p>
        <h2 className="font-display text-3xl sm:text-5xl leading-[0.9] text-white mt-3 pr-10">
          Join the <span className="text-[#42b23c]">Player’s Club</span>
        </h2>
        <p className="mt-3 sm:mt-4 text-white/70 text-sm leading-relaxed">
          VIP access, members-only deals, exclusive event invites, and first dibs on our
          hottest specials — straight to your inbox.
        </p>
        <ul className="hidden sm:block mt-4 space-y-2 text-sm text-white/85">
          {['Insider discounts & daily-special alerts', 'First access to events & new attractions', 'Birthday perks for your crew'].map((p) => (
            <li key={p} className="flex gap-2">
              <span className="text-[#42b23c]" aria-hidden>✦</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <Link
          to={VIP_URL}
          onClick={dismiss}
          className="mt-5 sm:mt-6 flex items-center justify-center gap-2 whitespace-nowrap bg-[#42b23c] text-black font-mono-label text-[11px] sm:text-xs font-bold px-4 sm:px-6 py-4 hover:bg-white transition-colors"
        >
          Join the Player’s Club — free <ArrowIcon />
        </Link>
        <button
          onClick={dismiss}
          className="mt-2 w-full min-h-[44px] text-center font-mono-label text-[11px] text-white/70 hover:text-white py-2"
        >
          Maybe later
        </button>
      </div>
    </div>
  )
}

/* ---------- chrome ---------- */

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-[#42b23c] focus:text-black focus:px-4 focus:py-3 font-mono-label text-xs"
      >
        Skip to content
      </a>
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 bg-gradient-to-b from-black/80 to-transparent">
        <Link to="/" className="flex items-center min-h-[44px]" aria-label="Big Play ATL home">
          <img src={IMG.logo} alt="Big Play Entertainment" className="h-7 sm:h-9 w-auto" width={99} height={36} />
        </Link>
        <nav className="hidden lg:flex items-center gap-5 2xl:gap-8 font-mono-label text-[11px] 2xl:text-[12px] text-white/90 whitespace-nowrap">
          {NAV.map((n) => (
            <NavAnchor key={n.href} href={n.href} className="u-link">
              {n.label}
            </NavAnchor>
          ))}
          <a href={PHONE_TEL} className="u-link hidden 2xl:inline">
            {PHONE_DISPLAY}
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={BOWLING_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden xl:inline-flex items-center whitespace-nowrap min-h-[44px] border border-white/50 text-white font-mono-label text-[11px] font-bold px-4 hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
          >
            Reserve a lane
          </a>
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center whitespace-nowrap min-h-[44px] bg-[#42b23c] text-black font-mono-label text-[11px] font-bold px-4 hover:bg-white transition-colors"
          >
            Book a party
          </a>
          <button
            className="lg:hidden p-2.5 text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="lg:hidden bg-[#050505] border-t border-white/10 px-6 py-6 flex flex-col gap-5">
          {NAV.map((n) => (
            <NavAnchor key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="font-display text-3xl text-white">
              {n.label}
            </NavAnchor>
          ))}
          <NavAnchor href={VIP_URL} onClick={() => setMenuOpen(false)} className="font-display text-3xl text-white">
            Player’s Club
          </NavAnchor>
          <a
            href={BOWLING_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#42b23c] text-[#42b23c] font-mono-label text-xs font-bold px-5 py-3.5"
          >
            Reserve a bowling lane <ArrowIcon />
          </a>
          <a href={PHONE_TEL} className="font-mono-label text-xs text-[#42b23c] pt-1">
            Call {PHONE_DISPLAY}
          </a>
        </div>
      )}
    </header>
  )
}

export function ActionBar() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#050505]/95 backdrop-blur border-t border-white/10 pb-safe">
      <div className="grid grid-cols-4">
        <a href={PHONE_TEL} className="flex flex-col items-center gap-1 py-3 text-white/80 active:text-[#42b23c]">
          <PhoneIcon />
          <span className="font-mono-label text-[11px]" style={{ letterSpacing: '0.04em' }}>Call</span>
        </a>
        <a href={BOWLING_URL} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-3 bg-[#42b23c] text-black border-r border-black/20">
          <BowlingIcon />
          <span className="font-mono-label text-[11px] font-bold" style={{ letterSpacing: '0.04em' }}>Bowl</span>
        </a>
        <a href={BOOK_URL} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-3 bg-[#42b23c] text-black">
          <TicketIcon />
          <span className="font-mono-label text-[11px] font-bold" style={{ letterSpacing: '0.04em' }}>Party</span>
        </a>
        <a href={MAPS_URL} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-3 text-white/80 active:text-[#42b23c]">
          <PinIcon />
          <span className="font-mono-label text-[11px]" style={{ letterSpacing: '0.04em' }}>Directions</span>
        </a>
      </div>
    </nav>
  )
}

function SocialIcon({ name }: { name: string }) {
  if (name === 'Facebook')
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8v2.4H8v3h2.5V21h3z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 sm:px-8 pt-14 pb-32 md:pb-10 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        <a href={BOOK_URL} target="_blank" rel="noreferrer" className="block group">
          <p className="font-display text-[13vw] md:text-8xl leading-[0.9] text-white group-hover:text-[#42b23c] transition-colors">
            Let’s play <span className="text-[#ff8e4d] group-hover:text-white transition-colors">→</span>
          </p>
        </a>
        <address className="mt-10 not-italic grid sm:grid-cols-3 gap-4 text-sm text-white/75">
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="u-link self-start">
            {ADDRESS}
          </a>
          <a href={PHONE_TEL} className="u-link self-start">
            {PHONE_DISPLAY}
          </a>
          <Link to="/visit" className="u-link self-start">
            Hours & directions
          </Link>
        </address>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={BOWLING_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#42b23c] text-black font-mono-label text-[11px] font-bold px-5 py-3 hover:bg-white transition-colors"
          >
            Reserve a lane <ArrowIcon className="w-3.5 h-3.5" />
          </a>
          <Link
            to={VIP_URL}
            className="inline-flex items-center gap-2 border border-white/40 text-white font-mono-label text-[11px] font-bold px-5 py-3 hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
          >
            Join the Player’s Club
          </Link>
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Big Play ATL on ${s.name}`}
                className="inline-flex items-center justify-center w-[46px] h-[46px] border border-white/40 text-white hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between gap-6 font-mono-label text-[11px] text-white/60">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img src={IMG.logo} alt="" className="h-7 w-auto" width={77} height={28} />
              <span>© {new Date().getFullYear()} Big Play Entertainment</span>
            </div>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
              <Link to="/privacy-policy" className="u-link text-white/70 py-2">Privacy policy</Link>
              <Link to="/terms-and-conditions" className="u-link text-white/70 py-2">Terms</Link>
              <Link to="/accessibility" className="u-link text-white/70 py-2">Accessibility</Link>
            </nav>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
            {NAV.map((n) => (
              <NavAnchor key={n.href} href={n.href} className="u-link text-white/70 py-2">
                {n.label}
              </NavAnchor>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
