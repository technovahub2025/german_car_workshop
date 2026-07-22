import './App.css'
import { useState } from 'react'
import decorativeTire from './assets/Screenshot 2026-03-27 155713.png'

const services = [
  {
    icon: 'bi-speedometer2',
    title: 'Inspektion & Wartung',
    text: 'Regelmaessige Checks nach Herstellervorgaben fuer Sicherheit und Werterhalt.'
  },
  {
    icon: 'bi-tools',
    title: 'Motor & Getriebe',
    text: 'Praezise Diagnose und professionelle Reparaturen fuer alle gaengigen Fahrzeugtypen.'
  },
  {
    icon: 'bi-snow',
    title: 'Klima-Service',
    text: 'Klimaanlagenwartung mit Dichtheitspruefung und umweltgerechter Befuellung.'
  },
  {
    icon: 'bi-shield-check',
    title: 'Bremsen & Fahrwerk',
    text: 'Schneller Austausch von Verschleissteilen mit geprueften Premium-Komponenten.'
  },
]

const stats = [
  { value: '15+', label: 'Jahre Erfahrung' },
  { value: '8.000+', label: 'Zufriedene Kunden' },
  { value: '98%', label: 'Weiterempfehlung' },
]

const testimonials = [
  {
    name: 'Lukas M.',
    role: 'BMW Fahrer',
    quote:
      'Faire Preise, klare Kommunikation und mein Wagen war schneller fertig als erwartet.'
  },
  {
    name: 'Anna K.',
    role: 'VW Golf Besitzerin',
    quote:
      'Sehr professionelles Team. Terminbuchung und Abholung liefen komplett stressfrei.'
  },
  {
    name: 'David R.',
    role: 'Firmenkunde',
    quote:
      'Unsere Flotte wird hier betreut. Zuverlaessig, termintreu und technisch top.'
  },
]

const workshopFeature = {
  leadImage:
    'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80',
  supportImageOne:
    'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80',
  supportImageTwo:
    'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=800&q=80',
}

const categoryTiles = [
  {
    title: 'Elektrik',
    image:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Innenraum & Zubehoer',
    image:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'PKW-Service',
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
  },
]

const heroSlides = [
  {
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    title: 'Schnellservice heute',
    points: [
      'Oelwechsel in 60 Minuten',
      'Bremsencheck ohne Wartezeit',
      'Kostenlose Fehlerauslese ab 99 EUR Service',
    ],
  },
  
  {
    image:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80',
    title: 'Diagnose & Elektronik',
    points: [
      'Moderne Computerdiagnose',
      'Warnleuchten schnell analysiert',
      'Transparente Fehlerberichte',
    ],
  },
  {
    image:
      'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?auto=format&fit=crop&w=1200&q=80',
    title: 'Reparatur mit Garantie',
    points: [
      'Original- oder OEM-Teile',
      'Erfahrene Meistermechaniker',
      'Klare Kosten vor Reparaturstart',
    ],
  },
]

function App() {
  const [issueWidgetOpen, setIssueWidgetOpen] = useState(false)
  const [issueSubmitted, setIssueSubmitted] = useState(false)
  const [issueForm, setIssueForm] = useState({
    name: '',
    email: '',
    phone: '',
    issue: '',
  })

  const handleIssueChange = (event) => {
    const { name, value } = event.target

    setIssueForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleIssueSubmit = (event) => {
    event.preventDefault()

    setIssueSubmitted(true)
    setIssueForm({
      name: '',
      email: '',
      phone: '',
      issue: '',
    })
  }

  return (
    <>
      <header className="hero-section" id="start">
        <nav className="navbar navbar-expand-lg py-3 hero-nav">
          <div className="container">
            <a className="navbar-brand brand-text" href="#start">
              AutoWerk Berlin
            </a>
            <button
              className="navbar-toggler border-0"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navMenu"
              aria-controls="navMenu"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navMenu">
              <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
                <li className="nav-item"><a className="nav-link" href="#leistungen">Leistungen</a></li>
                <li className="nav-item"><a className="nav-link" href="#ueber-uns">Ueber Uns</a></li>
                <li className="nav-item"><a className="nav-link" href="#bewertungen">Bewertungen</a></li>
                <li className="nav-item mt-3 mt-lg-0">
                  <a className="btn btn-cta" href="#kontakt">Termin anfragen</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div id="heroWorkshopCarousel" className="carousel slide hero-carousel-full" data-bs-ride="carousel">
          <div className="carousel-indicators">
            {heroSlides.map((_, index) => (
              <button
                key={`indicator-${index}`}
                type="button"
                data-bs-target="#heroWorkshopCarousel"
                data-bs-slide-to={index}
                className={index === 0 ? 'active' : ''}
                aria-current={index === 0 ? 'true' : undefined}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="carousel-inner">
            {heroSlides.map((slide, index) => (
              <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={slide.title}>
                <img src={slide.image} className="d-block w-100 hero-slide-image-full" alt={slide.title} />
                <div className="hero-global-overlay">
                  <div className="container hero-overlay-content">
                    <div className="row align-items-end g-4">
                      <div className="col-lg-7">
                        <p className="eyebrow mb-3">Meisterwerkstatt fuer deutsche Praezision</p>
                        <h1 className="display-5 fw-bold mb-4">Ihr Partner fuer sichere und zuverlaessige Mobilitaet</h1>
                        <p className="lead mb-4">
                          Von Inspektion bis Motorreparatur: Wir halten Ihr Fahrzeug in Bestform. Transparent,
                          termintreu und mit modernster Diagnosetechnik.
                        </p>
                        <div className="d-flex flex-wrap gap-3">
                          <a href="#kontakt" className="btn btn-cta btn-lg">Jetzt Termin buchen</a>
                          <a href="#leistungen" className="btn btn-outline-light btn-lg">Unsere Leistungen</a>
                        </div>
                      </div>

                      <div className="col-lg-5">
                        <div className="hero-slide-card">
                          <h3 className="mb-3">{slide.title}</h3>
                          <ul className="list-unstyled m-0 quick-list">
                            {slide.points.map((point) => (
                              <li key={point}><i className="bi bi-check2-circle" /> {point}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroWorkshopCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroWorkshopCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </header>

      <main>
        <section className="category-showcase py-5">
          <div className="container">
            <div className="category-panel">
              <img src={decorativeTire} alt="" className="decorative-tire" aria-hidden="true" />              <div className="row g-3 category-row">
                {categoryTiles.map((tile) => (
                  <div className="col-md-6 col-lg-4" key={tile.title}>
                    <article className="category-card">
                      <img src={tile.image} alt={tile.title} className="category-image" />
                      <div className="category-overlay">
                        <h4>{tile.title}</h4>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              <div className="category-content">
                <h3>Ihr starker Partner fuer Ersatzteile und Werkstattservice</h3>
                <p>
                  Wir arbeiten mit fuehrenden Lieferanten und bieten Ihnen hochwertige Komponenten,
                  professionelle Montage sowie transparente Beratung. So bleibt Ihr Fahrzeug
                  sicher, effizient und langfristig wertstabil.
                </p>
                <a href="#kontakt" className="btn btn-outline-dark px-4">Mehr erfahren</a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5" id="leistungen">
          <div className="container py-4">            <div className="section-title text-center mb-5">
              <p className="eyebrow-dark">Unsere Kernleistungen</p>
              <h2>Alles aus einer Werkstatt</h2>
            </div>
            <div className="row g-4">
              {services.map((service) => (
                <div className="col-md-6 col-lg-3" key={service.title}>
                  <article className="service-card h-100 p-4">
                    <i className={`bi ${service.icon} service-icon`} />
                    <h5 className="mt-3 mb-2">{service.title}</h5>
                    <p className="mb-0 text-muted">{service.text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="workshop-feature py-5" id="werkstatt">
          <div className="container py-4">            <div className="row g-5 align-items-center mb-5">
              <div className="col-lg-6">
                <div className="feature-image-wrap">
                  <img
                    src={workshopFeature.leadImage}
                    alt="Mechaniker bei der Fahrzeuginspektion"
                    className="img-fluid feature-main-image"
                  />
                  <div className="experience-badge">
                    <small>Mehr als</small>
                    <strong>20</strong>
                    <span>Jahre Erfahrung</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <p className="feature-kicker">Wer wir sind</p>
                <h2 className="mb-3">Professioneller Autoservice seit 1991</h2>
                <p className="text-muted mb-4">
                  Fahrzeuge werden technisch immer komplexer. Unser Team kombiniert moderne Diagnose,
                  saubere Werkstattprozesse und echte Praxiserfahrung, damit Ihr Auto sicher, zuverlaessig
                  und effizient auf der Strasse bleibt.
                </p>
                <a href="#kontakt" className="btn btn-outline-dark px-4">Mehr erfahren</a>
              </div>
            </div>

            <div className="row g-4 align-items-stretch">
              <div className="col-lg-5">
                <div className="feature-text-card h-100">
                  <p className="feature-kicker">Warum wir</p>
                  <h3 className="mb-3">Komplette Fahrzeugdiagnose aus einer Hand</h3>
                  <p className="text-muted mb-4">
                    Von Bremsen bis Elektronik: Wir analysieren Ihr Fahrzeug praezise und erstellen eine
                    klare, verstaendliche Empfehlung fuer die naechsten Schritte.
                  </p>
                  <ul className="list-unstyled feature-list mb-0">
                    <li><i className="bi bi-check-circle-fill" /> 24h Notfall-Hotline fuer Bestandskunden</li>
                    <li><i className="bi bi-check-circle-fill" /> Mobile Diagnose vor Ort bei Flottenkunden</li>
                    <li><i className="bi bi-check-circle-fill" /> Digitale Terminverwaltung rund um die Uhr</li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="row g-4 h-100">
                  <div className="col-md-6">
                    <img
                      src={workshopFeature.supportImageOne}
                      alt="Rotes Fahrzeug in der Werkstatt"
                      className="img-fluid support-image h-100 w-100"
                    />
                  </div>
                  <div className="col-md-6">
                    <img
                      src={workshopFeature.supportImageTwo}
                      alt="Bremsenservice in der Werkstatt"
                      className="img-fluid support-image h-100 w-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="why-us py-5" id="ueber-uns">
          <div className="container py-4">            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <p className="eyebrow-dark">Warum AutoWerk Berlin</p>
                <h2 className="mb-3">Technik, Vertrauen, Handschlag-Qualitaet</h2>
                <p className="text-muted mb-4">
                  Unser Team aus erfahrenen Mechatronikern arbeitet mit Herstellerdaten, klaren Prozessen
                  und ehrlicher Beratung. Sie wissen immer vorab, was gemacht wird und warum.
                </p>
                <div className="row g-3">
                  {stats.map((item) => (
                    <div className="col-4" key={item.label}>
                      <div className="stat-box p-3 text-center">
                        <h3 className="mb-1">{item.value}</h3>
                        <small>{item.label}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="cta-panel p-4 p-md-5">
                  <h4>Kostenlose Erstberatung</h4>
                  <p className="mb-4">
                    Unsicher bei einer Warnleuchte oder ungewohnten Geraeuschen? Wir pruefen Ihr Fahrzeug
                    und geben Ihnen eine klare Empfehlung.
                  </p>
                  <a href="#kontakt" className="btn btn-dark btn-lg">Anruf anfordern</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5" id="bewertungen">
          <div className="container py-4">            <div className="section-title text-center mb-5">
              <p className="eyebrow-dark">Kundenstimmen</p>
              <h2>Was unsere Kunden sagen</h2>
            </div>
            <div className="row g-4">
              {testimonials.map((review) => (
                <div className="col-md-6 col-lg-4" key={review.name}>
                  <div className="review-card h-100 p-4">
                    <p className="mb-3">"{review.quote}"</p>
                    <h6 className="mb-0">{review.name}</h6>
                    <small className="text-muted">{review.role}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section py-5" id="kontakt">
          <div className="container py-4">            <div className="row g-4 align-items-stretch">
              <div className="col-lg-5">
                <div className="contact-info h-100 p-4 p-md-5">
                  <p className="eyebrow mb-2">Kontakt</p>
                  <h2 className="mb-4">Termin vereinbaren</h2>
                  <ul className="list-unstyled m-0 contact-list">
                    <li><i className="bi bi-telephone-fill" /> +49 30 1234 5678</li>
                    <li><i className="bi bi-envelope-fill" /> service@autowerk-berlin.de</li>
                    <li><i className="bi bi-geo-alt-fill" /> Sonnenallee 45, 12045 Berlin</li>
                    <li><i className="bi bi-clock-fill" /> Mo - Fr: 08:00 - 18:00 | Sa: 09:00 - 14:00</li>
                  </ul>
                  <div className="mechanic-anim" aria-hidden="true">
                    <div className="mechanic-avatar">
                      <i className="bi bi-person-fill" />
                      <span className="avatar-badge">
                        <i className="bi bi-wrench-adjustable-circle-fill" />
                      </span>
                    </div>
                    <div className="mechanic-tool mechanic-tool-main">
                      <i className="bi bi-tools" />
                    </div>
                    <div className="mechanic-tool mechanic-tool-gear">
                      <i className="bi bi-gear-fill" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <form className="booking-form p-4 p-md-5">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Name</label>
                      <input type="text" className="form-control" placeholder="Ihr Name" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Telefon</label>
                      <input type="tel" className="form-control" placeholder="+49 ..." />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">E-Mail</label>
                      <input type="email" className="form-control" placeholder="name@email.de" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Fahrzeug</label>
                      <input type="text" className="form-control" placeholder="Marke / Modell" />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Nachricht</label>
                      <textarea className="form-control" rows="4" placeholder="Was sollen wir pruefen?" />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-cta btn-lg w-100">Anfrage senden</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-4 text-center">
        <div className="container">
          <small>© {new Date().getFullYear()} AutoWerk Berlin. Alle Rechte vorbehalten.</small>
        </div>
      </footer>

      <div className="issue-widget">
        {issueWidgetOpen ? (
          <div className="issue-panel shadow-lg" id="issue-panel">
            <div className="issue-panel-header">
              <div>
                <p className="issue-kicker mb-1">Issue melden</p>
                <h5 className="mb-0">Problem direkt an uns senden</h5>
              </div>
              <button
                type="button"
                className="issue-close btn btn-sm btn-light"
                onClick={() => setIssueWidgetOpen(false)}
                aria-label="Issue-Formular schliessen"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>

            <form className="issue-form" onSubmit={handleIssueSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={issueForm.name}
                  onChange={handleIssueChange}
                  placeholder="Ihr Name"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">E-Mail</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={issueForm.email}
                  onChange={handleIssueChange}
                  placeholder="name@email.de"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Telefon</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={issueForm.phone}
                  onChange={handleIssueChange}
                  placeholder="+49 ..."
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Issue</label>
                <textarea
                  className="form-control"
                  name="issue"
                  rows="4"
                  value={issueForm.issue}
                  onChange={handleIssueChange}
                  placeholder="Beschreiben Sie Ihr Anliegen"
                  required
                />
              </div>
              {issueSubmitted ? (
                <div className="issue-success mb-3">
                  Danke. Ihre Anfrage wurde vorbereitet und kann jetzt von unserem Team bearbeitet werden.
                </div>
              ) : null}
              <button type="submit" className="btn btn-cta w-100">
                Issue senden
              </button>
            </form>
          </div>
        ) : null}

        <button
          type="button"
          className="issue-launcher btn btn-cta shadow"
          onClick={() => {
            setIssueSubmitted(false)
            setIssueWidgetOpen((current) => !current)
          }}
          aria-expanded={issueWidgetOpen}
          aria-controls="issue-panel"
        >
          <i className="bi bi-chat-dots-fill me-2" />
          Issue
        </button>
      </div>
    </>
  )
}

export default App


