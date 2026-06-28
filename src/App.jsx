import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  ExternalLink,
  Filter,
  FileText,
  HeartHandshake,
  Link2,
  Mail,
  MessageCircle,
  MapPin,
  Phone,
  ScanLine,
  Share2,
  Shield,
  SlidersHorizontal,
  Users,
} from 'lucide-react'
import './App.css'

import appIcon from './assets/brand/caneat-app-icon.png'
import logoPurple from './assets/brand/caneat-logo-purple.png'
import logoWhite from './assets/brand/caneat-logo-white.png'
import allergyAisle from './assets/photos/allergy-aisle.jpg'
import bottomLine from './assets/illustrations/bottom-line.png'
import foodAccent from './assets/illustrations/food-accent.png'
import happyAccent from './assets/illustrations/happy.png'
import heroBerries from './assets/illustrations/hero-berries.png'
import heroPlum from './assets/illustrations/hero-plum.png'
import ingredientAccent from './assets/illustrations/ingredient-accent.png'
import waveAccent from './assets/illustrations/wave.png'

const appStoreUrl = 'https://apps.apple.com/no/app/caneat/id1623834840?l=nb'
const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.caneat'

const filters = [
  ['Notter', true],
  ['Peanotter', true],
  ['Melk', false],
  ['Egg', true],
  ['Hvete/gluten', true],
  ['Tilsetningsstoffer', true],
]

const testimonials = [
  'CanEat hjelper meg, som har dysleksi, med å være en god mamma for datteren min, som har cøliaki.',
  'Endelig kan sønnen min gå til venner uten å måtte ringe hjem hver gang han skal spise noe.',
  'CanEat er helt fantastisk for besteforeldrene til sønnen min, som har cøliaki.',
]

const StepNumber = ({ children }) => <span className="step-number">{children}</span>

const StoreButtons = ({ light = false }) => (
  <div className="store-buttons" aria-label="Last ned CanEat">
    <a className={light ? 'store-button store-button-light' : 'store-button'} href={appStoreUrl}>
      <span>Last ned på</span>
      <strong>App Store</strong>
      <ExternalLink size={14} aria-hidden="true" />
    </a>
    <a className={light ? 'store-button store-button-light' : 'store-button'} href={googlePlayUrl}>
      <span>Last ned på</span>
      <strong>Google Play</strong>
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  </div>
)

const Barcode = () => (
  <div className="barcode" aria-hidden="true">
    <span>7 038410 024516</span>
  </div>
)

const Toggle = ({ active }) => (
  <span className={active ? 'toggle toggle-active' : 'toggle'} aria-hidden="true">
    <span />
  </span>
)

const PhoneShell = ({ children, className = '' }) => (
  <div className={`phone-shell ${className}`} aria-hidden="true">
    <div className="phone-speaker" />
    <div className="phone-screen">{children}</div>
  </div>
)

const HeroPhone = () => (
  <PhoneShell className="hero-phone">
    <div className="phone-topbar">
      <img src={logoPurple} alt="" />
      <span />
    </div>
    <div className="scanner-preview">
      <img src={allergyAisle} alt="" />
      <div className="scan-corners">
        <Barcode />
      </div>
      <div className="scan-line" />
    </div>
    <div className="result-card">
      <div className="result-heading">
        <span className="result-icon">
          <Check size={26} strokeWidth={3} />
        </span>
        <div>
          <strong>JA</strong>
          <p>Dette produktet passer dine filtre.</p>
        </div>
      </div>
      <div className="result-list">
        {['Ingredienser', 'Allergener', 'Næringsinnhold'].map((item) => (
          <span key={item}>
            {item}
            <ChevronRight size={15} />
          </span>
        ))}
      </div>
    </div>
    <div className="phone-tabs">
      <span className="active">
        <ScanLine size={15} />
        Skann
      </span>
      <span>Historikk</span>
      <span>Filtre</span>
      <span>Mer</span>
    </div>
  </PhoneShell>
)

const FilterPreview = () => (
  <PhoneShell className="mini-phone">
    <div className="mini-header">Mine filtre</div>
    <div className="filter-list">
      {filters.map(([name, active]) => (
        <div className="filter-row" key={name}>
          <span>{name}</span>
          <Toggle active={active} />
        </div>
      ))}
    </div>
    <span className="mock-button">Legg til filter</span>
  </PhoneShell>
)

const ScanPreview = () => (
  <PhoneShell className="mini-phone scan-mini">
    <div className="mini-header">Skann strekkode</div>
    <div className="mini-scan-area">
      <Barcode />
      <div className="mini-scan-corners" />
      <div className="scan-line" />
    </div>
    <div className="scan-hint">Hold telefonen stødig</div>
  </PhoneShell>
)

const SharePreview = () => (
  <PhoneShell className="mini-phone">
    <div className="mini-header">Del filter</div>
    <div className="share-hero">
      <span>
        <Share2 size={30} />
      </span>
      <strong>Del filteret ditt</strong>
      <p>De får de samme innstillingene som deg.</p>
    </div>
    <div className="share-actions">
      <span>
        <Link2 size={14} />
        Del via lenke
      </span>
      <span>
        <MessageCircle size={14} />
        Send på melding
      </span>
      <span>
        <Mail size={14} />
        Del via e-post
      </span>
    </div>
  </PhoneShell>
)

const workflow = [
  {
    icon: SlidersHorizontal,
    title: 'Filtrer bort det du ikke vil spise',
    body:
      'Velg ingredienser, allergener, tilsetningsstoffer, kjøtt eller andre ting du ikke vil ha i maten. CanEat husker preferansene dine.',
    preview: <FilterPreview />,
  },
  {
    icon: ScanLine,
    title: 'Skann strekkoden',
    body:
      'Pek kameraet mot strekkoden på et produkt. CanEat sjekker innholdet mot dine filtre i vår database med nesten 100.000 matvarer.',
    preview: <ScanPreview />,
  },
  {
    icon: Share2,
    title: 'Del filteret ditt',
    body:
      'Del filteret med familie, venner og kolleger, så alle kan ta tryggere matvalg når dere spiser sammen.',
    preview: <SharePreview />,
  },
]

const contactCards = [
  {
    icon: Mail,
    title: 'E-post',
    body: 'cecilie@caneat.no',
    href: 'mailto:cecilie@caneat.no',
  },
  {
    icon: Phone,
    title: 'Telefon',
    body: '+47 977 74 412',
    href: 'tel:+4797774412',
  },
  {
    icon: MapPin,
    title: 'Besøk',
    body: 'Eitri Medical Incubator, Haukelandsbakken 31, 5009 Bergen',
    href: 'https://maps.google.com/?q=Haukelandsbakken%2031%2C%205009%20Bergen',
  },
]

const socialLinks = [
  ['Instagram', 'https://www.instagram.com/caneat.no/'],
  ['Facebook', 'https://www.facebook.com/caneat.no'],
  ['LinkedIn', 'https://www.linkedin.com/company/caneat/'],
]

const legalPages = {
  '/personvern/': {
    icon: Shield,
    title: 'Personvern',
    lead:
      'CanEat skal gjøre matvalg tryggere uten å samle inn mer informasjon enn tjenesten trenger.',
    intro:
      'Denne siden er en ryddig, lesbar presentasjon av hvordan CanEat behandler informasjon knyttet til appen og nettstedet.',
    sections: [
      {
        title: 'Informasjon vi bruker',
        body:
          'Vi bruker informasjon du selv legger inn i appen, slik som filtre og matpreferanser, for å gi deg riktige svar når du skanner eller søker etter produkter.',
      },
      {
        title: 'Hvorfor vi bruker informasjonen',
        body:
          'Informasjonen brukes til å levere tjenesten, forbedre produktdatabasen, håndtere support og gjøre appopplevelsen mer relevant for deg.',
      },
      {
        title: 'Deling og lagring',
        body:
          'CanEat selger ikke personopplysninger. Data deles bare når det er nødvendig for drift, sikkerhet, support eller lovpålagte forpliktelser.',
      },
      {
        title: 'Dine valg',
        body:
          'Du kan kontakte oss for innsyn, retting eller sletting av informasjon knyttet til deg. Du kan også administrere filtrene dine direkte i appen.',
      },
    ],
  },
  '/brukervilkar/': {
    icon: FileText,
    title: 'Brukervilkår',
    lead:
      'CanEat er et hjelpemiddel for å ta bedre matvalg. Vilkårene forklarer rammene for bruk av appen og informasjonen den viser.',
    intro:
      'Vilkårene bør leses sammen med personvernerklæringen og den informasjonen du får i appen.',
    sections: [
      {
        title: 'Bruk av tjenesten',
        body:
          'Du kan bruke CanEat til å sette opp filtre, skanne produkter og dele filteret ditt med andre. Du er ansvarlig for at filtrene dine stemmer med egne behov.',
      },
      {
        title: 'Produktinformasjon',
        body:
          'CanEat jobber for å vise oppdatert og nyttig produktinformasjon, men ingredienser og merking kan endre seg. Kontroller alltid emballasjen ved alvorlige allergier.',
      },
      {
        title: 'Abonnement og tilgang',
        body:
          'Eventuelle kjøp, prøveperioder eller abonnement håndteres gjennom appbutikkene og følger vilkårene som vises der.',
      },
      {
        title: 'Endringer',
        body:
          'CanEat kan oppdatere tjenesten, innholdet og vilkårene. Vesentlige endringer kommuniseres på en tydelig måte.',
      },
    ],
  },
}

const normalizePath = (path) => {
  if (path === '/') return '/'
  return path.endsWith('/') ? path : `${path}/`
}

const Header = () => (
  <header className="site-header">
    <a className="brand-link" href="/" aria-label="CanEat hjem">
      <img src={logoPurple} alt="CanEat" />
    </a>
    <nav aria-label="Hovedmeny">
      <a href="/#features">Funksjoner</a>
      <a href="/#how">Slik fungerer det</a>
      <a href="/#download">Last ned</a>
      <a href="/kontakt/">Kontakt</a>
    </nav>
  </header>
)

const Footer = () => (
  <footer className="site-footer" id="contact">
    <div>
      <img src={logoWhite} alt="CanEat" />
      <p>Know your food.</p>
    </div>
    <nav aria-label="Bunnmeny">
      <a href="/om-oss/">Om oss</a>
      <a href="/kontakt/">Kontakt</a>
      <a href="/personvern/">Personvern</a>
      <a href="/brukervilkar/">Brukervilkår</a>
    </nav>
  </footer>
)

const FooterLandscape = () => (
  <div className="footer-landscape" aria-hidden="true">
    <img src={bottomLine} alt="" />
  </div>
)

const HomePage = () => (
  <main id="top">
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Filtrer bort det du ikke vil spise</h1>
        <p>
          CanEat gir deg et tydelig svar på om en matvare passer dine behov, basert på filteret du
          selv setter opp.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href={appStoreUrl}>
            Prøv gratis
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="secondary-action" href="#how">
            Se hvordan det fungerer
          </a>
        </div>
        <dl className="hero-proof">
          <div>
            <dt>Nesten</dt>
            <dd>100.000 matvarer</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>allergier, preferanser og behov</dd>
          </div>
        </dl>
      </div>

      <div className="hero-visual" role="img" aria-label="Eksempel på skann og resultat i CanEat">
        <HeroPhone />
        <img className="hero-accent hero-accent-left" src={heroPlum} alt="" />
        <img className="hero-accent hero-accent-right" src={heroBerries} alt="" />
      </div>
    </section>

    <section className="intro-strip" id="features" aria-label="CanEat funksjoner">
      <div>
        <Filter size={22} aria-hidden="true" />
        Lag egne filtre
      </div>
      <div>
        <ScanLine size={22} aria-hidden="true" />
        Skann strekkoden
      </div>
      <div>
        <Check size={22} aria-hidden="true" />
        Få et tydelig svar
      </div>
      <div>
        <Share2 size={22} aria-hidden="true" />
        Del filteret ditt
      </div>
    </section>

    <section className="workflow-section" id="how" aria-labelledby="workflow-title">
      <div className="section-heading">
        <h2 id="workflow-title">Slik fungerer det</h2>
        <p>
          En enkel flyt som tar utgangspunkt i hva du faktisk ikke vil spise, ikke bare standard
          allergenlister.
        </p>
      </div>
      <div className="workflow-grid">
        {workflow.map((item, index) => {
          const Icon = item.icon
          return (
            <article className="workflow-card" key={item.title}>
              <StepNumber>{index + 1}</StepNumber>
              <div className="workflow-icon">
                <Icon size={21} aria-hidden="true" />
              </div>
              <div className="workflow-preview">{item.preview}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          )
        })}
      </div>
    </section>

    <section className="meal-section" aria-labelledby="meal-title">
      <div className="meal-copy">
        <h2 id="meal-title">
          Spis sammen.
          <br />
          Med trygghet.
        </h2>
        <p>
          Enten du handler for deg selv, lager mat til familien eller skal spise hos andre, gjør
          CanEat det enklere å dele behovene dine og ta gode matvalg sammen.
        </p>
        <ul>
          <li>Del filteret ditt med dem som handler eller lager mat.</li>
          <li>Skann produkter og få et tydelig svar før maten serveres.</li>
          <li>Bruk CanEat når valget skal tas, hjemme eller borte.</li>
        </ul>
        <img className="meal-wave" src={waveAccent} alt="" />
      </div>
      <div className="meal-visual">
        <figure className="meal-photo">
          <img src={allergyAisle} alt="Person som leser ingredienser i allergihyllen i butikk" />
        </figure>
        <img className="meal-accent meal-accent-food" src={foodAccent} alt="" />
        <img className="meal-accent meal-accent-ingredient" src={ingredientAccent} alt="" />
      </div>
    </section>

    <section className="testimonials-section" aria-label="Tilbakemeldinger fra brukere">
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <figure className="testimonial" key={testimonial}>
            <blockquote>{testimonial}</blockquote>
          </figure>
        ))}
      </div>
    </section>

    <section className="download-section" id="download" aria-labelledby="download-title">
      <div className="download-card">
        <div>
          <h2 id="download-title">Last ned CanEat</h2>
          <p>Kom i gang på sekunder.</p>
          <StoreButtons />
        </div>
        <div className="download-visual">
          <img className="app-icon" src={appIcon} alt="CanEat appikon" />
          <img className="happy-accent" src={happyAccent} alt="" />
        </div>
      </div>
    </section>
  </main>
)

const SubpageHero = ({ icon: Icon, title, lead, children }) => (
  <section className="subpage-hero" aria-labelledby="page-title">
    <div className="subpage-copy">
      <span className="subpage-icon">
        <Icon size={28} aria-hidden="true" />
      </span>
      <h1 id="page-title">{title}</h1>
      <p>{lead}</p>
      {children}
    </div>
  </section>
)

const ContactPage = () => (
  <main className="page-main">
    <SubpageHero
      icon={Mail}
      title="Kontakt oss"
      lead="Har du spørsmål om CanEat, samarbeid, presse eller appen? Vi hører gjerne fra deg."
    >
      <div className="subpage-actions">
        <a className="primary-action" href="mailto:cecilie@caneat.no">
          Send e-post
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a className="secondary-action" href="/om-oss/">
          Les om CanEat
        </a>
      </div>
    </SubpageHero>

    <section className="contact-grid" aria-label="Kontaktinformasjon">
      {contactCards.map((card) => {
        const Icon = card.icon
        return (
          <a className="info-card" href={card.href} key={card.title}>
            <span>
              <Icon size={22} aria-hidden="true" />
            </span>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </a>
        )
      })}
    </section>

    <section className="page-section split-section" aria-labelledby="follow-title">
      <div>
        <h2 id="follow-title">Følg reisen</h2>
        <p>
          CanEat deler produktnyheter, matglede og oppdateringer i sosiale kanaler. Bruk gjerne
          disse kanalene for lavterskel kontakt.
        </p>
      </div>
      <div className="social-list">
        {socialLinks.map(([label, href]) => (
          <a href={href} key={label}>
            {label}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  </main>
)

const AboutPage = () => (
  <main className="page-main">
    <SubpageHero
      icon={HeartHandshake}
      title="Om CanEat"
      lead="CanEat finnes for mennesker som må ta matvalg med litt mer presisjon enn andre."
    >
      <p className="subpage-note">
        Appen er utviklet med utgangspunkt i hverdagen til familier som trenger tryggere valg i
        butikk, på besøk og rundt middagsbordet.
      </p>
    </SubpageHero>

    <section className="page-section split-section">
      <div>
        <h2>Matvalg skal være lettere å dele</h2>
        <p>
          Når noen har allergier, cøliaki eller andre behov, blir matvalg ofte et felles ansvar.
          CanEat gjør filtrene tydelige og delbare, slik at flere kan hjelpe til uten lange
          forklaringer hver gang.
        </p>
      </div>
      <figure className="subpage-photo">
        <img src={allergyAisle} alt="Person som finner matvarer i allergihyllen" />
      </figure>
    </section>

    <section className="value-grid" aria-label="CanEat verdier">
      <article>
        <Users size={24} aria-hidden="true" />
        <h2>For familier</h2>
        <p>Del filtre med familie, venner og besteforeldre som handler eller lager mat.</p>
      </article>
      <article>
        <ScanLine size={24} aria-hidden="true" />
        <h2>I butikken</h2>
        <p>Skann strekkoder og få raske svar når ingredienslisten er vanskelig å lese.</p>
      </article>
      <article>
        <Building2 size={24} aria-hidden="true" />
        <h2>Fra Bergen</h2>
        <p>CanEat holder til ved Eitri Medical Incubator i Bergen.</p>
      </article>
    </section>
  </main>
)

const LegalPage = ({ page }) => {
  const Icon = page.icon

  return (
    <main className="page-main">
      <SubpageHero icon={Icon} title={page.title} lead={page.lead}>
        <p className="subpage-note">{page.intro}</p>
      </SubpageHero>

      <section className="legal-layout">
        <aside className="legal-nav" aria-label={`${page.title} innhold`}>
          {page.sections.map((section) => (
            <a href={`#${section.title.toLowerCase().replaceAll(' ', '-')}`} key={section.title}>
              {section.title}
            </a>
          ))}
        </aside>
        <div className="legal-content">
          {page.sections.map((section) => (
            <section
              className="legal-block"
              id={section.title.toLowerCase().replaceAll(' ', '-')}
              key={section.title}
            >
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <div className="legal-contact">
            <strong>Kontakt</strong>
            <p>
              Spørsmål om {page.title.toLowerCase()} kan sendes til{' '}
              <a href="mailto:cecilie@caneat.no">cecilie@caneat.no</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

const NotFoundPage = () => (
  <main className="page-main">
    <SubpageHero
      icon={FileText}
      title="Siden finnes ikke"
      lead="Denne adressen finnes ikke i den lokale CanEat-siden."
    >
      <div className="subpage-actions">
        <a className="primary-action" href="/">
          Gå til forsiden
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </SubpageHero>
  </main>
)

function App() {
  const path = normalizePath(window.location.pathname)
  const page =
    path === '/' ? (
      <HomePage />
    ) : path === '/kontakt/' ? (
      <ContactPage />
    ) : path === '/om-oss/' ? (
      <AboutPage />
    ) : legalPages[path] ? (
      <LegalPage page={legalPages[path]} />
    ) : (
      <NotFoundPage />
    )

  return (
    <div className="site-shell">
      <Header />
      {page}
      <FooterLandscape />
      <Footer />
    </div>
  )
}

export default App
