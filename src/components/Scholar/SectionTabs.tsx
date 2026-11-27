'use client'

import { useEffect, useState } from 'react'

export const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
]

// Tabs that jump to each section and underline the one being read
export default function SectionTabs() {
  const [active, setActive] = useState('overview')

  // The active section is the last one whose top has passed just below the tab bar.
  // At the very bottom of the page the last section wins, since it may be too short
  // to ever reach that line.
  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = sections[0].id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= 120) current = s.id
      }
      setActive(atBottom ? sections[sections.length - 1].id : current)
    }
    // Seven rect reads per scroll event is cheap enough to skip throttling
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-20 bg-sc-bg/95 backdrop-blur-sm border-b border-sc-line -mx-5 px-5 md:mx-0 md:px-0"
    >
      <ul className="flex gap-6 overflow-x-auto hide-scrollbar text-sm font-medium">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
              className={`block whitespace-nowrap pt-4 pb-3 border-b-2 transition-colors ${
                active === s.id ? 'text-sc-ox border-sc-ox' : 'text-sc-soft border-transparent hover:text-sc-ink'
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
