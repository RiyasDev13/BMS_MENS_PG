import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

export default function PhotoGallery({ eyebrow, title, description, photos }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!selectedPhoto) return undefined

    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [selectedPhoto])

  return (
    <>
      <section className="photo-gallery" aria-label={title}>
        <div className="photo-gallery-heading">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
          </div>
          {description && <p>{description}</p>}
        </div>
        <div className="photo-gallery-grid">
          {photos.map((photo, index) => (
            <figure className={`gallery-photo gallery-photo-${index + 1}`} key={photo.src}>
              <button
                type="button"
                className="gallery-photo-trigger"
                aria-label={`View ${photo.caption} full size`}
                onClick={() => setSelectedPhoto(photo)}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </button>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      {selectedPhoto && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.caption} full-size image`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPhoto(null)
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="photo-lightbox-close"
            aria-label="Close full-size image"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={22} />
          </button>
          <figure className="photo-lightbox-figure">
            <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
            <figcaption>{selectedPhoto.caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
