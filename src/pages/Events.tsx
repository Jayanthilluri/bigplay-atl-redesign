import { Link } from 'react-router'
import { useRef } from 'react'
import {
  Header, photo, Footer, ActionBar, KineticLine, ArrowIcon, NavAnchor, PlayersClubPopup,
  useReveal, useHeroParallax, useOpenStatus, PHONE_DISPLAY, PHONE_TEL, EVENT_INQUIRY_URL, H1Kicker,
} from '../chrome'
import PhotoSlider from '../components/PhotoSlider'
import EmbedFrame from '../components/EmbedFrame'

/* Real photos from corporate events & group buyouts at Big Play ATL */
const CORP_GALLERY = [
  { src: '/photos/events-6.webp', alt: 'Woody’s dining room set for a group event' },
  { src: '/photos/events-1.webp', alt: 'Coworkers at a long table during a team event at Big Play' },
  { src: '/photos/events-3.webp', alt: 'A full room of guests at a catered corporate dinner' },
  { src: '/photos/events-2.webp', alt: 'Guests dining at round tables during a company event' },
  { src: '/photos/events-4.webp', alt: 'A group of friends celebrating together in the lounge' },
  { src: '/photos/events-5.webp', alt: 'Friends smiling in a bowling lounge booth' },
  { src: '/photos/events-7.webp', alt: 'Adults enjoying a night out at Big Play' },
  { src: '/photos/corp-buffet-line.jpg', alt: 'Guests serving themselves at a catered buffet line' },
  { src: '/photos/food-cocktails.jpg', alt: 'Signature cocktails lined up on the bar' },
]

const HOSTS = [
  {
    name: 'Corporate outings & team building',
    desc: 'Bowling tournaments, laser tag battles and arcade leaderboards — competition your team actually wants. Our private Green Room holds up to 100 people for the all-hands before the fun.',
  },
  {
    name: 'Holiday parties & celebrations',
    desc: 'End-of-year bashes and milestone celebrations with catering from Woody’s kitchen, a full bar, and the whole venue glowing.',
  },
  {
    name: 'School, team & group events',
    desc: 'Field trips, team celebrations, club and church outings — easy packages for big groups, with hosts who keep it all moving.',
  },
  {
    name: 'Full venue buyouts',
    desc: 'Take over all 42,000 square feet for up to 600 guests. Private lanes, private bar, your people only — planned start to finish with our events team.',
  },
]

const EVENT_STEPS = [
  { n: '01', name: 'Tell us about your group', desc: 'Date, headcount and the vibe you’re after — send the inquiry form below or give us a call.' },
  { n: '02', name: 'We build the package', desc: 'Attractions, food and drinks from Woody’s, and the right spaces — bundled into one proposal.' },
  { n: '03', name: 'You show up', desc: 'Your event host runs the day — setup, food, games, cleanup. You take the credit.' },
]

export default function Events() {
  const heroImg = useRef<HTMLDivElement>(null)
  useHeroParallax(heroImg)
  useReveal()
  const status = useOpenStatus()


  return (
    <div className="bg-[#050505] text-[#ededed] min-h-screen font-body">
      <Header />
      <main id="main">

      {/* ===== hero ===== */}
      <section className="relative h-[82svh] min-h-[540px] overflow-hidden flex items-end">
        <div ref={heroImg} className="absolute inset-0 -top-[20%] h-[140%]">
          <img {...photo('/photos/events-hero.webp')} fetchPriority="high" alt="Private event room at Big Play ATL set with a long dinner table" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-[#050505]/30" />
        </div>
        <div className="relative px-5 sm:px-8 pb-12 max-w-6xl mx-auto w-full">
          <p className="font-mono-label text-[12px] sm:text-xs text-[#ff8e4d] flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${status.open ? 'bg-[#42b23c] pulse-dot' : 'bg-[#ff8e4d]'}`} />
            Corporate events · team building · full buyouts
          </p>
          <h1 className="font-display text-[13vw] sm:text-7xl md:text-8xl leading-[0.9] mt-4 text-white">
            <H1Kicker tone="muted">Corporate events &amp; team building in Dunwoody, GA</H1Kicker>
            <KineticLine text="North Atlanta’s" />{' '}
            <span className="text-[#42b23c]"><KineticLine text="premier event venue" base={0.2} /></span>
          </h1>
          <p className="mt-5 max-w-xl text-white/70 text-sm sm:text-base leading-relaxed">
            The premier destination for corporate events, team building and private parties.
            42,000 square feet, five attractions, a full restaurant and bar — and an events
            team that plans it all with you.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href="#inquiry"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#42b23c] text-black font-mono-label text-xs font-bold px-7 py-4 hover:bg-white transition-colors"
            >
              Request a quote <ArrowIcon />
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/30 text-white font-mono-label text-xs px-7 py-4 hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* ===== trust strip ===== */}
      <div className="border-y border-white/10 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10">
          {[
            ['600', 'Guests · full venue'],
            ['100', 'Guests · Green Room'],
            ['42,000', 'Square feet of venue'],
            ['5', 'Attractions under one roof'],
          ].map(([v, l]) => (
            <div key={l} className="bg-[#0d0d0d] px-4 py-6 sm:py-8 text-center">
              <p className="font-display text-3xl sm:text-5xl text-[#42b23c]">{v}</p>
              <p className="font-mono-label text-[12px] sm:text-[12px] text-white/50 mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== what we host ===== */}
      <section id="host" className="px-5 sm:px-8 py-16 md:py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="reveal font-mono-label text-[12px] text-[#ff8e4d]">What we host</p>
          <h2 className="reveal font-display text-4xl sm:text-5xl md:text-6xl leading-[0.9] text-white mt-2">
            One venue, <span className="text-[#42b23c]">every kind of gathering</span>
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {HOSTS.map((h) => (
              <div key={h.name} className="reveal bg-[#050505] p-6 sm:p-8">
                <h3 className="font-display text-2xl sm:text-3xl text-white">{h.name}</h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== how it works ===== */}
      <section className="px-5 sm:px-8 py-16 md:py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="reveal font-mono-label text-[12px] text-[#ff8e4d]">How it works</p>
          <h2 className="reveal font-display text-4xl sm:text-5xl md:text-6xl leading-[0.9] text-white mt-2">
            You bring the people, <span className="text-[#42b23c]">we do the rest</span>
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {EVENT_STEPS.map((s) => (
              <div key={s.n} className="reveal bg-[#050505] p-6 sm:p-8">
                <p className="font-mono-label text-[12px] text-[#ff8e4d]">{s.n}</p>
                <h3 className="font-display text-2xl sm:text-3xl text-white mt-2">{s.name}</h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== included — acid band ===== */}
      <section className="bg-[#42b23c] text-black px-5 sm:px-8 py-16 md:py-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="reveal">
            <p className="font-mono-label text-[12px] text-black/85">Every event includes</p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] mt-2">
              One call plans it all.
            </h2>
          </div>
          <ul className="reveal space-y-2 text-sm sm:text-base font-medium">
            {['Dedicated event host', 'Catering from Woody’s kitchen', 'Full bar & signature cocktails', 'Flexible group sizes & spaces'].map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden>✦</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== gallery ===== */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="px-5 sm:px-8 max-w-6xl mx-auto flex items-end justify-between gap-6">
          <div>
            <p className="reveal font-mono-label text-[12px] text-[#ff8e4d]">Real events, real photos</p>
            <h2 className="reveal font-display text-4xl sm:text-5xl md:text-6xl leading-[0.9] text-white mt-2">
              Recent <span className="text-[#42b23c]">group events</span>
            </h2>
          </div>
        </div>
        <div className="reveal mt-10">
          <PhotoSlider slides={CORP_GALLERY} label="Group event photo gallery" />
        </div>
      </section>

      {/* ===== inquiry form (Toast) ===== */}
      <section id="inquiry" className="scroll-mt-16 px-5 sm:px-8 py-16 md:py-24 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="reveal font-mono-label text-[12px] text-[#ff8e4d]">Event inquiry</p>
          <h2 className="reveal font-display text-4xl sm:text-5xl md:text-6xl leading-[0.9] text-white mt-2">
            Tell us about <span className="text-[#42b23c]">your event</span>
          </h2>
          <p className="reveal mt-4 text-white/70 leading-relaxed max-w-2xl">
            Share your date, headcount and what you have in mind — our events team will get back
            to you with options and a quote. Prefer to talk? Call{' '}
            <a href={PHONE_TEL} className="text-[#42b23c] u-link">{PHONE_DISPLAY}</a>.
          </p>
          <div className="mt-8 -mx-1 sm:mx-0 rounded-sm bg-white p-2 sm:p-8">
            <EmbedFrame src={EVENT_INQUIRY_URL} title="Big Play ATL event inquiry form" className="h-[1500px] sm:h-[1080px]" />
          </div>
          <p className="mt-3 text-xs text-white/60">
            By submitting this form you agree to be contacted about your event. See our{' '}
            <Link to="/privacy-policy" className="u-link text-white/80">Privacy Policy</Link>.
          </p>
        </div>
      </section>

      {/* ===== CTA band ===== */}
      <section className="bg-[#42b23c] text-black px-5 sm:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="reveal">
            <p className="font-mono-label text-[12px] text-black/85">Dates fill fast — especially Q4</p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] mt-2">
              Let’s plan your event.
            </h2>
            <p className="mt-4 max-w-md text-black/85 text-sm sm:text-base">
              Tell us the date and the headcount — our events team takes it from there.
            </p>
          </div>
          <div className="reveal flex flex-col sm:flex-row md:flex-col gap-3">
            <a
              href="#inquiry"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-black text-[#42b23c] font-mono-label text-xs font-bold px-7 py-4 hover:bg-[#1a1a1a] transition-colors"
            >
              Send an inquiry <ArrowIcon />
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap border-2 border-black text-black font-mono-label text-xs font-bold px-7 py-4 hover:bg-black hover:text-[#42b23c] transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
            <NavAnchor
              href="/eat"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap border-2 border-black text-black font-mono-label text-xs font-bold px-7 py-4 hover:bg-black hover:text-[#42b23c] transition-colors"
            >
              See the catering
            </NavAnchor>
          </div>
        </div>
      </section>

      </main>

      <Footer />
      <ActionBar />
      <PlayersClubPopup />
    </div>
  )
}
