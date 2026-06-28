import {
  ArrowRight,
  Check,
  ChevronRight,
  ExternalLink,
  Filter,
  Link2,
  Mail,
  MessageCircle,
  ScanLine,
  Share2,
  SlidersHorizontal,
} from 'lucide-react'
import './App.css'

import appIcon from './assets/brand/caneat-app-icon.png'
import logoPurple from './assets/brand/caneat-logo-purple.png'
import logoWhite from './assets/brand/caneat-logo-white.png'
import allergyAisle from './assets/photos/allergy-aisle.jpg'
import foodAccent from './assets/illustrations/food-accent.png'
import happyAccent from './assets/illustrations/happy.png'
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
  {
    quote:
      'CanEat hjelper meg, som har dysleksi, med å være en god mamma for datteren min, som har cøliaki.',
    author: 'Mamma til jente med cøliaki',
  },
  {
    quote:
      'Endelig kan sønnen min gå til venner uten å måtte ringe hjem hver gang han skal spise noe.',
    author: 'Forelder',
  },
  {
    quote:
      'CanEat er helt fantastisk for besteforeldrene til sønnen min, som har cøliaki.',
    author: 'Besteforelder',
  },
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

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand-link" href="#top" aria-label="CanEat hjem">
          <img src={logoPurple} alt="CanEat" />
        </a>
        <nav aria-label="Hovedmeny">
          <a href="#features">Funksjoner</a>
          <a href="#how">Slik fungerer det</a>
          <a href="#download">Last ned</a>
          <a href="#contact">Kontakt</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Filtrer bort det du ikke vil spise</h1>
            <p>
              CanEat gir deg et tydelig svar på om en matvare passer dine behov, basert på
              filteret du selv setter opp.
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

          <div
            className="hero-visual"
            role="img"
            aria-label="Eksempel på skann og resultat i CanEat"
          >
            <HeroPhone />
            <img className="hero-accent hero-accent-left" src={ingredientAccent} alt="" />
            <img className="hero-accent hero-accent-right" src={foodAccent} alt="" />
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
              En enkel flyt som tar utgangspunkt i hva du faktisk ikke vil spise, ikke bare
              standard allergenlister.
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

        <section className="confidence-section" aria-labelledby="confidence-title">
          <div className="confidence-copy">
            <h2 id="confidence-title">Handle og spis med mer trygghet</h2>
            <p>
              Enten du har allergier, cøliaki, spesielle kostholdspreferanser eller bare vil unngå
              bestemte ingredienser, gir CanEat deg oversikt når valget skal tas.
            </p>
            <ul>
              <li>Se ingrediensliste, allergener og næringsinnhold etter skann.</li>
              <li>Bruk filteret ditt når du handler, lager mat eller spiser hos andre.</li>
              <li>Del behovene dine uten lange forklaringer hver gang.</li>
            </ul>
          </div>
          <figure className="confidence-photo">
            <img src={allergyAisle} alt="Person som leser ingredienser i allergihyllen i butikk" />
          </figure>
        </section>

        <section className="testimonials-section" aria-labelledby="testimonials-title">
          <h2 id="testimonials-title">Dette sier brukerne våre</h2>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <figure className="testimonial" key={testimonial.author}>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>{testimonial.author}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="download-section" id="download" aria-labelledby="download-title">
          <div className="download-card">
            <div>
              <h2 id="download-title">Last ned CanEat</h2>
              <p>Kom i gang på sekunder. Prøv gratis i dag.</p>
              <StoreButtons />
            </div>
            <div className="download-visual">
              <img className="app-icon" src={appIcon} alt="CanEat appikon" />
              <img className="happy-accent" src={happyAccent} alt="" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div>
          <img src={logoWhite} alt="CanEat" />
          <p>Know your food.</p>
        </div>
        <nav aria-label="Bunnmeny">
          <a href="https://www.caneat.no/kontaktinformasjon/">Kontakt oss</a>
          <a href="https://www.caneat.no/privacy/">Personvern</a>
          <a href="https://www.instagram.com/caneat.no/">Instagram</a>
        </nav>
      </footer>

      <img className="page-wave" src={waveAccent} alt="" />
    </div>
  )
}

export default App
