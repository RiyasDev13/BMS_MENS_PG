import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Building2, MapPin, ShieldCheck, Wifi, BedDouble, Clock3 } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import { FacilityGrid, Heading, RoomGrid, SectionLink } from '../components/Sections.jsx'
import { nearbyWorkplaces, PG, waLink } from '../data.js'

const essentials = [
  [BedDouble, '2-sharing · Rs. 14,000', 'Featured room option'],
  [Wifi, 'Wi-Fi', 'For work and downtime'],
  [ShieldCheck, 'CCTV', 'Shared spaces monitored'],
  [Clock3, 'Ask us', 'Get the latest bed updates'],
]

export default function Home() {
  return (
    <>
      <Hero />
      <section className="container essentials" aria-label="At a glance">
        {essentials.map(([Icon, value, label]) => (
          <div className="essential" key={label}><Icon size={20} strokeWidth={1.8} /><div><strong>{value}</strong><span>{label}</span></div></div>
        ))}
      </section>

      <section className="section section-rooms" id="rooms">
        <div className="container">
          <div className="section-heading-row">
            <Heading label="ROOMS & AVAILABILITY" title={<>Make space for<br />what’s next.</>} sub="Choose a sharing option that fits your routine. Ask us for the latest availability and rates." />
            <SectionLink to="/rooms">View all rooms</SectionLink>
          </div>
          <RoomGrid />
        </div>
      </section>

      <section className="section section-facilities">
        <div className="container">
          <div className="section-heading-row">
            <Heading label="THE EVERYDAY ESSENTIALS" title="Comfort, without the fuss." sub="The practical things that make settling in feel simple." />
            <SectionLink to="/facilities">Explore facilities</SectionLink>
          </div>
          <FacilityGrid limit={4} />
        </div>
      </section>

      <section className="section section-neighbourhood">
        <div className="container neighbourhood-layout">
          <div className="neighbourhood-photo">
            <img src="/images/room-outside-view.jpeg" alt="Exterior view of BMS Mens PG in Egattur" loading="lazy" />
            <span className="photo-tag"><MapPin size={14} /> EGATTUR, SIRUSERI</span>
          </div>
          <div className="neighbourhood-copy">
            <p className="eyebrow">YOUR NEXT NEIGHBOURHOOD</p>
            <h2>Close to where<br />your days happen.</h2>
            <p>Based in Egattur, Siruseri, with major technology employers in the surrounding area.</p>
            <ul className="workplace-list" aria-label="Nearby technology employers">
              {nearbyWorkplaces.map((workplace) => (
                <li key={workplace}><Building2 size={17} aria-hidden="true" /><span>{workplace}</span></li>
              ))}
            </ul>
            <p className="workplace-note">Ask us about commute options and routes to your workplace.</p>
            <a href={PG.mapLink} className="btn btn-outline" target="_blank" rel="noreferrer">
              Open PG location <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="container section contact-section">
        <div className="contact-banner">
          <div><p className="eyebrow">BMS Mens PG · Siruseri</p><h2>Ready to find<br />your room?</h2><p>Ask us what’s available and plan a visit.</p></div>
          <a href={waLink('Hi BMS Mens PG, I would like to know more about room availability and advance payment details.')} className="btn btn-white" target="_blank" rel="noreferrer">WhatsApp us <ArrowRight size={17} /></a>
        </div>
      </section>
    </>
  )
}
