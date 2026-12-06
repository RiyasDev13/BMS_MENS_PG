import { Heading, FacilityGrid } from '../components/Sections.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PhotoGallery from '../components/PhotoGallery.jsx'

const facilityPhotos = [
  { src: '/images/ac-dining-food-area.jpeg', alt: 'Air-conditioned dining area for residents to eat at BMS Mens PG', caption: 'Air-conditioned dining area' },
  { src: '/images/washing-machines.jpeg', alt: 'Washing machines at BMS Mens PG', caption: 'Laundry' },
  { src: '/images/cctv-monitoring.jpeg', alt: 'CCTV monitoring setup at BMS Mens PG', caption: 'CCTV monitoring' },
  { src: '/images/bathroom-img.jpeg', alt: 'Bathroom at BMS Mens PG', caption: 'Bathroom' },
  { src: '/images/auro-purifier.jpeg', alt: 'Water purifier at BMS Mens PG', caption: 'Water purifier' },
  { src: '/images/parking-area.jpeg', alt: 'Parking area at BMS Mens PG', caption: 'Parking' },
]

export default function Facilities() {
  return (
    <div className="container page-shell">
      <section className="page-intro page-intro-split">
        <div><p className="eyebrow">FACILITIES</p><Heading title={<>The essentials<br />for every day.</>} sub="Simple comforts and useful amenities for a smoother routine in Siruseri." /></div>
        <Link to="/contact" className="btn btn-outline">Ask us a question <ArrowRight size={17} /></Link>
      </section>
      <PhotoGallery
        eyebrow="SHARED SPACES"
        title="A look at the essentials."
        description="Photos of facilities and common areas at the property."
        photos={facilityPhotos}
      />
      <FacilityGrid />
      <div className="facility-note"><p>Want to confirm a specific facility or service? We’ll be happy to help.</p><Link className="text-link" to="/contact">Get in touch <ArrowRight size={16} /></Link></div>
    </div>
  )
}
