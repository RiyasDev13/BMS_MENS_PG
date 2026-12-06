export default function FacilityCard({ icon: Icon, title, text, index = 0 }) {
  return (
    <article className={`facility-card facility-card-${index % 4}`}>
      <span className="facility-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </article>
  )
}
