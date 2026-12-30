import { useState } from 'react'
import './Packages.css'

const allPackages = [
  // DOMESTIC HOLIDAYS
  { name: 'Manali Escape', place: 'Himachal Pradesh', category: 'Domestic', types: ['Couple', 'Family', 'Group', 'Strangers'], duration: '4 Days / 3 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900' },
  { name: 'Goa Beach Holiday', place: 'Goa', category: 'Domestic', types: ['Couple', 'Family', 'Group'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900' },
  { name: 'Kashmir Paradise', place: 'Srinagar', category: 'Domestic', types: ['Couple', 'Family', 'Group', 'Strangers'], duration: '6 Days / 5 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=900' },
  { name: 'Kerala Backwaters', place: 'Alleppey, Kerala', category: 'Domestic', types: ['Couple', 'Family'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900' },
  { name: 'Rishikesh Adventure', place: 'Uttarakhand', category: 'Domestic', types: ['Group', 'Strangers'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900' },
  { name: 'Jaipur Royal Tour', place: 'Rajasthan', category: 'Domestic', types: ['Family', 'Couple'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900' },
  { name: 'Leh Ladakh Expedition', place: 'Ladakh', category: 'Domestic', types: ['Group', 'Strangers'], duration: '7 Days / 6 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900' },
  { name: 'Shimla Holiday', place: 'Himachal Pradesh', category: 'Domestic', types: ['Family', 'Couple', 'Group'], duration: '4 Days / 3 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900' },
  { name: 'Andaman Island Escape', place: 'Andaman', category: 'Domestic', types: ['Couple', 'Family'], duration: '6 Days / 5 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900' },
  { name: 'Udaipur Royal Retreat', place: 'Rajasthan', category: 'Domestic', types: ['Couple', 'Family'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900' },

  // FAMILY AND RELIGIOUS TOURS
  { name: 'Ayodhya Ram Mandir Tour', place: 'Ayodhya, Uttar Pradesh', category: 'Domestic', types: ['Family', 'Group', 'Strangers'], duration: '2 Days / 1 Night', price: 'On Request', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ram_Mandir_Ayodhya.png' },
  { name: 'Varanasi Kashi Tour', place: 'Varanasi, Uttar Pradesh', category: 'Domestic', types: ['Family', 'Couple', 'Group'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kashi%20Vishwanath%20Temple%20in%20Varanasi.jpg' },
  { name: 'Vaishno Devi Darshan', place: 'Katra, Jammu', category: 'Domestic', types: ['Family', 'Group', 'Strangers'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vaishno_Devi_Bhawan.jpg' },
  { name: 'Kedarnath Yatra', place: 'Uttarakhand', category: 'Domestic', types: ['Family', 'Group', 'Strangers'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://www.tourmyholiday.com/pdf/1696918694krdar.jpg' },
  { name: 'Tirupati Balaji Darshan', place: 'Tirupati, Andhra Pradesh', category: 'Domestic', types: ['Family', 'Group'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Tirumala_Venkateswara_temple_entrance_09062015.JPG' },
  { name: 'Jagannath Puri Tour', place: 'Puri, Odisha', category: 'Domestic', types: ['Family', 'Group'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jagannath_Temple_Puri.jpg' },
  { name: 'Somnath Jyotirlinga Tour', place: 'Gujarat', category: 'Domestic', types: ['Family', 'Couple'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Shree_Somnath_Jyotirlinga_Temple_during_Dwaraka_DWARASPDB_2015_%2836%29.jpg/1280px-Shree_Somnath_Jyotirlinga_Temple_during_Dwaraka_DWARASPDB_2015_%2836%29.jpg' },
  { name: 'Dwarka Darshan Tour', place: 'Dwarka, Gujarat', category: 'Domestic', types: ['Family', 'Group'], duration: '3 Days / 2 Nights', price: 'On Request', image: 'https://media.abtakmedia.com/wp-content/uploads/2025/04/profile-dwarkadheesh-temple.jpg.webp' },
  { name: 'Rameshwaram Temple Tour', place: 'Tamil Nadu', category: 'Domestic', types: ['Family', 'Group'], duration: '4 Days / 3 Nights', price: 'On Request', image: 'https://www.ramsethutours.in/img/placevisit/large/rameshram-temple.jpg' },
  { name: 'Golden Temple Amritsar', place: 'Amritsar, Punjab', category: 'Domestic', types: ['Family', 'Couple', 'Group'], duration: '2 Days / 1 Night', price: 'On Request', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Harmandir_Sahib%2C_Golden_Temple.jpg' },

  // INTERNATIONAL HOLIDAYS
  { name: 'Dubai Experience', place: 'Dubai, UAE', category: 'International', types: ['Couple', 'Family', 'Group'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900' },
  { name: 'Thailand Getaway', place: 'Phuket, Thailand', category: 'International', types: ['Couple', 'Group', 'Strangers'], duration: '6 Days / 5 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=900' },
  { name: 'Bali Romantic Escape', place: 'Bali, Indonesia', category: 'International', types: ['Couple', 'Family'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900' },
  { name: 'Singapore Discovery', place: 'Singapore', category: 'International', types: ['Family', 'Couple', 'Group'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900' },
  { name: 'Maldives Luxury Holiday', place: 'Maldives', category: 'International', types: ['Couple', 'Family'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900' },
  { name: 'Switzerland Alpine Tour', place: 'Switzerland', category: 'International', types: ['Couple', 'Family', 'Group'], duration: '7 Days / 6 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900' },
  { name: 'Vietnam Explorer', place: 'Vietnam', category: 'International', types: ['Group', 'Strangers'], duration: '6 Days / 5 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=900' },
  { name: 'Malaysia Holiday', place: 'Kuala Lumpur, Malaysia', category: 'International', types: ['Family', 'Group'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=900' },
  { name: 'Nepal Himalayan Tour', place: 'Pokhara, Nepal', category: 'International', types: ['Group', 'Strangers', 'Family'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900' },
  { name: 'Azerbaijan Discovery', place: 'Baku, Azerbaijan', category: 'International', types: ['Couple', 'Group', 'Strangers'], duration: '5 Days / 4 Nights', price: 'On Request', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900' }
]


function Packages({ selectedFilter, onFilterSelect }) {
  const [selectedPackage, setSelectedPackage] = useState(null)

  const filters = [
  'All',
  'Domestic',
  'International',
  'Couple',
  'Family',
  'Group',
  'Strangers'
]

  const visiblePackages = allPackages.filter((item) => {
  if (selectedFilter === 'All') return true

  return (
    item.category === selectedFilter ||
    item.types.includes(selectedFilter)
  )
})

  const enquirePackage = (item) => {
    const whatsappNumber = '918218561662'

    if (!whatsappNumber) {
      alert('Business WhatsApp number abhi configure nahi hua hai. Ise baad mein add karenge.')
      return
    }

    const message = `Hello DB Holidays and Packages!

I am interested in:
Package: ${item.name}
Destination: ${item.place}
Duration: ${item.duration}
Starting Price: ${item.price}

Please share complete details and availability.`

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="all-packages" id="packages">

      <div className="packages-banner">
        <div>
          <span className="package-eyebrow">DISCOVER YOUR NEXT JOURNEY</span>
          <h1>Explore Our Tour Packages</h1>
          <p>Find your perfect holiday. We make every journey memorable.</p>
        </div>
      </div>

      <div className="packages-container">

        <div className="packages-title">
          <span className="package-eyebrow dark">EXPLORE & EXPERIENCE</span>
          <h2>Find Your Perfect Holiday</h2>
          <p>Choose from our handpicked travel experiences.</p>
        </div>

        <div className="package-filters">
           {filters.map((item) => (
           <button
           key={item}
           className={selectedFilter === item ? 'filter-btn active' : 'filter-btn'}
           onClick={() => onFilterSelect(item)}
           >
          {item}
          </button>
         ))}
        </div>

        <div className="all-package-grid">
          {visiblePackages.map((item) => (
            <article
               className="all-package-card"
               key={item.name}
               onClick={() => setSelectedPackage(item)}
               style={{ cursor: 'pointer' }}
            >

              <div className="all-package-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="all-package-tag">{item.category}</span>
              </div>

              <div className="all-package-info">
                <span className="all-package-place">⌖ {item.place}</span>
                <h3>{item.name}</h3>

                <div className="package-meta">
                  <span>◷ {item.duration}</span>
                  <span>♧ {item.types.join(' / ')} Trips</span>
                </div>

                <div className="all-package-price">
                  <span>Starting from</span>
                  <strong>{item.price}<small> / person</small></strong>
                </div>

                <button
                  className="all-package-enquire"
                  onClick={(e) => {
                  e.stopPropagation()
                  enquirePackage(item)
                }}
                >
                  Enquire on WhatsApp ↗
                </button>
              </div>

            </article>
          ))}
        </div>

        <p className="all-package-disclaimer">
          Prices are indicative examples only. Final price, inclusions and
          availability will be confirmed by our team before booking.
        </p>

      </div>

      {selectedPackage && (
        <div
          className="package-modal-overlay"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="package-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="package-modal-close"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close package details"
            >
              ×
            </button>

            <div className="package-modal-image">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.name}
              />
              <span>{selectedPackage.category} Tour</span>
            </div>

            <div className="package-modal-content">

              <span className="package-eyebrow dark">
                DB HOLIDAYS AND PACKAGES
              </span>

              <h2>{selectedPackage.name}</h2>

              <p className="package-modal-location">
                📍 {selectedPackage.place}
              </p>

              <div className="package-modal-stats">
                <div>
                  <span>Duration</span>
                  <strong>{selectedPackage.duration}</strong>
                </div>

                <div>
                  <span>Package Price</span>
                  <strong>{selectedPackage.price}</strong>
                </div>

                <div>
                  <span>Trip Types</span>
                  <strong>{selectedPackage.types.join(', ')}</strong>
                </div>
              </div>

              <div className="package-modal-section">
                <h3>About This Tour</h3>
                <p>
                  Explore {selectedPackage.place} with DB Holidays
                  and Packages. We offer customised travel plans
                  according to your budget, travel dates and
                  requirements.
                </p>
              </div>

              <div className="package-modal-section">
                <h3>Tour Itinerary</h3>

                <div className="itinerary-item">
                  <strong>Day 1 – Arrival</strong>
                  <p>
                    Arrival, local assistance and hotel check-in
                    as per the selected package.
                  </p>
                </div>

                <div className="itinerary-item">
                  <strong>Day 2 – Sightseeing</strong>
                  <p>
                    Explore the major attractions and destinations
                    included in your customised tour.
                  </p>
                </div>

                <div className="itinerary-item">
                  <strong>Remaining Days – Tour & Departure</strong>
                  <p>
                    Continue sightseeing and complete your return
                    journey according to the final itinerary.
                  </p>
                </div>

                <p className="package-modal-note">
                  *Exact day-wise itinerary will be shared and
                  confirmed by our team before booking.
                </p>
              </div>

              <div className="package-modal-columns">
                <div className="package-modal-section">
                  <h3>Package Inclusions</h3>
                  <ul>
                    <li>Hotel options as per selected plan</li>
                    <li>Transportation options as agreed</li>
                    <li>Sightseeing as per final itinerary</li>
                    <li>Travel assistance</li>
                  </ul>
                </div>

                <div className="package-modal-section">
                  <h3>Package Exclusions</h3>
                  <ul>
                    <li>Personal expenses</li>
                    <li>Additional meals not included in plan</li>
                    <li>Entry tickets unless specified</li>
                    <li>Anything not mentioned in inclusions</li>
                  </ul>
                </div>
              </div>

              <div className="package-modal-booking">
                <div>
                  <span>Package Starting Price</span>
                  <strong>{selectedPackage.price}</strong>
                </div>

                <button
                  className="all-package-enquire"
                  onClick={() => enquirePackage(selectedPackage)}
                >
                  Enquire on WhatsApp ↗
                </button>
              </div>

              <p className="package-modal-note">
                Final price, hotel, transport, inclusions and
                availability will be confirmed before booking.
              </p>

            </div>
          </div>
        </div>
      )}

    </section>
  )
}

export default Packages
