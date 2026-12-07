import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import Reveal from './Reveal'
import { certificates } from '../../data/education'

// Three certificates in a single row. Selecting one opens the full image.
export default function CertificateGallery() {
  const [active, setActive] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (active && !el.open) el.showModal()
    if (!active && el.open) el.close()
  }, [active])

  return (
    <>
      <div className="certs">
        {certificates.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 100}>
            <button type="button" className="cert" onClick={() => setActive(cert)}>
              <span className="cert__thumb">
                <img src={cert.image} alt="" loading="lazy" />
              </span>
              <span className="cert__title">{cert.title}</span>
              <span className="cert__meta">{cert.issuer}</span>
              <span className="cert__view">View certificate</span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={active ? active.title : 'Certificate'}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && setActive(null)}
      >
        {active && (
          <div className="lightbox__inner">
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close"
              onClick={() => setActive(null)}
            >
              <X size={22} />
            </button>
            <img src={active.image} alt={`${active.title} certificate`} />
          </div>
        )}
      </dialog>
    </>
  )
}
