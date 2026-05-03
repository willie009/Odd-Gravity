'use client'
import { useEffect, useRef } from 'react'

export default function AnimateText({ children, className }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const text = el.innerText
    const words = text.split(' ')

    // Wrap each word in a span
    el.innerHTML = words
      .map(word => `<span class="word-wrap"><span class="word">${word}</span></span>`)
      .join(' ')

    const wordEls = el.querySelectorAll<HTMLElement>('.word')

    // Group words into lines by their vertical position
    const lines: HTMLElement[][] = []
    let currentLine: HTMLElement[] = []
    let currentTop: number | null = null

    wordEls.forEach(word => {
      const top = word.parentElement!.getBoundingClientRect().top
      if (currentTop === null) currentTop = top
      if (Math.abs(top - currentTop) > 5) {
        lines.push(currentLine)
        currentLine = []
        currentTop = top
      }
      currentLine.push(word)
    })
    if (currentLine.length) lines.push(currentLine)

    // Set initial state
    lines.forEach(line => {
      line.forEach(word => {
        word.style.transform = 'translateY(100%)'
        word.style.opacity = '0'
        word.style.transition = 'none'
      })
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          lines.forEach((line, lineIndex) => {
            line.forEach(word => {
              word.style.transition = `transform 0.7s ease ${lineIndex * 0.12}s, opacity 0.7s ease ${lineIndex * 0.12}s`
              word.style.transform = 'translateY(0)'
              word.style.opacity = '1'
            })
          })
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <p ref={ref} className={`anim-text ${className ?? ''}`}>
      {children}
    </p>
  )
}