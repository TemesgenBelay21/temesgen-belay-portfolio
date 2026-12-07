import { useEffect, useState } from 'react'

// A short line that slowly cycles through a few phrases.
export default function CyclingText({ phrases, interval = 2800 }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval)
    return () => clearInterval(id)
  }, [phrases.length, interval])

  return (
    <>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span className="cycle" aria-hidden="true">
        {phrases.map((phrase, i) => (
          <span key={phrase} className={`cycle__item ${i === index ? 'is-active' : ''}`}>
            {phrase}
          </span>
        ))}
      </span>
    </>
  )
}
