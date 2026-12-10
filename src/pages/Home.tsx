import { Link } from 'react-router'
import ReviewsSection from '../components/ReviewsSection'
import {
  Header, HeroVideo, photo, Footer, ActionBar, KineticLine, ArrowIcon, PhoneIcon, PinIcon, PlayersClubPopup,
  useReveal, useOpenStatus, BOOK_URL, BOWLING_URL, VIP_URL, PHONE_DISPLAY, PHONE_TEL, MAPS_URL, ADDRESS, HOURS, IMG, SpecialHoursNotice, weekdayHours, H1Kicker, MapEmbed,
} from '../chrome'

/* ---------- content ---------- */

const ATTRACTIONS = [
  { img: '/photos/home-bowling.webp', tag: '16 lanes', name: 'Boutique bowling', desc: 'Modern lanes, lounge seating, and lane-side food and drinks from Woody’s.' },
  { img: '/photos/home-arcade.webp', tag: '75 games', name: 'Arcade', desc: 'Racing, shooters, classics and prize games — reloadable game cards, no tokens.' },
  { img: '/photos/home-golf.webp', tag: 'Glow in the dark', name: '80s mini golf', desc: 'Our 80s-themed glow course. Nine holes of neon, music and bragging rights.' },
  { img: IMG.vr, tag: 'Mixed reality', name: 'Valo Arena', desc: 'Interactive mixed reality games that react to how you move — team up or go head to head.' },
  { img: '/photos/attr-lasertag.webp', tag: 'Multi-level arena', name: 'Laser tag', desc: 'Suit up for team battles in our glow arena. Every mission is a new story.' },
  { img: '/photos/food-spread.webp', tag: 'Full kitchen & bar', name: 'Woody’s Restaurant & Bar', desc: 'Smashburgers, wings, flatbreads and 18 oz margaritas — with every game on the screens.' },
]

const PARTY_TRACKS = [
  {
    name: 'Kids’ birthdays',
    desc: 'The easiest party you’ll ever plan. Game play, food, and a dedicated events team that handles every detail — you just bring the cake and the kids.',
    points: ['Play packages built for kids', 'Food & drinks from Woody’s', 'A host who runs the whole party'],
  },
  {
    name: 'Teens & adults',
    desc: 'Birthdays, graduations, reunions or just a Friday that deserves better. Bowling, laser tag battles and glow golf — with a full bar steps away.',
    points: ['Lanes, tags & game cards', '18 oz margaritas & shareables', 'Flexible group sizes'],
  },
  {
    name: 'Corporate & groups',
    desc: 'Team outings people actually want to attend. 42,000 square feet, five attractions and catering from Woody’s kitchen.',
    points: ['Team-building that isn’t trust falls', 'Food & beverage packages', 'Planned start to finish by our events team'],
    internal: true,
  },
]

/* ---------- page ---------- */

export default function Home() {
  useReveal()
  const status = useOpenStatus()

  return (
    <div className="bg-[#050505] text-[#ededed] min-h-screen">
      <Header />
      <main id="main">
      {/* ===== hero ===== */}
      <section id="top" className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
        <HeroVideo alt="Bowling, arcade, glow mini golf and dining at Big Play ATL" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 via-35% to-[#050505]/10" />

        <div className="relative z-10 px-5 sm:px-8 pb-28 md:pb-16 pt-24 max-w-6xl">
          {/* Status text is filled in after load (it depends on the time), so reserve its
              space up front — otherwise the hero jumps when it appears. */}
          <div className="flex items-start gap-2 mb-5 pr-16 min-h-[4em] min-[360px]:min-h-[2.6em] lg:min-h-[1.3em]">
            <span className={`mt-[0.35em] w-2 h-2 shrink-0 rounded-full ${status.open ? 'bg-[#42b23c] pulse-dot' : 'bg-[#ff8e4d]'}`} />
            <span className="font-mono-label text-[11px] text-white/90">
              {status.text}
              <span className="hidden sm:inline text-white/60"> · Dunwoody, GA</span>
            </span>
          </div>

          <h1 className="font-display leading-[0.9] text-[19vw] sm:text-7xl md:text-8xl lg:text-9xl text-white">
            <H1Kicker tone="muted">Bowling, arcade &amp; laser tag in Dunwoody, GA</H1Kicker>
            <KineticLine text="Bowl." base={0.1} className="block" />
            <KineticLine text="Play." base={0.25} className="block text-[#42b23c]" />
            <KineticLine text="Eat." base={0.4} className="block" />
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
            16 lanes of boutique bowling, 75 arcade games, 80s-themed mini golf, laser tag
            and Woody’s Restaurant &amp; Bar.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href={BOWLING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#42b23c] text-black font-mono-label text-xs font-bold px-7 py-4 hover:bg-white transition-colors"
            >
              Reserve a lane <ArrowIcon />
            </a>
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-mono-label text-xs px-7 py-4 hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
            >
              Book a party or event
            </a>
            <a href="#attractions" className="u-link self-center sm:self-auto font-mono-label text-[11px] text-white/85 py-3 sm:px-2">
              Explore the fun ↓
            </a>
          </div>
        </div>
      </section>

      {/* ===== marquee ===== */}
      <div className="border-y border-white/10 py-3 overflow-hidden bg-[#0d0d0d]" aria-hidden>
        <div className="marquee-track font-display text-xl sm:text-2xl text-white/70">
          {[0, 1].map((r) => (
            <span key={r} className="flex shrink-0">
              {['Bowling', 'Laser tag', 'Arcade', '80s mini golf', 'Valo Arena', 'Woody’s Restaurant & Bar'].map(
                (w) => (
                  <span key={w} className="flex items-center">
                    <span className="px-5">{w}</span>
                    <span className="text-[#42b23c]">✦</span>
                  </span>
                )
              )}
            </span>
          ))}
        </div>
      </div>

      {/* ===== intro / stats ===== */}
      <section className="px-5 sm:px-8 py-16 md:py-24 max-w-6xl mx-auto">
        <p className="reveal font-mono-label text-[11px] text-[#ff8e4d] mb-4">Now open in Dunwoody</p>
        <h2 className="reveal font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white max-w-3xl">
          Atlanta’s ultimate entertainment playground
        </h2>
        <p className="reveal mt-5 max-w-2xl text-white/70 leading-relaxed">
          Big Play ATL packs five very different ways to play into one massive space. Come for
          dinner and stay for a game — or make a whole night of it. No reservations needed for
          open play; parties and groups book online in two minutes.
        </p>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {[
            ['42,000', 'square feet of fun'],
            ['16', 'modern bowling lanes'],
            ['5', 'attractions, one roof'],
            ['6', 'days a week'],
          ].map(([n, l]) => (
            <div key={l} className="reveal bg-[#050505] p-6">
              <div className="font-display text-4xl sm:text-5xl text-[#42b23c]">{n}</div>
              <div className="mt-2 font-mono-label text-[12px] text-white/60">{l}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono-label text-[12px] text-white/60">Closed Mondays for private events & deep cleans</p>
      </section>

      {/* ===== attractions ===== */}
      <section id="attractions" className="py-16 md:py-24 border-t border-white/10">
        <div className="px-5 sm:px-8 max-w-6xl mx-auto flex items-end justify-between mb-8">
          <div>
            <p className="reveal font-mono-label text-[11px] text-[#ff8e4d] mb-3">01 — Attractions</p>
            <h2 className="reveal font-display text-4xl sm:text-5xl text-white leading-[0.95]">
              Pick your game
            </h2>
          </div>
          <div className="reveal hidden md:flex items-center gap-6">
            <p className="font-mono-label text-[12px] text-white/60">Swipe →</p>
            <Link to="/attractions" className="u-link font-mono-label text-[12px] text-[#42b23c]">View all →</Link>
          </div>
        </div>

        <div tabIndex={0} role="region" aria-label="Attractions, scroll sideways" className="snap-gallery flex gap-4 overflow-x-auto px-5 sm:px-8 pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {ATTRACTIONS.map((a, i) => (
            <article key={a.name} className="reveal group shrink-0 w-[78vw] sm:w-[340px] md:w-auto">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0d0d0d]">
                <img
                  {...photo(a.img, '(min-width: 768px) 33vw, 80vw')}
                  alt={a.name}
                  loading={i > 1 ? 'lazy' : undefined}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-[#050505]/85 backdrop-blur font-mono-label text-[12px] text-[#42b23c] px-3 py-1.5">
                  {a.tag}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl text-white">{a.name}</h3>
              <p className="mt-1.5 text-sm text-white/60 leading-relaxed">{a.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== parties — acid block ===== */}
      <section id="parties" className="bg-[#42b23c] text-black py-16 md:py-24">
        <div className="px-5 sm:px-8 max-w-6xl mx-auto">
          <p className="reveal font-mono-label text-[11px] mb-3 text-black/85">02 — Parties & events</p>
          <h2 className="reveal font-display text-[13vw] sm:text-6xl md:text-7xl leading-[0.9]">
            We do the work… <br className="hidden sm:block" />
            You have the fun!
          </h2>
          <p className="reveal mt-5 max-w-2xl leading-relaxed text-black/80">
            You bring the guests — we bring the unforgettable moments. Our dedicated events team
            handles planning, setup, food and fun from start to finish.
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-px bg-black border-2 border-black">
            {PARTY_TRACKS.map((t) => (
              <div key={t.name} className="reveal bg-[#42b23c] p-6 sm:p-8 flex flex-col">
                <h3 className="font-display text-3xl">{t.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/85">{t.desc}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden>✦</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {'internal' in t && t.internal ? (
                  <Link
                    to="/events"
                    className="acid-link u-link mt-6 inline-flex items-center gap-2 font-mono-label text-[11px] font-bold self-start"
                  >
                    Explore group events <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <a
                    href={BOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="acid-link u-link mt-6 inline-flex items-center gap-2 font-mono-label text-[11px] font-bold self-start"
                  >
                    Check availability <ArrowIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="reveal mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-black text-[#42b23c] font-mono-label text-xs font-bold px-8 py-4 hover:bg-[#1a1a1a] transition-colors"
            >
              Book your event <ArrowIcon />
            </a>
            <Link
              to="/parties"
              className="acid-link u-link inline-flex items-center gap-2 font-mono-label text-[11px] font-bold text-black"
            >
              Explore party options & FAQs <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <span className="font-mono-label text-[11px] text-black/85">
              or talk to a human: <a href={PHONE_TEL} className="underline">{PHONE_DISPLAY}</a>
            </span>
          </div>
        </div>
      </section>

      {/* ===== bowling ===== */}
      <section id="bowling" className="py-16 md:py-24 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="reveal relative overflow-hidden">
            <img
              {...photo('/photos/attr-bowling.webp', '(min-width: 768px) 50vw, 100vw')}
              alt="Big Play’s 16 bowling lanes under neon lights"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div>
            <p className="reveal font-mono-label text-[11px] text-[#ff8e4d] mb-3">03 — Bowling</p>
            <h2 className="reveal font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]">
              16 lanes of <span className="text-[#42b23c]">boutique bowling</span>
            </h2>
            <p className="reveal mt-4 text-white/70 leading-relaxed max-w-md">
              Modern lanes, lounge seating and lane-side food and drinks from Woody’s. Skip the
              wait — reserve your lane online.
            </p>
            <ul className="reveal mt-6 grid grid-cols-3 gap-px bg-white/10 border border-white/10 text-center">
              {[
                ['From $20', 'per lane / hour'],
                ['$2', 'all day Tuesday'],
                ['$5', 'shoe rental'],
              ].map(([v, l]) => (
                <li key={l} className="bg-[#050505] px-2 py-4">
                  <p className="font-display text-2xl sm:text-3xl text-[#42b23c]">{v}</p>
                  <p className="mt-1 font-mono-label text-[11px] text-white/70">{l}</p>
                </li>
              ))}
            </ul>
            <div className="reveal mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
              <a
                href={BOWLING_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#42b23c] text-black font-mono-label text-xs font-bold px-7 py-4 hover:bg-white transition-colors"
              >
                Reserve a lane <ArrowIcon />
              </a>
              <Link
                to="/attractions#prices"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-mono-label text-xs px-7 py-4 hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
              >
                See all bowling rates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== specials strip ===== */}
      <section id="specials" className="py-16 md:py-20 px-5 sm:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end gap-8 justify-between">
          <div className="max-w-xl">
            <p className="reveal font-mono-label text-[11px] text-[#ff8e4d] mb-3">04 — Happy Days specials</p>
            <h2 className="reveal font-display text-4xl sm:text-5xl text-white leading-[0.95]">
              Big fun. Bigger savings. All week long.
            </h2>
            <p className="reveal mt-4 text-white/70 leading-relaxed">
              $2 bowling and $2 domestic beers on Tuesdays, half-price cocktails, wine and arcade
              on Wednesdays, $5 Thursdays, a $60 Friday family night — and kids eat free on Sundays.
            </p>
          </div>
          <div className="reveal flex flex-col sm:flex-row md:flex-col gap-3">
            <Link
              to="/specials"
              className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-mono-label text-xs px-7 py-4 hover:border-[#42b23c] hover:text-[#42b23c] transition-colors"
            >
              See all specials
            </Link>
            <Link
              to={VIP_URL}
              className="inline-flex items-center justify-center gap-2 text-[#42b23c] font-mono-label text-xs px-7 py-4 border border-[#42b23c]/40 hover:bg-[#42b23c] hover:text-black transition-colors"
            >
              Join the Player’s Club — free
            </Link>
          </div>
        </div>
      </section>

      {/* ===== reviews ===== */}
      <ReviewsSection eyebrow="Real guests, real reviews" />

      {/* ===== visit ===== */}
      <section id="visit" className="py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="reveal font-mono-label text-[11px] text-[#ff8e4d] mb-3">05 — Visit us</p>
            <h2 className="reveal font-display text-4xl sm:text-5xl text-white leading-[0.95]">
              Find the fun
            </h2>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="reveal u-link mt-5 inline-flex items-center gap-2 text-lg text-white"
            >
              <PinIcon /> {ADDRESS}
            </a>
            <p className="reveal mt-2 text-white/60 text-sm">
              Free parking on site. Minutes from I-285 & GA-400.
            </p>
            <a
              href={PHONE_TEL}
              className="reveal u-link mt-4 inline-flex items-center gap-2 text-lg text-white"
            >
              <PhoneIcon /> {PHONE_DISPLAY}
            </a>
            <div className="reveal mt-5">
              <Link to="/visit" className="u-link font-mono-label text-[11px] text-[#42b23c]">
                Hours, directions & contact →
              </Link>
            </div>
          </div>
          <div className="reveal">
            <div className="border border-white/10">
              {HOURS.map((d, i) => {
                const isToday = status.today === i
                const shown = weekdayHours(i, status.today, status.date)
                return (
                  <div
                    key={d.day}
                    className={`flex justify-between gap-4 px-5 py-3.5 text-sm border-b border-white/10 last:border-0 ${
                      isToday ? 'bg-[#42b23c] text-black font-semibold' : 'text-white/75'
                    }`}
                  >
                    <span className="font-mono-label text-[11px]">{d.day}{isToday ? ' · today' : ''}</span>
                    <span className="text-right">{shown?.text ?? d.label}</span>
                  </div>
                )
              })}
            </div>
            <SpecialHoursNotice todayYmd={status.date} className="mt-4" />
          </div>
        </div>
        <MapEmbed className="reveal max-w-6xl mx-auto mt-12 aspect-[4/3] sm:aspect-[16/7]" />
      </section>

      </main>

      <Footer />
      <ActionBar />
      <PlayersClubPopup />
    </div>
  )
}
