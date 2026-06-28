import {
  ArrowRight,
  Building2,
  Check,
  ExternalLink,
  Filter,
  FileText,
  HeartHandshake,
  Mail,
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
import topImage from './assets/photos/top-image.png'
import bottomLine from './assets/illustrations/bottom-line.png'
import foodAccent from './assets/illustrations/food-accent.png'
import happyAccent from './assets/illustrations/happy.png'
import heroBerries from './assets/illustrations/hero-berries.png'
import heroPlum from './assets/illustrations/hero-plum.png'
import ingredientAccent from './assets/illustrations/ingredient-accent.png'
import waveAccent from './assets/illustrations/wave.png'
import dogaLogo from './assets/partners/doga.jpg'
import eitriLogo from './assets/partners/eitri.jpg'
import helseBergenLogo from './assets/partners/helse-bergen.png'
import impactHubBergenLogo from './assets/partners/impact-hub-bergen.png'
import impactStartupLogo from './assets/partners/impact-startup.png'
import innovasjonNorgeLogo from './assets/partners/innovasjon-norge.png'
import norskColiakiforeningLogo from './assets/partners/norsk-coliakiforening.png'
import visBergenLogo from './assets/partners/vis-bergen.png'
import answerStep from './assets/steps/answer-step.png'
import filterStep from './assets/steps/filter-step.png'
import scanStep from './assets/steps/scan-step.png'

const appStoreUrl = 'https://apps.apple.com/no/app/caneat/id1623834840?l=nb'
const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.caneat'
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

const withBasePath = (path) => {
  if (!basePath) return path
  if (path === '/') return `${basePath}/`
  return `${basePath}${path}`
}

const testimonials = [
  'CanEat hjelper meg, som har dysleksi, med å være en god mamma for datteren min, som har cøliaki.',
  'Endelig kan sønnen min gå til venner uten å måtte ringe hjem hver gang han skal spise noe.',
  'CanEat er helt fantastisk for besteforeldrene til sønnen min, som har cøliaki.',
]

const partners = [
  ['VIS Bergen', visBergenLogo],
  ['Norsk cøliakiforening', norskColiakiforeningLogo],
  ['Innovasjon Norge', innovasjonNorgeLogo],
  ['Helse Bergen', helseBergenLogo],
  ['DOGA', dogaLogo],
  ['Eitri Medical Incubator', eitriLogo],
  ['Impact Hub Bergen', impactHubBergenLogo],
  ['Impact Startup', impactStartupLogo],
]

const StepNumber = ({ children }) => <span className="step-number">{children}</span>

const StepPreview = ({ src }) => (
  <img className="workflow-preview-image" src={src} alt="" loading="lazy" aria-hidden="true" />
)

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

const workflow = [
  {
    icon: SlidersHorizontal,
    title: 'Filtrer bort det du ikke vil spise',
    body:
      'Velg ingredienser, allergener, tilsetningsstoffer, kjøtt eller andre ting du ikke vil ha i maten. CanEat husker preferansene dine.',
    preview: <StepPreview src={filterStep} />,
  },
  {
    icon: ScanLine,
    title: 'Skann strekkoden',
    body:
      'Pek kameraet mot strekkoden på et produkt. CanEat sjekker innholdet mot dine filtre i vår database med nesten 100.000 matvarer.',
    preview: <StepPreview src={scanStep} />,
  },
  {
    icon: Check,
    title: 'Få et tydelig svar',
    body:
      'CanEat viser JA eller NEI med en gang, slik at du ser om produktet passer filtrene dine før du legger det i handlekurven.',
    preview: <StepPreview src={answerStep} />,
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

const privacyPage = {
  icon: Shield,
  title: 'Personvern',
  lead:
    'CanEat skal gjøre matvalg tryggere uten å samle inn mer informasjon enn tjenesten trenger.',
  intro:
    'Denne siden starter med en enkel oppsummering. Lenger ned finner du den fullstendige personvernpolicyen og brukervilkårene for appen CanEat.',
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
  fullPolicy: {
    title: 'Fullstendig policy',
    lead: 'Brukervilkår og personvern for appen CanEat',
    intro: 'CanEat eies og driftes av CCE AS.',
    sections: [
      {
        title: 'Formålet med CanEat',
        paragraphs: [
          'CanEat er en app/nettside som bedrer livskvaliteten til dem med kostholdsrelaterte sykdommer og behov. I CanEat kan brukerne lage filtre (lister) over det de ikke kan spise. Listene kan deles med venner og bekjente. Ved hjelp av mobiltelefonens kamera, scannes strekkodene på matvarer for å få opp om en matvare kan spises eller ikke, enten ut ifra egne filtre eller basert på en sammensatt liste.',
          'Basert på filtrene kan brukeren motta tilbud og nyheter fra CanEat sine samarbeidspartnere.',
        ],
      },
      {
        title: 'Vilkår for bruk',
        paragraphs: [
          'Denne tjenesten skal alltid brukes i samsvar med de vilkår som er fastsatt her og etter gjeldende lovgivning. Brukeren er ansvarlig for egen bruk av tjenesten, herunder at bruken av applikasjonen skjer til aktverdige og lovlige formål.',
          'Ved å akseptere denne avtalen plikter brukeren å holde Caneat og CanEats tjenestetilbydere skadesløs for ethvert tap og utgifter som brukeren selv er skyld i, eller som oppstår ved brudd på disse vilkår eller krenkelser overfor tredjepart.',
          'Brukeren er videre ansvarlig for at all informasjon som lastes opp i applikasjonen er i tråd med gjeldende lovgivning og ikke innebærer en krenkelse av andres opphavsrettigheter, kontraktsrettigheter eller andre rettigheter som er tilhørende en annen fysisk eller juridisk tredjepart. All informasjon du registerer må være sannferdig, og tilhøre deg. Du er også ansvarlig for sikkerheten til passordet ditt, og er ansvarlig for bruk eller uautorisert bruk under ditt brukernavn. Videredistribusjon av opplysninger som hentes ut av applikasjonen skal ikke forekomme uten særskilt tillatelse.',
        ],
      },
      {
        title: 'Samtykke',
        paragraphs: ['Ved å bruke CanEat samtykker du til at:'],
        items: [
          'CanEat lagrer dine personopplysninger. Du kan når som helst trekke tilbake samtykket ditt.',
          'CanEat noen ganger kan sende deg spørsmål direkte i appen.',
          'CanEat kan sende deg tilbud og nyheter basert på filtrene dine.',
        ],
      },
      {
        title: 'Personopplysninger',
        paragraphs: [
          'Hvilke personopplysninger lagrer CanEat om meg? Fornavn, etternavn, telefonnummer, e-post og profilbilde.',
          'Hvorfor lagres personopplysningene mine? Vi lagrer disse dataene for å gi en så god og trygg opplevelse som mulig når filtre deles mellom brukere.',
          'Hvordan lagres opplysningene mine? Personopplysninger lagres i henhold til enhver tid gjeldende personlovgivning i Norge.',
          'Personopplysningen som nevnt ovenfor lagres lagres i sikker database. Lagring skjer i Google Cloud Firebase Europe West region.',
          'Dataene er ikke kryptert, men lagres i samsvar med påkrevde retningslinjer for trygg og forsvarlig lagring av data.',
          'Hvor lenge lagrer vi opplysningene om deg? Vi lagrer dine personopplysninger i 6 måneder etter siste bruk. Eventuelt inntil du selv sletter brukeren din.',
          'Hvem kan se personopplysningene mine? Personopplysninger deles med andre brukere på brukernes eget initiativ. Fornavn og etternavn, samt det filteret som du ønsker å dele vil være synlig for den eller de som har tilgang.',
          'Du kan alltid se hvem som har tilgang til filtrene dine og kan når som helst trekke tilbake delingen.',
          'Hvordan kan jeg slette personopplysningene mine? Ved å slette profilen din slettes alle dataene dine hos oss.',
        ],
      },
      {
        title: 'Ansvarlig for personopplysninger og personvern',
        paragraphs: [
          'Behandlingsansvarlig kan treffes på epost eller telefon:',
          'Epost: cecilie@caneat.no',
          'Telefon: +47 91367619',
        ],
      },
      {
        title: 'Abonnement - CanEat Premium',
        items: [
          'CanEat tilbyr et auto-fornybart abonnement (CanEat Premium) som gir brukeren utvidet funksjonalitet i appen.',
          'Abonnementet fornyes automatisk hver måned med mindre det sies opp senest 24 timer før inneværende periode utløper.',
          'Betalingen belastes din Apple-ID-konto/Google play-konto ved bekreftelse av kjøpet.',
          'Fornyelse belastes samme Apple-ID-konto/Google play-konto innen 24 timer før inneværende periode utløper.',
          'Du kan administrere og si opp abonnementet ditt når som helst via enhetens Innstillinger -> Apple-ID -> Abonnementer.',
          'Eventuell ubrukt del av en gratis prøveperiode går tapt når brukeren kjøper et abonnement.',
          'Vi lagrer ikke betalingskortinformasjon; betaling og fakturering håndteres av Apple gjennom App Store/Google - Google play-store.',
        ],
      },
      {
        title: 'Bruk av statistikk',
        paragraphs: [
          'CanEat kan bruke statistikk om brukerens aktivitet. Statistikken vil være anonymisert og aggregert slik at CanEat ikke kan spore opplysningene vi samler inn tilbake til den enkelte bruker.',
          'Statistikken vil bli brukt til å:',
        ],
        items: [
          'Måle effekten av CanEat slik at vi hele tiden kan følge med på om CanEat faktisk øker livskvaliteten til brukerne våre.',
          'Kunne gi deg relevante tilbud og nyheter i appen.',
        ],
      },
      {
        title: 'Deling av data',
        paragraphs: [
          'CanEat vil ikke dele dine personopplysninger til tredjepart. Anonymisert og aggregert statistikk vil brukes for å kunne gi en best mulig brukeropplevelse.',
        ],
      },
      {
        title: 'Ansvarsfraskrivelse',
        paragraphs: [
          'Tjenesten leveres av CanEat som den til enhver tid er.',
          'Nettstedet og applikasjonen kan inneholde linker til andre nettsteder, opplastede filer eller annen informasjon som er generert av andre brukere og tredjeparter. CanEat plikter ikke å føre kontroll, og er heller ikke ansvarlig for tap eller ulempe, for deg eller tredjepersoner, forårsaket av slikt innhold.',
          'CanEat forbeholder seg retten til å foreta oppdateringer og utbedringer av tjenesten uten å informere om dette. Ved annet planlagt vedlikehold og utbedring av webside og applikasjon, som fører til lengre tjenesteavbrudd og nedetid, skal CanEat tilstrebe å informere deg om på forhånd.',
          'CanEats tjenester aktualiserer ikke erstatningsansvar for direkte tap eller skader. CanEat er under enhver omstendighet ikke ansvarlig for indirekte eller direkte tap som følge av bruk eller mangler ved tjenesten, herunder tap ved driftsavbrudd hos tjenestemottaker, tapt fortjeneste eller kostnad som følge av at kontrakt med tredjemann faller bort eller ikke blir riktig oppfylt. CanEat er heller ikke ansvarlig for tapt informasjon eller data, som følge av endring eller avslutting av tjenesten, planlagt- eller ikke-planlagt tjenesteavbrudd, vedlikehold og utbedring, eller andre uforutsette hendelser, inkludert, men ikke begrenset til force majeure-omstendigheter.',
          'Feil i innholdsfortegnelse og næringsinnhold kan forekomme. CanEat er på ingen måte ansvarlig for skader som måtte oppstå i forbindelse med feil i innholdsfortegnelser og næringsinnhold.',
        ],
      },
      {
        title: 'Opphavsrett',
        paragraphs: [
          'Alt materiale, innhold og data som legges ut på CanEats produkt, i tillegg til produktets design og kildekode, er underlagt opphavsrett til åndsverk, varemerkerettigheter, databaserettigheter og / eller andre immaterielle rettigheter. Det er ulovlig å fullstendig eller delvis kopiere, endre, distribuere, bruke eller reprodusere produktets innhold uten skriftlig forhåndstillatelse fra CanEat.',
        ],
      },
      {
        title: 'Lovvalg og verneting',
        paragraphs: [
          'Brukervilkårene er underlagt og skal tolkes i samsvar med norsk rett. Enhver tvist som springer ut av brukervilkårene, og som ikke løses i minnelighet, skal behandles av norske domstoler. Verneting blir i Bergen.',
        ],
      },
      {
        title: 'Endringer',
        paragraphs: [
          'Vi kan fra tid til annen komme til å endre vår personvernpolicy for å følge lovmessige krav samt vår egen praksis for innsamling og behandling av data.',
        ],
      },
    ],
  },
}

const termsPage = {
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
}

const legalPages = {
  '/personvern/': privacyPage,
  '/privacy/': privacyPage,
  '/brukervilkar/': termsPage,
}

const normalizePath = (path) => {
  if (path === '/') return '/'
  return path.endsWith('/') ? path : `${path}/`
}

const stripBasePath = (path) => {
  if (!basePath) return path
  if (path === basePath) return '/'
  if (path.startsWith(`${basePath}/`)) return path.slice(basePath.length) || '/'
  return path
}

const Header = () => (
  <header className="site-header">
    <a className="brand-link" href={withBasePath('/')} aria-label="CanEat hjem">
      <img src={logoPurple} alt="CanEat" />
    </a>
    <nav aria-label="Hovedmeny">
      <a href={withBasePath('/#features')}>Funksjoner</a>
      <a href={withBasePath('/#how')}>Slik fungerer det</a>
      <a href={withBasePath('/#download')}>Last ned</a>
      <a href={withBasePath('/kontakt/')}>Kontakt</a>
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
      <a href={withBasePath('/om-oss/')}>Om oss</a>
      <a href={withBasePath('/kontakt/')}>Kontakt</a>
      <a href={withBasePath('/personvern/')}>Personvern</a>
      <a href={withBasePath('/brukervilkar/')}>Brukervilkår</a>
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
        </div>
      </div>

      <div className="hero-visual">
        <img
          className="hero-image"
          src={topImage}
          alt="CanEat appen viser et JA-resultat for Freia melkesjokolade"
          fetchPriority="high"
        />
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

    <section className="partners-section" id="samarbeidspartnere" aria-labelledby="partners-title">
      <div className="section-heading">
        <h2 id="partners-title">Samarbeidspartnere og støttespillere</h2>
      </div>
      <ul className="partner-grid">
        {partners.map(([name, logo]) => (
          <li className="partner-logo" key={name}>
            <img src={logo} alt={name} loading="lazy" />
          </li>
        ))}
      </ul>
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
        <a className="secondary-action" href={withBasePath('/om-oss/')}>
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

const getSectionId = (title) => title.toLowerCase().replaceAll(' ', '-')

const LegalBlock = ({ section, titleLevel = 'h2' }) => {
  const Heading = titleLevel

  return (
    <section className="legal-block" id={getSectionId(section.title)}>
      <Heading>{section.title}</Heading>
      {section.body ? <p>{section.body}</p> : null}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.items ? (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

const LegalPage = ({ page }) => {
  const Icon = page.icon
  const navSections = [
    ...page.sections,
    ...(page.fullPolicy
      ? [{ title: page.fullPolicy.title, id: 'fullstendig-policy' }, ...page.fullPolicy.sections]
      : []),
  ]

  return (
    <main className="page-main">
      <SubpageHero icon={Icon} title={page.title} lead={page.lead}>
        <p className="subpage-note">{page.intro}</p>
      </SubpageHero>

      <section className="legal-layout">
        <aside className="legal-nav" aria-label={`${page.title} innhold`}>
          {navSections.map((section) => (
            <a href={`#${section.id ?? getSectionId(section.title)}`} key={section.title}>
              {section.title}
            </a>
          ))}
        </aside>
        <div className="legal-content">
          {page.sections.map((section) => (
            <LegalBlock section={section} key={section.title} />
          ))}
          {page.fullPolicy ? (
            <section className="legal-full-policy" id="fullstendig-policy">
              <div className="legal-full-policy-heading">
                <h2>{page.fullPolicy.lead}</h2>
                <p>{page.fullPolicy.intro}</p>
              </div>
              {page.fullPolicy.sections.map((section) => (
                <LegalBlock section={section} key={section.title} titleLevel="h3" />
              ))}
            </section>
          ) : null}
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
        <a className="primary-action" href={withBasePath('/')}>
          Gå til forsiden
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </SubpageHero>
  </main>
)

function App() {
  const path = normalizePath(stripBasePath(window.location.pathname))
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
