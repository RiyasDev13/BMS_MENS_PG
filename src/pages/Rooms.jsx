import { Heading, RoomGrid } from '../components/Sections.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import { PG, waLink, rooms } from '../data.js'

export default function Rooms() {
  return (
    <div className="container page-shell">
      <section className="page-intro page-intro-split">
        <div><p className="eyebrow">ROOMS & AVAILABILITY</p><Heading title={<>Find a room<br />that fits.</>} sub="Compare our shared room options and get in touch for current availability." /></div>
        <Link to="/contact" className="btn btn-dark">Ask about availability <ArrowRight size={17} /></Link>
      </section>

      <section className="monthly-rates" aria-labelledby="monthly-rates-title">
        <p className="eyebrow">MONTHLY ROOM RATES</p>
        <h2 id="monthly-rates-title">Choose your sharing option</h2>
        <p className="monthly-rates-subtitle">Advance payment is required. Contact us to confirm availability and booking details.</p>
        <div className="monthly-rate-options">
          {rooms.map((room) => (
            <a
              key={room.id}
              className="monthly-rate-card"
              href={waLink(room.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Book ${room.title} through WhatsApp`}
            >
              <span className="monthly-rate-name">{room.id}-SHARING</span>
              <strong>{room.price.replace('/month', '')}</strong>
              <span className="monthly-rate-period">per month</span>
              <span className="monthly-rate-action">Book now <ArrowRight size={14} /></span>
            </a>
          ))}
        </div>
        <div className="room-payment-details">
          <div><span>Advance</span><strong>Required</strong></div>
          <div><span>Electricity (EB)</span><strong>Billed separately</strong></div>
          <div><span>Booking</span><strong>{PG.phone}</strong></div>
        </div>
      </section>

      <div className="availability-note"><Info size={18} /><p>All rooms are 2-sharing or 3-sharing. Advance payment is required; contact {PG.phone} for details.</p></div>
      <RoomGrid />
    </div>
  )
}
