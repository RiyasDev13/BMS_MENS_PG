import { Play } from 'lucide-react'
import { Heading } from '../components/Sections.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'

const propertyPhotos = [
  { src: '/images/building.png', alt: 'BMS Mens PG building exterior', caption: 'The property' },
  { src: '/images/bms-night-view.jpeg', alt: 'BMS Mens PG exterior at night', caption: 'Evening view' },
  { src: '/images/bms-poster-outside.jpeg', alt: 'BMS Mens PG sign outside the building', caption: 'Outside the property' },
  { src: '/images/room-outside-view.jpeg', alt: 'Exterior view of BMS Mens PG', caption: 'Exterior' },
  { src: '/images/room-outside-view-2.jpeg', alt: 'Another view of the BMS Mens PG building', caption: 'Building view' },
  { src: '/images/balcony-karthina.jpeg', alt: 'Balcony at BMS Mens PG', caption: 'Balcony' },
  { src: '/images/lift-karthina.jpeg', alt: 'Lift at BMS Mens PG', caption: 'Lift' },
  { src: '/images/parking-area.jpeg', alt: 'Parking area at BMS Mens PG', caption: 'Parking area' },
  { src: '/images/generator.jpeg', alt: 'Generator at BMS Mens PG', caption: 'Generator' },
]

const roomPhotos = [
  { src: '/images/2-sharing-room.jpeg', alt: 'Two-sharing room at BMS Mens PG', caption: '2-sharing room' },
  { src: '/images/3-sharing-room.jpeg', alt: 'Three-sharing room at BMS Mens PG', caption: '3-sharing room' },
  { src: '/images/ac-and-fan.jpeg', alt: 'Air conditioning and fan in a room', caption: 'Room comfort' },
  { src: '/images/cup-board.jpeg', alt: 'Cupboard storage in a room', caption: 'Storage' },
  { src: '/images/bathroom-img.jpeg', alt: 'Bathroom at BMS Mens PG', caption: 'Bathroom' },
]

const facilityPhotos = [
  { src: '/images/ac-dining-food-area.jpeg', alt: 'Air-conditioned dining area for residents to eat at BMS Mens PG', caption: 'Air-conditioned dining area' },
  { src: '/images/auro-purifier.jpeg', alt: 'Water purifier at BMS Mens PG', caption: 'Water purifier' },
  { src: '/images/cctv-monitoring.jpeg', alt: 'CCTV monitoring setup at BMS Mens PG', caption: 'CCTV monitoring' },
  { src: '/images/dress-drying-area.jpeg', alt: 'Clothes drying area at BMS Mens PG', caption: 'Drying area' },
  { src: '/images/washing-machines.jpeg', alt: 'Washing machines at BMS Mens PG', caption: 'Laundry' },
]

const roomVideos = [
  { title: '2-sharing room walkthrough', src: '/videos/2-sharing-room-video.mp4', poster: '/images/2-sharing-room.jpeg' },
  { title: '3-sharing room walkthrough', src: '/videos/3-sharing-room-video.mp4', poster: '/images/3-sharing-room.jpeg' },
]

export default function Gallery() {
  return (
    <div className="container page-shell">
      <section className="page-intro">
        <p className="eyebrow">PHOTOS & VIDEOS</p>
        <Heading
          title={<>A closer look<br />at BMS Mens PG.</>}
          sub="Explore the property, rooms and everyday facilities through our photos and room walkthroughs."
        />
      </section>

      <PhotoGallery
        eyebrow="THE PROPERTY"
        title="Around the building."
        description="A look at the building and shared spaces around the property."
        photos={propertyPhotos}
      />
      <PhotoGallery
        eyebrow="ROOMS"
        title="Places to settle in."
        description="See the available room styles and some of their everyday details."
        photos={roomPhotos}
      />
      <PhotoGallery
        eyebrow="FACILITIES"
        title="Made for daily living."
        description="A closer look at amenities and common-use spaces."
        photos={facilityPhotos}
      />

      <section className="room-video-section" aria-labelledby="gallery-video-heading">
        <div className="room-video-heading">
          <div>
            <p className="eyebrow">ROOM WALKTHROUGHS</p>
            <h2 id="gallery-video-heading">See the rooms for yourself.</h2>
            <p>Play a video to take a closer look at each sharing option.</p>
          </div>
          <span className="video-note"><Play size={15} /> Select play to watch</span>
        </div>
        <div className="room-video-grid">
          {roomVideos.map((video) => (
            <article className="room-video-card" key={video.title}>
              <video
                controls
                playsInline
                preload="none"
                muted
                poster={video.poster}
                aria-label={video.title}
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <h3>{video.title}</h3>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
