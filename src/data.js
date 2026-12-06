import { Wifi, Utensils, Droplets, Camera, Sparkles, Shirt, Car, BedDouble, Zap, ShieldCheck, WashingMachine, Building2, HandPlatter, Waves } from 'lucide-react'

export const PG = {
  name: 'BMS Mens PG',
  whatsapp: '917530005566',
  phone: '075300 05566',
  email: '',
  address: '14A, Mamoothiamman Kovil Second Street, City Park, Siruseri, Egattur, Chennai, Tamil Nadu 603103.',
  mapQuery: 'BMS Mens PG, Egattur, Siruseri, Chennai',
  mapLink: 'https://maps.app.goo.gl/z3N2oFfDvDVUbQpc7',
}

export const rooms = [
  {
    id: '2',
    title: '2-sharing room',
    beds: ['2 beds', 'Personal storage'],
    price: 'Rs. 14,000/month',
    img: '/images/2-sharing-room.jpeg',
    facilities: ['Wi-Fi', 'Cupboard', 'Fan & light', 'Attached bath'],
    status: 'Ask about availability',
    details: 'A thoughtfully arranged shared room with a dedicated bed and storage for each resident.',
    whatsappMessage: 'Hi BMS Mens PG, I would like to book a 2-sharing room. Can I know more about availability and advance payment details?',
  },
  {
    id: '3',
    title: '3-sharing room',
    beds: ['3 beds', 'Personal storage'],
    price: 'Rs. 11,000/month',
    img: '/images/3-sharing-room.jpeg',
    facilities: ['Wi-Fi', 'Cupboard', 'Fan & light', 'Common bath'],
    status: 'Ask about availability',
    details: 'A practical shared-room option with individual sleeping space and convenient essentials.',
    whatsappMessage: 'Hi BMS Mens PG, I would like to enquire about a 3-sharing room. Can I know more about availability and advance payment details?',
  },
]

export const facilities = [
  { icon: Wifi, title: 'High-speed Wi-Fi', text: 'Stay connected for work, classes and downtime.' },
  { icon: Utensils, title: 'Air-conditioned dining area', text: 'A dedicated space for residents to eat.' },
  { icon: Sparkles, title: 'Daily housekeeping', text: 'Shared spaces cared for and kept tidy.' },
  { icon: Camera, title: 'CCTV security', text: 'Security cameras in shared areas.' },
  { icon: Zap, title: '24/7 power backup', text: 'Power backup for residents and common areas.' },
  { icon: WashingMachine, title: 'Washing machine', text: 'Laundry access for residents.' },
  { icon: HandPlatter, title: 'Food', text: 'Meal arrangements at the PG dining area.' },
  { icon: ShieldCheck, title: 'Helpful staff & secure premises', text: 'On-site support and a secure living environment.' },
  { icon: Waves, title: 'RO/Auro water purifier', text: 'Purified drinking water for everyday comfort.' },
  { icon: Building2, title: 'Lift', text: 'Lift access at the property.' },
  { icon: Car, title: 'Parking', text: 'Convenient parking for residents.' },
  { icon: BedDouble, title: 'Furnished rooms', text: 'A bed and everyday essentials, ready for your stay.' },
]

export const stayHighlights = [
  { title: 'Made for everyday living', text: 'Furnished shared rooms and practical essentials for a comfortable routine.' },
  { title: 'A Siruseri address', text: 'Stay in Egattur, with the neighbourhood and your daily commute close at hand.' },
  { title: 'Clear, direct enquiries', text: 'Talk with us about current beds, rates and room details before you visit.' },
]

export const nearbyWorkplaces = [
  'TCS Siruseri',
  'Cognizant (CTS)',
  'Hexaware',
]

export const waLink = (msg) => `https://wa.me/${PG.whatsapp}?text=${encodeURIComponent(msg)}`
