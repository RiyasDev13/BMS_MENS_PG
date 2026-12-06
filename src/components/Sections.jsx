import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import FacilityCard from './FacilityCard.jsx'
import RoomCard from './RoomCard.jsx'
import { facilities, rooms, stayHighlights } from '../data.js'

export function Heading({ title, sub, label, align = 'left' }) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}</h2>
      {sub && <p className="section-intro">{sub}</p>}
    </div>
  )
}

export function FacilityGrid({ limit }) {
  return (
    <div className="facility-list">
      {facilities.slice(0, limit || facilities.length).map((facility, index) => (
        <FacilityCard key={facility.title} {...facility} index={index} />
      ))}
    </div>
  )
}

export function RoomGrid() {
  return <div className="room-list">{rooms.map((room, index) => <RoomCard key={room.id} room={room} featured={index === 0} />)}</div>
}

export function StayHighlights() {
  return (
    <div className="highlight-list">
      {stayHighlights.map((item, index) => (
        <article className="highlight-item" key={item.title}>
          <span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div>
        </article>
      ))}
    </div>
  )
}

export function SectionLink({ to, children }) {
  return <Link to={to} className="text-link section-link">{children}<ArrowRight size={17} /></Link>
}
