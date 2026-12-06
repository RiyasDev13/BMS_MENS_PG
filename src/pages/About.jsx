import { ArrowRight, ShieldCheck, MapPin, BedDouble, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Heading } from '../components/Sections.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { PG } from '../data.js'

const propertyPhotos = [
  { src: '/images/building.png', alt: 'Exterior view of BMS Mens PG in Siruseri', caption: 'The property' },
  { src: '/images/bms-poster-outside.jpeg', alt: 'BMS Mens PG sign outside the property', caption: 'Outside the property' },
  { src: '/images/balcony-karthina.jpeg', alt: 'Balcony at BMS Mens PG', caption: 'Balcony' },
  { src: '/images/parking-area.jpeg', alt: 'Parking area at BMS Mens PG', caption: 'Parking area' },
  { src: '/images/room-outside-view-2.jpeg', alt: 'Another exterior view of BMS Mens PG', caption: 'A closer look' },
]

const principles = [
  [BedDouble, 'Room to settle in', 'Shared room options with the essentials for day-to-day comfort.'],
  [ShieldCheck, 'A considered stay', 'CCTV in common areas and a focus on a comfortable resident environment.'],
  [MapPin, 'Siruseri, close by', 'A practical Egattur location for those living, studying or working nearby.'],
  [HeartHandshake, 'Straightforward help', 'Talk directly with us about availability, rates and arranging a visit.'],
]

export default function About() {
  return (
    <div className="container page-shell">
      <section className="page-intro">
        <p className="eyebrow">ABOUT {PG.name}</p>
        <Heading title={<>A comfortable place<br />to call your own.</>} sub="BMS Mens PG offers shared accommodation in Siruseri, Egattur for students and working professionals looking for a convenient place to stay." />
      </section>
      <section className="about-feature">
        <img src="/images/building.png" alt="BMS Mens PG exterior in Siruseri" />
        <div><p className="eyebrow">A PLACE TO COME BACK TO</p><h2>Easy to arrive.<br />Easy to settle in.</h2><p>Choose from 2-sharing and 3-sharing rooms, then ask us about the details that matter to you—from current bed availability to meal arrangements.</p><Link className="text-link" to="/rooms">Explore room options <ArrowRight size={16} /></Link></div>
      </section>
      <PhotoGallery
        eyebrow="A CLOSER LOOK"
        title="Around the property."
        description="A few views of BMS Mens PG and its shared spaces."
        photos={propertyPhotos}
      />
      <section className="about-principles">
        <Heading label="WHAT YOU CAN EXPECT" title="The essentials, thoughtfully considered." />
        <div className="principle-list">{principles.map(([Icon, title, text], index) => <article key={title}><span className="principle-icon"><Icon size={20} /></span><span className="principle-index">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>
    </div>
  )
}
