'use client'
import { useEffect, useRef } from 'react'

export default function AnimateList({ children, className }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const items = el.querySelectorAll<HTMLElement>('li')

    items.forEach(item => {
      item.style.transform = 'translateY(20px)'
      item.style.opacity = '0'
      item.style.transition = 'none'
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((item, i) => {
            item.style.transition = `transform 0.6s ease ${i * 0.08}s, opacity 0.6s ease ${i * 0.08}s`
            item.style.transform = 'translateY(0)'
            item.style.opacity = '1'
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
    <ul ref={ref} className={className}>
      {children}
    </ul>
  )
}