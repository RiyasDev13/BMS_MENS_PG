import { useState } from 'react'
import { Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react'
import { Heading } from '../components/Sections.jsx'
import { PG, waLink } from '../data.js'

export function ContactInfo({ compact = false }) {
  return (
    <div className={`contact-info ${compact ? 'contact-info-compact' : ''}`}>
      <div className="contact-details">
        <p><MapPin size={19} /><span>{PG.address}</span></p>
        <p><Phone size={19} /><span>{PG.phone}</span></p>
        <a className="btn btn-dark" target="_blank" rel="noreferrer" href={waLink(`Hi ${PG.name}, I would like to know more about rooms and availability.`)}>
          <MessageCircle size={17} /> WhatsApp enquiry <ArrowRight size={16} />
        </a>
      </div>
      <iframe title="Map showing BMS Mens PG in Egattur, Siruseri, Chennai" className="map" loading="lazy"
        src={`https://www.google.com/maps?q=${encodeURIComponent(PG.mapQuery)}&output=embed`} />
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setErrors({ ...errors, [event.target.name]: '' })
    setSent(false)
  }

  const submit = (event) => {
    event.preventDefault()
    const err = {}
    if (form.name.trim().length < 2) err.name = 'Please enter your name.'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s|-/g, ''))) err.phone = 'Enter a valid 10-digit mobile number.'
    if (form.message.trim().length < 5) err.message = 'Please enter a short message.'
    setErrors(err)
    if (Object.keys(err).length === 0) {
      const text = `Hi ${PG.name}, my name is ${form.name}. My phone number is ${form.phone}. ${form.message}`
      setSent(true)
      window.open(waLink(text), '_blank', 'noopener,noreferrer')
    }
  }

  const field = (name, label, Tag = 'input') => {
    const id = `contact-${name}`
    return (
      <label htmlFor={id}>{label}
        <Tag id={id} name={name} value={form[name]} onChange={change} rows={4} aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${id}-error` : undefined} className={errors[name] ? 'bad' : ''} />
        {errors[name] && <small id={`${id}-error`} className="error">{errors[name]}</small>}
      </label>
    )
  }

  return (
    <div className="container page-shell">
      <section className="page-intro"><p className="eyebrow">GET IN TOUCH</p><Heading title={<>Let’s find your<br />place in Siruseri.</>} sub="Ask about available beds, room rates or arrange a visit. We’ll help you with the details." /></section>
      <ContactInfo />
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-heading"><p className="eyebrow">SEND AN ENQUIRY</p><h2>Tell us what you’re looking for.</h2><p>Share a few details and we’ll be in touch.</p></div>
        {field('name', 'Your name')}
        {field('phone', 'Mobile number')}
        {field('message', 'Your message', 'textarea')}
        <button className="btn btn-dark" type="submit">Send enquiry <ArrowRight size={17} /></button>
        {sent && <p className="success" role="status">WhatsApp has opened with your enquiry details.</p>}
      </form>
    </div>
  )
}
