import { useState } from 'react'

// Image with loading state and a graceful fallback if the file is missing.
export default function Img({ src, alt, className = '' }) {
  const [state, setState] = useState('loading')
  if (state === 'error') return <div className={`img-fallback ${className}`}>{alt}</div>
  return <img src={src} alt={alt} loading="lazy" className={`${className} ${state === 'loading' ? 'img-loading' : ''}`}
    onLoad={() => setState('ok')} onError={() => setState('error')} />
}
