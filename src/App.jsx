
import { useState } from 'react'
import './App.css'
import Packages from './Packages'
import {
  PrivacyPolicy,
  TermsConditions,
  CancellationPolicy
} from './LegalPages'

function App() {
  const whatsappNumber = '918218561662'

  const googleSheetURL =
    'https://script.google.com/macros/s/AKfycbyxqtWVBUAI6q-NqMYpbvNTr-0fzVTiXkueOtxgxagJkbDYV_-rlNQZ5fKDqKU7ey0B/exec'

  const [selectedPackageFilter, setSelectedPackageFilter] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showEnquiry, setShowEnquiry] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [form, setForm] = useState({
    name: '',
    phone: '',
    destination: '',
    date: '',
    travellers: '2',
    tripType: 'Group Trip',
    message: '',
    consent: false
  })

  // Legal pages
  const currentPath = window.location.pathname

  if (currentPath === '/privacy-policy') {
    return <PrivacyPolicy />
  }

  if (currentPath === '/terms-and-conditions') {
    return <TermsConditions />
  }

  if (currentPath === '/cancellation-policy') {
    return <CancellationPolicy />
  }

  // WhatsApp function
  const openWhatsApp = (message) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // Form input handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Enquiry submission
  const handleBooking = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert('Please enter a valid 10-digit Indian mobile number.')
      return
    }

    if (!form.consent) {
      alert('Please accept the privacy consent.')
      return
    }

    if (!form.name.trim() || !form.destination || !form.date) {
      alert('Please fill all required details.')
      return
    }

    setIsSubmitting(true)

    const enquiryData = {
      name: form.name.trim(),
      phone: form.phone,
      destination: form.destination,
      date: form.date,
      travellers: form.travellers,
      tripType: form.tripType,
      message: form.message,
      submissionId: crypto.randomUUID()
    }

    const whatsappMessage = `
Hello DB Holidays and Packages!

I want to enquire about a trip.

Name: ${form.name}
Mobile: ${form.phone}
Destination: ${form.destination}
Travel Date: ${form.date}
Travellers: ${form.travellers}
Trip Type: ${form.tripType}
Additional Requirements: ${form.message}

Please share the package details.
`

    // Open WhatsApp tab immediately
    const whatsappWindow = window.open('about:blank', '_blank')

    try {
      // Save enquiry in Google Sheets
      await fetch(googleSheetURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(enquiryData)
      })

      // Open WhatsApp with customer details
      if (whatsappWindow) {
        whatsappWindow.location.href =
          `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
      }

      setShowEnquiry(false)

      alert(
        'Your enquiry request has been processed. Please press Send in WhatsApp.'
      )

    } catch (error) {
      if (whatsappWindow) whatsappWindow.close()

      console.error('Enquiry Error:', error)

      alert('Something went wrong. Please try again.')

    } finally {
      setIsSubmitting(false)
    }
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const today = new Date().toISOString().split('T')[0]

  // Gallery destinations
  const galleryItems = [
    {
      title: 'Manali, India',
      category: 'DOMESTIC',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900',
      large: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200'
    },
    {
      title: 'Goa, India',
      category: 'DOMESTIC',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900',
      large: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200'
    },
    {
      title: 'Kashmir, India',
      category: 'DOMESTIC',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=900',
      large: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=1200'
    },
    {
      title: 'Kerala, India',
      category: 'DOMESTIC',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900',
      large: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200'
    },
    {
      title: 'Dubai, UAE',
      category: 'INTERNATIONAL',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900',
      large: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200'
    },
    {
      title: 'Bali, Indonesia',
      category: 'INTERNATIONAL',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900',
      large: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200'
    },
    {
      title: 'Thailand',
      category: 'INTERNATIONAL',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=900',
      large: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1200'
    },
    {
      title: 'Singapore',
      category: 'INTERNATIONAL',
      image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900',
      large: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200'
    }
  ]

  // Customer reviews
  const reviews = [
    {
      name: 'Priya Sharma',
      image: '/images/priya-demo.jpg',
      text: 'A beautiful travel experience! The trip planning was smooth and the destinations were amazing.'
    },
    {
      name: 'Rahul Verma',
      image: '/images/rahul-demo.jpg',
      text: 'Loved the idea of travelling with new people. A wonderful concept for group travellers.'
    },
    {
      name: 'Neha Gupta',
      image: '/images/neha-demo.jpg',
      text: 'A lovely holiday experience with beautiful memories. Looking forward to another trip!'
    },
    {
      name: 'Ananya Singh',
      image: '/images/ananya-demo.jpg',
      text: 'The family holiday planning concept is wonderful. It makes exploring new places easier.'
    },
    {
      name: 'Arjun Mehta',
      image: '/images/arjun-demo.jpg',
      text: 'Exploring new destinations and meeting fellow travellers sounds like an amazing experience.'
    },
    {
      name: 'Simran Kaur',
      image: '/images/simran-demo.jpg',
      text: 'Beautiful destinations, exciting travel plans and memorable holiday ideas. Loved the concept!'
    }
  ]

  const experienceItems = [
    {
      title: 'Couple Trips',
      icon: '♡',
      text: 'Beautiful escapes and romantic memories for two.',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900',
      filter: 'Couple'
    },
    {
      title: 'Family Holidays',
      icon: '⌂',
      text: 'Wonderful destinations and memories with loved ones.',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900',
      filter: 'Family'
    },
    {
      title: 'Group Adventures',
      icon: '✈',
      text: 'Meet new people, explore together and enjoy every moment.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900',
      filter: 'Group'
    }
  ]

  return (
    <div className="website">

      {/* HEADER */}

      <header className="navbar">

        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">✈</span>
          <span>
            DB <b>HOLIDAYS</b>
            <small>AND PACKAGES</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
          <a href="#contact" onClick={closeMenu}>Contact Us</a>
        </nav>

        <button
          className="nav-button"
          onClick={() => {
            setShowEnquiry(true)
            closeMenu()
          }}
        >
          Plan My Trip ↗
        </button>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow">✦ YOUR JOURNEY, OUR PASSION</span>

            <h1>
              Explore The World.<br />
              <span>Make Memories.</span>
            </h1>

            <p>
              Discover beautiful destinations, unforgettable experiences
              and amazing journeys with DB Holidays and Packages.
            </p>

            <div className="hero-actions">
              <a href="#packages" className="primary-button">
                Explore Packages ↗
              </a>

              <a href="#contact" className="secondary-button">
                Contact Us
              </a>
            </div>

            <div className="hero-note">
              ✦ Trips for couples, families and travel groups
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}

        <section className="intro section" id="about">

          <span className="eyebrow dark">
            ABOUT DB HOLIDAYS AND PACKAGES
          </span>

          <h2>
            Your Journey,<br />
            Our Responsibility.
          </h2>

          <p>
            At DB HOLIDAYS AND PACKAGES, we believe every journey
            should be memorable. We help travellers explore beautiful
            destinations through thoughtfully planned domestic and
            international tour packages.

            Whether you are planning a family vacation, a romantic
            getaway, a group trip or a spiritual journey, we offer
            travel options that can be customised according to
            your preferences and budget.

            From destination selection to trip planning, our aim
            is to make your travel experience simple, convenient
            and enjoyable.
          </p>

          <h3 className="about-tagline">
            Explore More. Travel Better. Create Memories.
          </h3>

        </section>

        {/* TOUR PACKAGES */}

        <Packages
          selectedFilter={selectedPackageFilter}
          onFilterSelect={setSelectedPackageFilter}
        />

        {/* TRAVEL GALLERY */}

        <section className="gallery-section section" id="gallery">

          <span className="eyebrow dark">EXPLORE THE WORLD</span>

          <h2>Beautiful Places. Unforgettable Memories.</h2>

          <p className="gallery-subtitle">
            Discover breathtaking destinations for your next adventure.
          </p>

          <div className="gallery-grid">

            {galleryItems.map((item) => (
              <div
                className="gallery-card"
                key={item.title}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="gallery-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}

          </div>

        </section>

        {/* GALLERY LIGHTBOX */}

        {selectedImage && (
          <div
            className="gallery-lightbox"
            onClick={() => setSelectedImage(null)}
          >

            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <div
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.large}
                alt={selectedImage.title}
              />

              <h3>{selectedImage.title}</h3>
            </div>

          </div>
        )}

        {/* EXPERIENCE SECTION */}

        <section className="experience section" id="experience">

          <span className="eyebrow">TRAVEL YOUR WAY</span>

          <h2>
            Every Journey Has<br />
            A Different Story.
          </h2>

          <p className="experience-subtitle">
            Choose your travel style. We will help you create memories.
          </p>

          <div className="experience-grid">

            {experienceItems.map((item) => (
              <div className="experience-card" key={item.title}>

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="experience-card-overlay">

                  <span className="experience-icon">{item.icon}</span>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackageFilter(item.filter)

                      document.getElementById('packages')?.scrollIntoView({
                        behavior: 'smooth'
                      })
                    }}
                  >
                    Explore {item.title} ↗
                  </button>

                </div>

              </div>
            ))}

          </div>

        </section>

        {/* CUSTOMER REVIEWS */}

        <section className="reviews-section section" id="reviews">

          <span className="eyebrow dark">TRAVELLER STORIES</span>

          <h2>Memories That Make Us Smile.</h2>

          <p className="reviews-subtitle">
            Discover what travellers love about exploring with us.
          </p>

          <div className="reviews-slider">

            <div className="reviews-track">

              {[...reviews, ...reviews].map((review, index) => (
                <div
                  className="review-card"
                  key={`${review.name}-${index}`}
                  aria-hidden={index >= reviews.length}
                >

                  <img
                    src={review.image}
                    alt={review.name}
                  />

                  <h3>{review.name}</h3>

                  <div className="review-stars">★★★★★</div>

                  <p>"{review.text}"</p>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="contact section" id="contact">

          <span className="eyebrow dark">
            PLAN YOUR NEXT ADVENTURE
          </span>

          <h2>Let's Plan Your Trip!</h2>

          <p>
            Share your travel requirements and our team will contact you.
          </p>

          <form className="booking-form" onSubmit={handleBooking}>

            <div className="form-grid">

              <div className="form-group">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  minLength="2"
                  maxLength="80"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Mobile Number *</label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  maxLength="10"
                  required
                />
              </div>

              <div className="form-group">
                <label>Select Destination *</label>

                <select
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose destination</option>
                  <option value="Manali">Manali</option>
                  <option value="Goa">Goa</option>
                  <option value="Kashmir">Kashmir</option>
                  <option value="Rishikesh">Rishikesh</option>
                  <option value="Jaipur">Jaipur</option>
                  <option value="Other">Other destination</option>
                </select>
              </div>

              <div className="form-group">
                <label>Travel Date *</label>

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={today}
                  required
                />
              </div>

              <div className="form-group">
                <label>Number of Travellers *</label>

                <select
                  name="travellers"
                  value={form.travellers}
                  onChange={handleChange}
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4 Persons</option>
                  <option value="5">5 Persons</option>
                  <option value="6+">6+ Persons</option>
                </select>
              </div>

              <div className="form-group">
                <label>Trip Type *</label>

                <select
                  name="tripType"
                  value={form.tripType}
                  onChange={handleChange}
                >
                  <option value="Group Trip">Group Trip</option>
                  <option value="Couple Trip">Couple Trip</option>
                  <option value="Family Trip">Family Trip</option>
                  <option value="Solo Trip">Solo Trip</option>
                  <option value="Senior Citizen Trip">
                    Senior Citizen Trip
                  </option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Additional Requirements</label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your travel plans..."
                  maxLength="500"
                  rows="4"
                />
              </div>

            </div>

            <label className="consent">

              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                required
              />

              I agree that DB Holidays and Packages may use these details
              to respond to my travel enquiry.

            </label>

            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Submitting...'
                : 'Send Enquiry on WhatsApp ↗'}
            </button>

            <p className="form-note">
              Your enquiry will open in WhatsApp. You must press Send
              in WhatsApp to submit it.
            </p>

          </form>

        </section>

      </main>

      {/* FLOATING WHATSAPP BUTTON */}

      <a
        href="https://wa.me/918218561662?text=Hello%20DB%20Holidays%20and%20Packages!%20I%20want%20to%20plan%20a%20trip."
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <span>☏</span>
        <small>Chat with us</small>
      </a>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-brand">

            <h2>✈ DB HOLIDAYS</h2>

            <h4>AND PACKAGES</h4>

            <p>
              Discover beautiful destinations, unforgettable experiences
              and amazing journeys with us.
            </p>

            <a
              href="https://wa.me/918218561662"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp ↗
            </a>

          </div>

          <div className="footer-links">

            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#packages">Tour Packages</a>
            <a href="#about">About Us</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact Us</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-and-conditions">Terms & Conditions</a>
            <a href="/cancellation-policy">Cancellation & Refund Policy</a>

          </div>

          <div className="footer-links">

            <h3>Our Packages</h3>

            <a href="#packages">Domestic Tours</a>
            <a href="#packages">International Tours</a>
            <a href="#packages">Couple Trips</a>
            <a href="#packages">Family Holidays</a>
            <a href="#packages">Group Adventures</a>

          </div>

          <div className="footer-contact">

            <h3>Contact Us</h3>

            <p>📞 +91 82185 61662</p>

            <p>💬 WhatsApp Enquiries</p>

            <p>
              📧 Email:
              <a href="mailto:enquiry.dbholidays@gmail.com">
                enquiry.dbholidays@gmail.com
              </a>
            </p>

            <p>
              📍 Office Address:
              <span>
                DB HOLIDAYS & PACKAGES, DHEDHA, KANUJA ROAD,
                MURADNAGAR, GHAZIABAD, UP, 201206
              </span>
            </p>

            <p>🌍 India & International Tours</p>

            <a
              href="https://wa.me/918218561662"
              target="_blank"
              rel="noreferrer"
            >
              Plan Your Trip ↗
            </a>

          </div>

        </div>

        {/* OFFICE MAP */}

        <div className="footer-bottom">

          <div className="footer-map">

            <div className="footer-map-info">

              <h3>📍 Visit Our Office</h3>

              <p>
                We would love to welcome you!
                Visit our office and let us help you
                plan your next unforgettable journey.
              </p>

              <p className="office-location-text">
                📍 DB Holidays and Packages
              </p>

            </div>

            <div className="footer-map-frame">

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d218.6184083919595!2d77.50469317463596!3d28.75256566530004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1798149076927!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="DB Holidays Office Location"
              ></iframe>

            </div>

          </div>

          <p>
            © {new Date().getFullYear()} DB Holidays and Packages.
            All Rights Reserved.
          </p>

          <p>Made with ❤️ for Travel Lovers</p>

        </div>

      </footer>

      {/* AUTOMATIC ENQUIRY POPUP */}

      {showEnquiry && (

        <div
          className="enquiry-overlay"
          onClick={() => setShowEnquiry(false)}
        >

          <div
            className="enquiry-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="enquiry-close"
              onClick={() => setShowEnquiry(false)}
              aria-label="Close enquiry popup"
            >
              ×
            </button>

            <div className="enquiry-header">

              <div className="enquiry-brand-icon">✈</div>

              <span>DB HOLIDAYS AND PACKAGES</span>

              <h2>Plan Your Dream Holiday!</h2>

              <p>
                Your next adventure is just one enquiry away.
                Share your details and let's plan something amazing.
              </p>

            </div>

            <form className="popup-form" onSubmit={handleBooking}>

              <div className="popup-form-grid">

                <div className="form-group">

                  <label>Full Name *</label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    minLength="2"
                    maxLength="80"
                    autoComplete="name"
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Mobile Number *</label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    maxLength="10"
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Destination *</label>

                  <select
                    name="destination"
                    value={form.destination}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select destination</option>
                    <option value="Manali">Manali</option>
                    <option value="Goa">Goa</option>
                    <option value="Kashmir">Kashmir</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Dubai">Dubai</option>
                    <option value="Thailand">Thailand</option>
                    <option value="Bali">Bali</option>
                    <option value="Ayodhya">Ayodhya</option>
                    <option value="Varanasi">Varanasi Kashi</option>
                    <option value="Vaishno Devi">Vaishno Devi</option>
                    <option value="Kedarnath">Kedarnath</option>
                    <option value="Other">Other destination</option>
                  </select>

                </div>

                <div className="form-group">

                  <label>Travel Date *</label>

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={today}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Travellers</label>

                  <select
                    name="travellers"
                    value={form.travellers}
                    onChange={handleChange}
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons</option>
                    <option value="5">5 Persons</option>
                    <option value="6+">6+ Persons</option>
                  </select>

                </div>

                <div className="form-group">

                  <label>Trip Type</label>

                  <select
                    name="tripType"
                    value={form.tripType}
                    onChange={handleChange}
                  >
                    <option value="Group Trip">Group Trip</option>
                    <option value="Couple Trip">Couple Trip</option>
                    <option value="Family Trip">Family Trip</option>
                    <option value="Solo Trip">Solo Trip</option>
                    <option value="Senior Citizen Trip">
                      Senior Citizen Trip
                    </option>
                  </select>

                </div>

              </div>

              <div className="form-group popup-message">

                <label>Additional Requirements (Optional)</label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any special requirements?"
                  rows="2"
                  maxLength="500"
                />

              </div>

              <label className="consent popup-consent">

                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  required
                />

                I agree that DB Holidays and Packages may use my details
                to respond to my travel enquiry. I have read the

                <a href="/privacy-policy" target="_blank">
                  Privacy Policy
                </a>.

              </label>

              <button
                type="submit"
                className="popup-submit"
                disabled={isSubmitting}
              >
                <span>☘</span>

                {isSubmitting
                  ? 'Submitting...'
                  : 'Send Enquiry on WhatsApp'}

              </button>

              <p className="popup-note">
                No payment required to send an enquiry.
              </p>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default App
