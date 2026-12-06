import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, MessageCircle, Utensils } from 'lucide-react'
import { waLink } from '../data.js'

export default function Hero() {
  return (
    <section className="container hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><MapPin size={15} /> BOYS' HOSTEL · SIRUSERI, CHENNAI</p>
        <h1>A comfortable stay,<br />close to <span>Siruseri.</span></h1>
        <p className="hero-description">Furnished 2-sharing and 3-sharing rooms for students and working professionals, with practical facilities for everyday living.</p>
        <div className="hero-highlights" aria-label="Stay highlights">
          <div className="hero-highlight">
            <span className="hero-highlight-icon"><Utensils size={18} strokeWidth={1.8} /></span>
            <span><strong>Air-conditioned</strong><small>Dining area</small></span>
          </div>
          <div className="hero-prices" aria-label="Monthly room prices">
            <div><strong>₹11,000</strong><small>3-sharing / month</small></div>
            <div><strong>₹14,000</strong><small>2-sharing / month</small></div>
          </div>
        </div>
        <div className="btn-row">
          <Link to="/rooms" className="btn btn-dark">Explore rooms <ArrowRight size={17} /></Link>
          <a className="text-link" target="_blank" rel="noreferrer" href={waLink('Hi BMS Mens PG, I would like to know more about room availability and advance payment details.')}>WhatsApp enquiry <MessageCircle size={16} /> <ArrowRight size={16} /></a>
        </div>
      </div>
      <div className="hero-visual">
        <img src="/images/building.png" alt="Front exterior of BMS Mens PG in Siruseri, Chennai" fetchPriority="high" />
        <div className="photo-caption"><span className="live-dot" /> BMS Mens PG <span className="caption-divider">·</span> Siruseri, Chennai</div>
      </div>
    </section>
  )
}
