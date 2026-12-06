import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { PG } from '../data.js'

const links = [['/', 'Home'], ['/rooms', 'Rooms'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container nav">
        <Link to="/" className="logo" onClick={close} aria-label={`${PG.name} home`}>
          <img className="logo-image" src="/images/bms-mens-pg-logo.png" alt="" />
          <span>{PG.name}<small>Siruseri · Chennai</small></span>
        </Link>
        <button className="menu-btn" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={close} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
          ))}
          <Link to="/contact" className="nav-cta-mobile btn btn-dark" onClick={close}>Book a room <ArrowUpRight size={16} /></Link>
        </nav>
        <Link to="/contact" className="btn btn-dark nav-cta">Book a room <ArrowUpRight size={16} /></Link>
      </div>
    </header>
  )
}
