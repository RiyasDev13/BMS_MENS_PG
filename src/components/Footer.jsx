import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { PG, waLink } from '../data.js'

const links = [['/rooms', 'Rooms'], ['/gallery', 'Gallery'], ['/facilities', 'Facilities'], ['/contact', 'Contact']]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="logo logo-footer"><img className="logo-image" src="/images/bms-mens-pg-logo.png" alt="" /><span>{PG.name}<small>Siruseri · Chennai</small></span></Link>
            <p>A comfortable place to stay in Egattur, Siruseri.</p>
            <p className="footer-location"><MapPin size={16} /> {PG.address}</p>
          </div>
          <div className="footer-nav"><h3>Explore</h3>{links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
          <div className="footer-contact"><h3>Have a question?</h3><p>{PG.phone}</p><p>Ask about rooms, advance payment, availability or plan a visit.</p><a href={waLink('Hi BMS Mens PG, I would like to know more about rooms and availability.')} target="_blank" rel="noreferrer" className="footer-link">WhatsApp us <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {PG.name}</span><span>Paying guest accommodation · Chennai</span></div>
      </div>
    </footer>
  )
}
