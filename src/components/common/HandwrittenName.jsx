import { useEffect, useRef, useState } from 'react'

// The name is drawn as an outline by a gold "pen", then filled in.
// It restarts every time the hero scrolls back into view.
// Each letter is its own piece so the pen can write them one after another.
const letters = (word, start) =>
  [...word].map((ch, i) => (
    <tspan key={`${word}-${i}`} className="handname__ch" style={{ '--i': start + i }}>
      {ch}
    </tspan>
  ))

export default function HandwrittenName() {
  const ref = useRef(null)
  // With reduced motion (or no IntersectionObserver) the name is simply shown, already written.
  const [still] = useState(
    () =>
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [writing, setWriting] = useState(still)

  useEffect(() => {
    const el = ref.current
    if (!el || still) return undefined
    const io = new IntersectionObserver(
      ([entry]) => setWriting(entry.isIntersecting),
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [still])

  return (
    <h1 ref={ref} className={`handname ${writing ? 'is-writing' : ''}`}>
      <span className="sr-only">Temesgen Belay</span>
      <svg
        className="handname__svg"
        viewBox="0 0 640 290"
        aria-hidden="true"
        focusable="false"
      >
        <text
          className="handname__text handname__text--1"
          x="2"
          y="118"
          textLength="624"
          lengthAdjust="spacingAndGlyphs"
        >
          {letters('Temesgen', 0)}
        </text>
        <text
          className="handname__text handname__text--2"
          x="2"
          y="262"
          textLength="372"
          lengthAdjust="spacingAndGlyphs"
        >
          {letters('Belay', 8)}
        </text>
      </svg>
    </h1>
  )
}
