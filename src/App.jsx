import { Routes, Route } from 'react-router-dom'

// Babik Dźwigi — usługi dźwigowe, Lublin (ul. Ignacego Czumy 13/1).
// Industrial single-pager: hazard yellow / coal black / white.
const PHONE = '509 716 265'
const PHONE_HREF = 'tel:+48509716265'
const PHONE2 = '604 415 763'
const PHONE2_HREF = 'tel:+48604415763'
const ADDRESS = 'ul. Ignacego Czumy 13/1, 20-153 Lublin'
const img = (f) => `${import.meta.env.BASE_URL}images/${f}`

function CraneMark({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M8 58h48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M20 58V14h4v44" stroke="currentColor" strokeWidth="4" />
      <path d="M22 14h34" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 14 8 26h14V14Z" fill="currentColor" />
      <path d="M50 14v10" stroke="currentColor" strokeWidth="3" />
      <path d="M46 24h8l-4 8-4-8Z" fill="currentColor" />
    </svg>
  )
}

function Hazard() {
  return <div className="h-2 w-full bg-hazardStripe" />
}

function Nav() {
  const links = [
    ['Usługi', '#uslugi'],
    ['Dlaczego my', '#atuty'],
    ['Realizacje', '#realizacje'],
    ['Kontakt', '#kontakt'],
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-3">
          <CraneMark className="h-9 w-9 text-hazard" />
          <span className="font-head text-2xl font-bold uppercase tracking-wide">
            Babik <span className="text-hazard">Dźwigi</span>
          </span>
        </a>
        <nav className="hidden gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-head text-sm uppercase tracking-widest text-white/70 transition hover:text-hazard"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={PHONE_HREF}
          className="rounded-sm bg-hazard px-4 py-2 font-head text-sm font-semibold uppercase tracking-wide text-ink transition hover:bg-hazardDark"
        >
          {PHONE}
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg,#ffcc00 0 40px,transparent 40px 80px)',
        }}
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
        <div>
          <p className="mb-4 inline-block border-l-4 border-hazard pl-3 font-head text-sm uppercase tracking-[0.3em] text-hazard">
            Usługi dźwigowe · Lublin i okolice
          </p>
          <h1 className="font-head text-5xl font-bold uppercase leading-[0.95] md:text-7xl">
            Podniesiemy
            <br />
            <span className="text-hazard">każdy ciężar</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/70">
            Wynajem dźwigów, transport HDS i prace montażowe. Od pojedynczego
            elementu po ciężką konstrukcję — dojeżdżamy na czas i robimy to
            bezpiecznie.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={PHONE_HREF}
              className="rounded-sm bg-hazard px-7 py-3 font-head text-base font-semibold uppercase tracking-wide text-ink transition hover:bg-hazardDark"
            >
              Zadzwoń po wycenę
            </a>
            <a
              href="#uslugi"
              className="rounded-sm border border-white/25 px-7 py-3 font-head text-base font-semibold uppercase tracking-wide text-white transition hover:border-hazard hover:text-hazard"
            >
              Zobacz usługi
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              ['40 t', 'udźwig'],
              ['24/7', 'gotowość'],
              ['Lublin', 'baza'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-head text-3xl font-bold text-hazard">{n}</dt>
                <dd className="text-sm uppercase tracking-wide text-white/50">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-3 bg-hazardStripe opacity-70" />
          <img
            src={img('montaz-domu.jpg')}
            alt="Dźwig Babik podnosi prefabrykowaną ścianę na budowie domu"
            className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-2xl"
            loading="eager"
          />
        </div>
      </div>
      <Hazard />
    </section>
  )
}

function SectionHead({ kicker, title }) {
  return (
    <div>
      <p className="font-head text-sm uppercase tracking-[0.3em] text-hazard">{kicker}</p>
      <h2 className="mt-2 font-head text-4xl font-bold uppercase md:text-5xl">{title}</h2>
    </div>
  )
}

function Services() {
  const items = [
    ['Wynajem dźwigów', 'Dźwigi samojezdne z operatorem — pod montaż, rozładunek i prace na wysokości.'],
    ['Transport HDS', 'Samochody z hydraulicznym dźwigiem. Załadunek, przewóz i precyzyjne złożenie w miejscu.'],
    ['Prace montażowe', 'Ustawianie konstrukcji stalowych, hal, garaży, przęseł i elementów prefabrykowanych.'],
    ['Podnoszenie ciężarów', 'Maszyny, kontenery, zbiorniki, elementy betonowe — bezpiecznie i na wyznaczone miejsce.'],
    ['Prace na wysokości', 'Wymiana słupów, montaż reklam i szyldów, roboty tam, gdzie nie sięga zwykły sprzęt.'],
    ['Wsparcie budów', 'Stała lub doraźna obsługa dźwigowa placu budowy w Lublinie i regionie.'],
  ]
  return (
    <section id="uslugi" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHead kicker="Co robimy" title="Zakres usług" />
      <div className="mt-12 grid gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([t, d], i) => (
          <div
            key={t}
            className="group relative bg-coal p-7 transition hover:bg-[#242424]"
          >
            <span className="font-head text-5xl font-bold text-white/10 transition group-hover:text-hazard/30">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 font-head text-xl font-semibold uppercase tracking-wide">
              {t}
            </h3>
            <p className="mt-2 text-white/60">{d}</p>
            <div className="mt-5 h-1 w-10 bg-hazard transition-all group-hover:w-16" />
          </div>
        ))}
      </div>
    </section>
  )
}

function Why() {
  const points = [
    ['Doświadczony operator', 'Za sterami zawsze ktoś, kto wie, co robi. Bez improwizacji przy ciężarze.'],
    ['Punktualny dojazd', 'Umawiamy termin i go trzymamy. Twoja ekipa nie czeka na sprzęt.'],
    ['Bezpieczeństwo', 'Sprawny, przeglądowy sprzęt i asekuracja. Zero drogi na skróty.'],
    ['Uczciwa wycena', 'Konkret za telefonem — wiesz, ile płacisz, zanim przyjedziemy.'],
  ]
  return (
    <section id="atuty" className="border-y border-white/10 bg-coal">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHead kicker="Dlaczego my" title="Konkret, nie obietnice" />
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {points.map(([t, d]) => (
            <div key={t} className="border-t-2 border-hazard pt-5">
              <h3 className="font-head text-lg font-semibold uppercase tracking-wide">{t}</h3>
              <p className="mt-2 text-white/60">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const tiles = [
    ['montaz-domu.jpg', 'Montaż prefabrykatów', 'Stawianie ścian domu z gotowych elementów.'],
    ['sklad-drewna.jpg', 'Praca na składzie', 'Rozładunek i przenoszenie ciężkich elementów.'],
    ['dzwig.jpg', 'Nasz dźwig', 'Sprawny sprzęt gotowy do wyjazdu.'],
  ]
  return (
    <section id="realizacje" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHead kicker="Z placu" title="Realizacje" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(([file, label, desc]) => (
          <figure
            key={file}
            className="group relative aspect-[4/5] overflow-hidden rounded-md border border-white/10 bg-[#181818]"
          >
            <img
              src={img(file)}
              alt={label}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 top-0 h-2 bg-hazardStripe opacity-80" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-4">
              <p className="font-head text-base font-semibold uppercase tracking-wide">{label}</p>
              <p className="mt-1 text-sm text-white/60">{desc}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="kontakt" className="border-t border-white/10 bg-coal">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <SectionHead kicker="Kontakt" title="Zadzwoń, przyjedziemy" />
          <p className="mt-6 max-w-md text-lg text-white/70">
            Powiedz, co trzeba podnieść i gdzie — dostaniesz konkretną wycenę i
            termin. Obsługujemy Lublin i cały region.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-3 rounded-sm bg-hazard px-7 py-4 font-head text-2xl font-bold tracking-wide text-ink transition hover:bg-hazardDark"
            >
              <CraneMark className="h-7 w-7" />
              {PHONE}
            </a>
            <a
              href={PHONE2_HREF}
              className="inline-flex items-center gap-3 rounded-sm border border-hazard px-7 py-4 font-head text-2xl font-bold tracking-wide text-hazard transition hover:bg-hazard hover:text-ink"
            >
              {PHONE2}
            </a>
          </div>
        </div>
        <div className="space-y-6 self-center">
          <div className="border-l-4 border-hazard pl-5">
            <p className="font-head text-sm uppercase tracking-widest text-white/50">Adres</p>
            <p className="mt-1 text-lg">{ADDRESS}</p>
          </div>
          <div className="border-l-4 border-hazard pl-5">
            <p className="font-head text-sm uppercase tracking-widest text-white/50">Godziny</p>
            <p className="mt-1 text-lg">Pon.–Sob. 6:00–20:00 · pilne zlecenia 24/7</p>
          </div>
          <div className="border-l-4 border-hazard pl-5">
            <p className="font-head text-sm uppercase tracking-widest text-white/50">Zasięg</p>
            <p className="mt-1 text-lg">Lublin i województwo lubelskie</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function MapSection() {
  const src =
    'https://www.google.com/maps?q=' +
    encodeURIComponent('Babik Dźwigi, Ignacego Czumy 13/1, 20-153 Lublin') +
    '&z=15&output=embed'
  return (
    <section id="mapa" aria-label="Mapa dojazdu">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-20 md:pt-28">
        <SectionHead kicker="Znajdziesz nas" title="Baza w Lublinie" />
        <p className="mt-4 text-white/60">{ADDRESS}</p>
      </div>
      <div className="relative border-y-2 border-hazard">
        <iframe
          title="Lokalizacja Babik Dźwigi na mapie Google"
          src={src}
          className="h-[420px] w-full grayscale-[0.2]"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink">
      <Hazard />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-white/50 sm:flex-row">
        <div className="flex items-center gap-2">
          <CraneMark className="h-6 w-6 text-hazard" />
          <span className="font-head uppercase tracking-wide text-white">Babik Dźwigi</span>
        </div>
        <p>© {new Date().getFullYear()} Babik Dźwigi · {ADDRESS}</p>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Why />
        <Gallery />
        <Contact />
        <MapSection />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}
