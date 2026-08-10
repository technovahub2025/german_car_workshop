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

const bookingSteps = ['Fahrzeug', 'Leistung', 'Datum & Zeit', 'Ihre Daten', 'Bestätigen']

const vehicles = [
  { make: 'BMW', model: '3er / 5er', icon: 'bi-car-front-fill' },
  { make: 'Mercedes-Benz', model: 'C-Klasse / E-Klasse', icon: 'bi-car-front-fill' },
  { make: 'Audi', model: 'A3 / A4 / A6', icon: 'bi-car-front-fill' },
  { make: 'Volkswagen', model: 'Golf / Passat / Tiguan', icon: 'bi-car-front-fill' },
  { make: 'Porsche', model: '911 / Macan / Cayenne', icon: 'bi-car-front-fill' },
  { make: 'Andere Marke', model: 'Wir helfen gerne weiter', icon: 'bi-three-dots' },
]

const bookingServices = [
  { name: 'Inspektion & Wartung', detail: 'Service nach Herstellervorgaben', duration: 'ca. 2–3 Std.', price: 'ab 149 €', icon: 'bi-speedometer2' },
  { name: 'Bremsen & Fahrwerk', detail: 'Prüfung und Austausch von Verschleißteilen', duration: 'ca. 2 Std.', price: 'ab 89 €', icon: 'bi-shield-check' },
  { name: 'Motor & Getriebe', detail: 'Diagnose und Reparatur', duration: 'nach Aufwand', price: 'ab 99 €', icon: 'bi-tools' },
  { name: 'Klima-Service', detail: 'Wartung, Dichtheitsprüfung und Befüllung', duration: 'ca. 1 Std.', price: 'ab 79 €', icon: 'bi-snow' },
  { name: 'Fahrzeugdiagnose', detail: 'Fehlerspeicher auslesen und analysieren', duration: 'ca. 45 Min.', price: 'ab 49 €', icon: 'bi-cpu' },
  { name: 'Elektrik', detail: 'Elektronik, Batterie und Beleuchtung', duration: 'nach Aufwand', price: 'ab 59 €', icon: 'bi-lightning-charge' },
  { name: 'Sonstiges', detail: 'Ihr Anliegen ist nicht dabei?', duration: 'nach Aufwand', price: 'Auf Anfrage', icon: 'bi-chat-square-text' },
]

const vehicleCatalog = {
  BMW: {
    models: { '3er': ['2018', '2019', '2020', '2021', '2022', '2023'], '5er': ['2017', '2018', '2019', '2020', '2021', '2022'], X3: ['2018', '2019', '2020', '2021', '2022', '2023'] },
    services: ['Inspektion & Wartung', 'Motor & Getriebe', 'Klima-Service', 'Bremsen & Fahrwerk', 'Elektrik', 'Fahrzeugdiagnose'],
  },
  'Mercedes-Benz': {
    models: { 'C-Klasse': ['2017', '2018', '2019', '2020', '2021', '2022'], 'E-Klasse': ['2016', '2017', '2018', '2019', '2020', '2021'], GLC: ['2018', '2019', '2020', '2021', '2022'] },
    services: ['Inspektion & Wartung', 'Motor & Getriebe', 'Klima-Service', 'Bremsen & Fahrwerk', 'Elektrik', 'Fahrzeugdiagnose'],
  },
  Audi: {
    models: { A3: ['2017', '2018', '2019', '2020', '2021', '2022'], A4: ['2016', '2017', '2018', '2019', '2020', '2021'], Q5: ['2018', '2019', '2020', '2021', '2022'] },
    services: ['Inspektion & Wartung', 'Motor & Getriebe', 'Klima-Service', 'Bremsen & Fahrwerk', 'Elektrik', 'Fahrzeugdiagnose'],
  },
  Volkswagen: {
    models: { Golf: ['2017', '2018', '2019', '2020', '2021', '2022'], Passat: ['2016', '2017', '2018', '2019', '2020', '2021'], Tiguan: ['2018', '2019', '2020', '2021', '2022'] },
    services: ['Inspektion & Wartung', 'Motor & Getriebe', 'Klima-Service', 'Bremsen & Fahrwerk', 'Elektrik', 'Fahrzeugdiagnose'],
  },
  Porsche: {
    models: { '911': ['2016', '2017', '2018', '2019', '2020', '2021'], Macan: ['2017', '2018', '2019', '2020', '2021'], Cayenne: ['2018', '2019', '2020', '2021', '2022'] },
    services: ['Inspektion & Wartung', 'Motor & Getriebe', 'Klima-Service', 'Bremsen & Fahrwerk', 'Elektrik', 'Fahrzeugdiagnose'],
  },
}

const getToday = () => new Date().toISOString().split('T')[0]

const getBookingId = () => {
  const random = typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).slice(2, 10)
  return `AW-${new Date().getFullYear()}-${random.toUpperCase()}`
}

function App() {
  const [issueWidgetOpen, setIssueWidgetOpen] = useState(false)
  const [issueSubmitted, setIssueSubmitted] = useState(false)
  const [issueForm, setIssueForm] = useState({
    name: '',
    email: '',
    phone: '',
    issue: '',
  })
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: 'Hallo! Wie können wir Ihnen helfen?' },
  ])
  const [bookingStep, setBookingStep] = useState(0)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [bookingSubmitting, setBookingSubmitting] = useState(false)
  const [bookingErrors, setBookingErrors] = useState({})
  const [booking, setBooking] = useState({
    vehicle: '',
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
    consent: false,
  })
  const [bookingId, setBookingId] = useState('')
  const [carSelector, setCarSelector] = useState({ brand: '', model: '', year: '', service: '' })
  const [carSelectorErrors, setCarSelectorErrors] = useState({})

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

  const answerChat = (question) => {
    const text = question.toLowerCase().trim()
    const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const hasAny = (...words) => words.some((word) => normalized.includes(word))

    if (/^(hi|hey|hallo|hello|guten morgen|guten tag|guten abend|moin)([!,. ]|$)/.test(normalized)) {
      return 'Hallo! Schön, dass Sie da sind. Wobei dürfen wir Ihnen helfen? Sie können mich gerne zu Services, Preisen, Terminen oder unserer Werkstatt fragen.'
    }
    if (hasAny('danke', 'vielen dank', 'super', 'perfekt')) return 'Sehr gerne! Wenn Sie noch Fragen haben, bin ich jederzeit für Sie da.'
    if (hasAny('wer seid', 'was macht ihr', 'was bieten', 'hilfe', 'helfen')) return 'Wir sind AutoWerk Berlin – Ihre Meisterwerkstatt für deutsche Fahrzeuge. Von Inspektion und Wartung bis Diagnose, Bremsen, Klima-Service und Reparaturen sind wir für Sie da.'
    if (hasAny('termin', 'buchen', 'reservieren', 'werkstattbesuch', 'auto abgeben', 'wann kann ich')) return 'Gerne! Wählen Sie im Fahrzeug-Selector Ihr Fahrzeug und die passende Leistung. Anschließend können Sie Ihren Wunschtermin online anfragen.'
    if (hasAny('preis', 'kosten', 'kostet', 'angebot', 'teuer', 'rechnung')) return 'Unsere Leistungen starten ab 49 € für eine Fahrzeugdiagnose, ab 79 € für einen Klima-Service und ab 149 € für eine Inspektion. Der genaue Preis hängt vom Fahrzeug und Aufwand ab – wir besprechen die Kosten transparent vorab.'
    if (hasAny('offnung', 'offnungszeiten', 'opening', 'hours', 'uhr', 'geoeffnet', 'geoffnet', 'samstag', 'sonntag', 'wann habt')) return 'Wir sind Montag bis Freitag von 08:00 bis 18:00 Uhr und Samstag von 09:00 bis 14:00 Uhr für Sie da. Sonntags ist die Werkstatt geschlossen.'
    if (hasAny('standort', 'adresse', 'weg', 'finden', 'berlin', 'sonnenallee', 'where are', 'located') || /\bwo\b/.test(normalized)) return 'Sie finden uns in der Sonnenallee 45, 12045 Berlin. Wir freuen uns auf Ihren Besuch!'
    if (hasAny('kontakt', 'telefon', 'nummer', 'email', 'e-mail', 'mail', 'erreich', 'anrufen')) return 'Sie erreichen uns unter +49 30 1234 5678 oder per E-Mail an service@autowerk-berlin.de.'
    if (hasAny('service', 'leistung', 'inspektion', 'wartung', 'brems', 'fahrwerk', 'motor', 'getriebe', 'klima', 'elektr', 'diagnose', 'fehler', 'warnleuchte', 'reparatur')) return 'Wir bieten Inspektion & Wartung, Motor & Getriebe, Bremsen & Fahrwerk, Klima-Service, Elektrik und Fahrzeugdiagnose für viele deutsche Fahrzeugmodelle an. Mit unserem Fahrzeug-Selector finden Sie schnell die passende Leistung.'
    if (hasAny('bmw', 'mercedes', 'audi', 'volkswagen', 'vw', 'porsche', 'golf', 'fahrzeug', 'auto', 'wagen', 'modell', 'baujahr')) return 'Wir betreuen viele deutsche Fahrzeugmodelle, unter anderem BMW, Mercedes-Benz, Audi, Volkswagen und Porsche. Teilen Sie uns gerne Marke, Modell und Baujahr mit – dann finden wir den passenden Service.'
    return 'Dazu habe ich leider noch keine passende Antwort. Unser Team hilft Ihnen gerne persönlich weiter – buchen Sie einen Termin oder kontaktieren Sie uns direkt.'
  }

  const sendChatMessage = (question = chatInput) => {
    const cleanQuestion = question.trim()
    if (!cleanQuestion) return
    setChatMessages((current) => [...current, { from: 'user', text: cleanQuestion }, { from: 'bot', text: answerChat(cleanQuestion) }])
    setChatInput('')
  }

  const handleChatAction = (action) => {
    const actions = {
      'Termin buchen': ['Ich möchte einen Termin buchen.', 'fahrzeugauswahl'],
      'Service finden': ['Welche Services bieten Sie an?', 'fahrzeugauswahl'],
      Preise: ['Was kosten Ihre Services?', 'kontakt'],
      Öffnungszeiten: ['Wie sind Ihre Öffnungszeiten?', 'kontakt'],
      Standort: ['Wo ist Ihre Werkstatt?', 'kontakt'],
      Kontakt: ['Wie kann ich Sie kontaktieren?', 'kontakt'],
    }
    const [question, target] = actions[action]
    sendChatMessage(question)
    if (target) window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }), 80)
  }

  const updateBooking = (event) => {
    const { name, value, type, checked } = event.target
    setBooking((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setBookingErrors((current) => ({ ...current, [name]: '' }))
  }

  const validateBookingStep = () => {
    const errors = {}
    if (bookingStep === 0 && !booking.vehicle) errors.vehicle = 'Bitte wählen Sie Ihr Fahrzeug.'
    if (bookingStep === 1 && !booking.service) errors.service = 'Bitte wählen Sie eine Leistung.'
    if (bookingStep === 2) {
      if (!booking.date) errors.date = 'Bitte wählen Sie ein Datum.'
      if (!booking.time) errors.time = 'Bitte wählen Sie eine Uhrzeit.'
    }
    if (bookingStep === 3) {
      if (!booking.name.trim()) errors.name = 'Bitte geben Sie Ihren Namen ein.'
      if (!/^\S+@\S+\.\S+$/.test(booking.email)) errors.email = 'Bitte geben Sie eine gültige E-Mail ein.'
      if (!booking.phone.trim()) errors.phone = 'Bitte geben Sie Ihre Telefonnummer ein.'
      if (!booking.consent) errors.consent = 'Bitte stimmen Sie der Kontaktaufnahme zu.'
    }
    setBookingErrors(errors)
    return Object.keys(errors).length === 0
  }

  const nextBookingStep = () => {
    if (validateBookingStep()) setBookingStep((current) => Math.min(current + 1, bookingSteps.length - 1))
  }

  const submitBooking = async (event) => {
    event.preventDefault()
    if (bookingSubmitting || bookingComplete || !validateBookingStep()) return
    setBookingSubmitting(true)
    const id = getBookingId()
    const payload = { ...booking, bookingId: id, createdAt: new Date().toISOString() }
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('API unavailable')
    } catch {
      const savedBookings = JSON.parse(localStorage.getItem('autowerk-bookings') || '[]')
      localStorage.setItem('autowerk-bookings', JSON.stringify([...savedBookings, payload]))
    }
    setBookingId(id)
    setBookingComplete(true)
    setBookingSubmitting(false)
  }

  const selectorModels = carSelector.brand ? Object.keys(vehicleCatalog[carSelector.brand].models) : []
  const selectorYears = carSelector.brand && carSelector.model ? vehicleCatalog[carSelector.brand].models[carSelector.model] : []
  const selectorServices = carSelector.brand ? bookingServices.filter((service) => vehicleCatalog[carSelector.brand].services.includes(service.name)) : []

  const updateCarSelector = (event) => {
    const { name, value } = event.target
    setCarSelector((current) => ({
      ...current,
      [name]: value,
      ...(name === 'brand' ? { model: '', year: '', service: '' } : {}),
      ...(name === 'model' ? { year: '', service: '' } : {}),
    }))
    setCarSelectorErrors({})
  }

  const continueFromCarSelector = () => {
    const errors = {}
    if (!carSelector.brand) errors.brand = 'Bitte wählen Sie eine Marke.'
    if (!carSelector.model) errors.model = 'Bitte wählen Sie ein Modell.'
    if (!carSelector.year) errors.year = 'Bitte wählen Sie ein Baujahr.'
    if (!carSelector.service) errors.service = 'Bitte wählen Sie eine Leistung.'
    setCarSelectorErrors(errors)
    if (Object.keys(errors).length === 0) {
      setBooking((current) => ({ ...current, vehicle: `${carSelector.brand} ${carSelector.model} (${carSelector.year})`, service: carSelector.service }))
      setBookingStep(2)
      document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })
    }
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
                <li className="nav-item"><a className="nav-link" href="#fahrzeugauswahl">Fahrzeug auswählen</a></li>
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

        <section className="car-selector-section py-5" id="fahrzeugauswahl">
          <div className="container py-4">
            <div className="car-selector-panel">
              <div className="row align-items-center g-4">
                <div className="col-lg-5">
                  <p className="eyebrow-dark mb-2">Passgenauer Service</p>
                  <h2 className="mb-3">Finden Sie den richtigen Service für Ihr Fahrzeug</h2>
                  <p className="text-muted mb-0">Wählen Sie Marke, Modell und Baujahr. Wir zeigen Ihnen anschließend die passenden Leistungen für Ihr Fahrzeug.</p>
                </div>
                <div className="col-lg-7">
                  <div className="car-selector-fields row g-3">
                    <div className="col-md-4"><label className="form-label" htmlFor="car-brand">Marke</label><select id="car-brand" name="brand" value={carSelector.brand} onChange={updateCarSelector} className={`form-select ${carSelectorErrors.brand ? 'is-invalid' : ''}`}><option value="">Marke wählen</option>{Object.keys(vehicleCatalog).map((brand) => <option key={brand}>{brand}</option>)}</select>{carSelectorErrors.brand && <div className="booking-error">{carSelectorErrors.brand}</div>}</div>
                    <div className="col-md-4"><label className="form-label" htmlFor="car-model">Modell</label><select id="car-model" name="model" value={carSelector.model} onChange={updateCarSelector} disabled={!carSelector.brand} className={`form-select ${carSelectorErrors.model ? 'is-invalid' : ''}`}><option value="">Modell wählen</option>{selectorModels.map((model) => <option key={model}>{model}</option>)}</select>{carSelectorErrors.model && <div className="booking-error">{carSelectorErrors.model}</div>}</div>
                    <div className="col-md-4"><label className="form-label" htmlFor="car-year">Baujahr</label><select id="car-year" name="year" value={carSelector.year} onChange={updateCarSelector} disabled={!carSelector.model} className={`form-select ${carSelectorErrors.year ? 'is-invalid' : ''}`}><option value="">Jahr wählen</option>{selectorYears.map((year) => <option key={year}>{year}</option>)}</select>{carSelectorErrors.year && <div className="booking-error">{carSelectorErrors.year}</div>}</div>
                  </div>
                </div>
              </div>

              {carSelector.brand && carSelector.model && carSelector.year ? (
                <div className="car-selector-results">
                  <div className="selected-vehicle"><span><i className="bi bi-check-circle-fill" /> Ausgewähltes Fahrzeug</span><strong>{carSelector.brand} {carSelector.model} – Baujahr {carSelector.year}</strong></div>
                  <div className="car-service-heading"><h4>Passende Leistungen für Ihr Fahrzeug</h4><span>Passend für Ihre Auswahl</span></div>
                  <div className="car-service-grid">
                    {selectorServices.map((service) => <button type="button" className={`car-service-option ${carSelector.service === service.name ? 'is-selected' : ''}`} onClick={() => { setCarSelector((current) => ({ ...current, service: service.name })); setCarSelectorErrors((current) => ({ ...current, service: '' })) }} key={service.name}><i className={`bi ${service.icon}`} /><span><strong>{service.name}</strong><small>{service.detail}</small></span><i className="bi bi-arrow-right" /></button>)}
                  </div>
                  {carSelectorErrors.service && <div className="booking-error mt-2">{carSelectorErrors.service}</div>}
                  <div className="text-end mt-3"><button type="button" className="btn btn-cta" onClick={continueFromCarSelector}>Termin buchen <i className="bi bi-arrow-right ms-2" /></button></div>
                </div>
              ) : <div className="car-selector-hint"><i className="bi bi-car-front" /> Bitte wählen Sie zunächst Marke, Modell und Baujahr.</div>}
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
                <form className="booking-form p-4 p-md-5" onSubmit={submitBooking}>
                  <div className="booking-heading d-flex justify-content-between align-items-start gap-3 mb-4">
                    <div>
                      <p className="eyebrow-dark mb-1">Online buchen</p>
                      <h3 className="mb-1">Ihr Werkstatttermin</h3>
                      <p className="text-muted mb-0 small">In wenigen Schritten zum passenden Termin.</p>
                    </div>
                    <span className="booking-step-count">{bookingComplete ? '✓' : `${bookingStep + 1}/${bookingSteps.length}`}</span>
                  </div>

                  {!bookingComplete ? (
                    <>
                      <div className="booking-progress" aria-label="Buchungsfortschritt">
                        {bookingSteps.map((step, index) => (
                          <div className={`booking-progress-step ${index <= bookingStep ? 'is-active' : ''}`} key={step}>
                            <span>{index + 1}</span><small>{step}</small>
                          </div>
                        ))}
                      </div>

                      {bookingStep === 0 ? (
                        <div className="booking-stage">
                          <h5>Welches Fahrzeug bringen Sie mit?</h5>
                          <div className="booking-choice-grid">
                            {vehicles.map((vehicle) => (
                              <button type="button" className={`booking-choice ${booking.vehicle === vehicle.make ? 'is-selected' : ''}`} onClick={() => { setBooking((current) => ({ ...current, vehicle: vehicle.make })); setBookingErrors({}) }} key={vehicle.make}>
                                <i className={`bi ${vehicle.icon}`} /><strong>{vehicle.make}</strong><small>{vehicle.model}</small>
                              </button>
                            ))}
                          </div>
                          {bookingErrors.vehicle && <div className="booking-error">{bookingErrors.vehicle}</div>}
                        </div>
                      ) : null}

                      {bookingStep === 1 ? (
                        <div className="booking-stage">
                          <h5>Welche Leistung benötigen Sie?</h5>
                          <div className="booking-service-list">
                            {bookingServices.map((service) => (
                              <button type="button" className={`booking-service ${booking.service === service.name ? 'is-selected' : ''}`} onClick={() => { setBooking((current) => ({ ...current, service: service.name })); setBookingErrors({}) }} key={service.name}>
                                <i className={`bi ${service.icon}`} /><span><strong>{service.name}</strong><small>{service.detail}</small></span><em>{service.duration}<br />{service.price}</em>
                              </button>
                            ))}
                          </div>
                          {bookingErrors.service && <div className="booking-error">{bookingErrors.service}</div>}
                        </div>
                      ) : null}

                      {bookingStep === 2 ? (
                        <div className="booking-stage">
                          <h5>Wann dürfen wir Sie erwarten?</h5>
                          <div className="row g-3">
                            <div className="col-md-6"><label className="form-label" htmlFor="booking-date">Wunschtermin</label><input id="booking-date" name="date" type="date" min={getToday()} value={booking.date} onChange={updateBooking} className={`form-control ${bookingErrors.date ? 'is-invalid' : ''}`} />{bookingErrors.date && <div className="booking-error">{bookingErrors.date}</div>}</div>
                            <div className="col-md-6"><label className="form-label" htmlFor="booking-time">Uhrzeit</label><select id="booking-time" name="time" value={booking.time} onChange={updateBooking} className={`form-select ${bookingErrors.time ? 'is-invalid' : ''}`}><option value="">Zeitfenster wählen</option><option>08:00 – 09:00</option><option>09:00 – 10:00</option><option>10:00 – 11:00</option><option>11:00 – 12:00</option><option>13:00 – 14:00</option><option>14:00 – 15:00</option><option>15:00 – 16:00</option><option>16:00 – 17:00</option></select>{bookingErrors.time && <div className="booking-error">{bookingErrors.time}</div>}</div>
                          </div>
                          <div className="booking-note"><i className="bi bi-info-circle" /> Wir melden uns innerhalb eines Werktags zur finalen Bestätigung.</div>
                        </div>
                      ) : null}

                      {bookingStep === 3 ? (
                        <div className="booking-stage">
                          <h5>Wie können wir Sie erreichen?</h5>
                          <div className="row g-3">
                            {[['name', 'Name', 'Ihr vollständiger Name', 'text'], ['phone', 'Telefon', '+49 ...', 'tel'], ['email', 'E-Mail', 'name@email.de', 'email']].map(([name, label, placeholder, type]) => <div className={name === 'name' ? 'col-12' : 'col-md-6'} key={name}><label className="form-label" htmlFor={`booking-${name}`}>{label}</label><input id={`booking-${name}`} name={name} type={type} value={booking[name]} onChange={updateBooking} placeholder={placeholder} className={`form-control ${bookingErrors[name] ? 'is-invalid' : ''}`} />{bookingErrors[name] && <div className="booking-error">{bookingErrors[name]}</div>}</div>)}
                            <div className="col-12"><label className="form-label" htmlFor="booking-notes">Hinweise (optional)</label><textarea id="booking-notes" name="notes" value={booking.notes} onChange={updateBooking} className="form-control" rows="3" placeholder="Zum Beispiel: Warnleuchte, gewünschter Ersatzwagen ..." /></div>
                            <div className="col-12"><label className="booking-consent"><input name="consent" type="checkbox" checked={booking.consent} onChange={updateBooking} /> <span>Ich stimme zu, dass AutoWerk Berlin meine Angaben zur Terminvereinbarung kontaktiert.</span></label>{bookingErrors.consent && <div className="booking-error">{bookingErrors.consent}</div>}</div>
                          </div>
                        </div>
                      ) : null}

                      {bookingStep === 4 ? (
                        <div className="booking-stage">
                          <h5>Bitte prüfen Sie Ihre Angaben</h5>
                          <div className="booking-summary"><div><span>Fahrzeug</span><strong>{booking.vehicle}</strong></div><div><span>Leistung</span><strong>{booking.service}</strong></div><div><span>Termin</span><strong>{new Date(`${booking.date}T12:00:00`).toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}<br />{booking.time} Uhr</strong></div><div><span>Kontakt</span><strong>{booking.name}<br />{booking.email} · {booking.phone}</strong></div></div>
                        </div>
                      ) : null}

                      <div className="booking-actions"><button type="button" className="btn btn-link booking-back" onClick={() => setBookingStep((current) => Math.max(current - 1, 0))} disabled={bookingStep === 0}>Zurück</button>{bookingStep < 4 ? <button type="button" className="btn btn-cta" onClick={nextBookingStep}>Weiter <i className="bi bi-arrow-right ms-2" /></button> : <button type="submit" className="btn btn-cta" disabled={bookingSubmitting}>{bookingSubmitting ? 'Wird gesendet ...' : 'Termin verbindlich anfragen'} <i className="bi bi-check2 ms-2" /></button>}</div>
                    </>
                  ) : (
                    <div className="booking-success text-center"><div className="booking-success-icon"><i className="bi bi-check2" /></div><p className="eyebrow-dark mb-2">Anfrage erhalten</p><h3>Vielen Dank, {booking.name.split(' ')[0]}!</h3><p className="text-muted">Wir haben Ihren Wunschtermin vorgemerkt und melden uns innerhalb eines Werktags bei Ihnen.</p><div className="booking-id"><small>Ihre Buchungsnummer</small><strong>{bookingId}</strong></div><div className="booking-confirmation-summary text-start"><strong>{booking.vehicle} · {booking.service}</strong><span>{new Date(`${booking.date}T12:00:00`).toLocaleDateString('de-DE')} · {booking.time} Uhr</span></div><button type="button" className="btn btn-outline-dark mt-4" onClick={() => { setBookingComplete(false); setBookingStep(0); setBookingId(''); setBooking({ vehicle: '', service: '', date: '', time: '', name: '', email: '', phone: '', notes: '', consent: false }) }}>Neue Buchung</button></div>
                  )}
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

      <div className="chatbot-widget">
        {chatbotOpen ? (
          <div className="chatbot-panel shadow-lg" id="support-chat" role="dialog" aria-label="AutoWerk Kundenservice Chat">
            <div className="chatbot-header">
              <div className="chatbot-agent"><span className="chatbot-avatar"><i className="bi bi-headset" /></span><span><strong>AutoWerk Service</strong><small>Wir helfen Ihnen gerne</small></span></div>
              <button type="button" className="chatbot-close" onClick={() => setChatbotOpen(false)} aria-label="Chat schliessen"><i className="bi bi-x-lg" /></button>
            </div>
            <div className="chatbot-messages" aria-live="polite">
              {chatMessages.map((message, index) => <div className={`chat-message ${message.from}`} key={`${message.from}-${index}`}><span>{message.text}</span></div>)}
            </div>
            <div className="chatbot-actions">
              {['Termin buchen', 'Service finden', 'Preise', 'Öffnungszeiten', 'Standort', 'Kontakt'].map((action) => <button type="button" key={action} onClick={() => handleChatAction(action)}>{action}</button>)}
            </div>
            <form className="chatbot-input" onSubmit={(event) => { event.preventDefault(); sendChatMessage() }}>
              <input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ihre Frage ..." aria-label="Ihre Frage" />
              <button type="submit" aria-label="Nachricht senden"><i className="bi bi-send-fill" /></button>
            </form>
            <div className="chatbot-footer"><button type="button" onClick={() => document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })}>Kontakt aufnehmen</button><span>Antworten vom AutoWerk Service</span></div>
          </div>
        ) : null}
        <button type="button" className="chatbot-launcher btn btn-cta shadow" onClick={() => setChatbotOpen((current) => !current)} aria-expanded={chatbotOpen} aria-controls="support-chat"><i className={`bi ${chatbotOpen ? 'bi-x-lg' : 'bi-chat-dots-fill'} me-2`} />{chatbotOpen ? 'Schliessen' : 'Fragen? Chat starten'}</button>
      </div>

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


