import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, MessageCircle, UsersRound } from 'lucide-react'
import { PG, waLink } from '../data.js'

export default function RoomCard({ room, featured = false }) {
  const [show, setShow] = useState(false)
  return (
    <article className={`room-card ${featured ? 'room-card-featured' : ''}`}>
      <img className="room-card-photo" src={room.img} alt={`${room.title} at BMS Mens PG`} loading="lazy" />
      <div className="room-card-top">
        <div className="room-number">0{room.id}</div>
        <span className="availability"><i /> {featured ? 'Featured · ' : ''}{room.status}</span>
      </div>
      <div className="room-card-content">
        <p className="eyebrow">SHARED ROOM</p>
        <h3>{room.title}</h3>
        <p className="room-rate">{room.price}</p>
        <div className="room-meta"><UsersRound size={17} /> {room.beds.join(' · ')}</div>
        <ul className="room-features">{room.facilities.map((facility) => <li key={facility}>{facility}</li>)}</ul>
        {show && <p className="room-details">{room.details}</p>}
        <div className="room-actions">
          <button type="button" className="text-link detail-link" aria-expanded={show} onClick={() => setShow(!show)}>
            {show ? 'Less details' : 'Room details'} {show ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
          </button>
          <a className="btn btn-dark" target="_blank" rel="noreferrer" href={waLink(room.whatsappMessage)}>
            <MessageCircle size={16} /> Book now
          </a>
        </div>
      </div>
    </article>
  )
}
