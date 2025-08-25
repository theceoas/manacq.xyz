"use client"

import { useState, useEffect, useRef } from "react"
import { LoadingAnimation } from "./components/LoadingAnimation"
import { HeroPage } from "./components/pages/HeroPage"
import { NarrativePage } from "./components/pages/NarrativePage"
import { ProcessPage } from "./components/pages/ProcessPage"
import { IdentifyPage } from "./components/pages/IdentifyPage"
import { EducatePage } from "./components/pages/EducatePage"
import { DevelopPage } from "./components/pages/DevelopPage"
import { MetricsPage } from "./components/pages/MetricsPage"
import { ContactPage } from "./components/pages/ContactPage"

const pages = [
  { component: HeroPage, title: "Hero" },
  { component: NarrativePage, title: "Narrative" },
  { component: ProcessPage, title: "Process" },
  { component: IdentifyPage, title: "Identify" },
  { component: EducatePage, title: "Educate" },
  { component: DevelopPage, title: "Develop" },
  { component: MetricsPage, title: "Metrics" },
  { component: ContactPage, title: "Contact" },
]

export default function Home() {
  const [showLoading, setShowLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const lastScrollTimeRef = useRef(0)
  const isScrollingRef = useRef(false)

  // Track current section for page counter
  useEffect(() => {
    if (showLoading) return

    const handleScroll = () => {
      if (isScrollingRef.current) return

      const scrollContainer = document.getElementById('snap')
      if (!scrollContainer) return

      // Debounce scroll updates
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }

      scrollTimeoutRef.current = setTimeout(() => {
        const scrollTop = scrollContainer.scrollTop
        const sectionHeight = window.innerHeight
        const newPage = Math.round(scrollTop / sectionHeight)
        
        if (newPage !== currentPage && newPage >= 0 && newPage < pages.length) {
          setCurrentPage(newPage)
        }
      }, 100)
    }

    const scrollContainer = document.getElementById('snap')
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true })
      return () => {
        scrollContainer.removeEventListener('scroll', handleScroll)
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }
      }
    }
  }, [showLoading, currentPage])

  // Add controlled wheel scrolling to ensure one page per scroll
  useEffect(() => {
    if (showLoading) return

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now()
      const timeSinceLastScroll = now - lastScrollTimeRef.current

      // Throttle wheel events to prevent rapid scrolling
      if (timeSinceLastScroll < 800 || isScrollingRef.current) {
        e.preventDefault()
        return
      }

      // Only handle significant scroll movements
      if (Math.abs(e.deltaY) < 50) {
        return
      }

      const scrollContainer = document.getElementById('snap')
      if (!scrollContainer) return

      e.preventDefault()
      isScrollingRef.current = true
      lastScrollTimeRef.current = now

      const direction = e.deltaY > 0 ? 1 : -1
      const newPage = Math.max(0, Math.min(pages.length - 1, currentPage + direction))

      if (newPage !== currentPage) {
        const targetScrollTop = newPage * window.innerHeight
        scrollContainer.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth'
        })

        // Reset scrolling flag after animation
        setTimeout(() => {
          isScrollingRef.current = false
        }, 600)
      } else {
        isScrollingRef.current = false
      }
    }

    const scrollContainer = document.getElementById('snap')
    if (scrollContainer) {
      scrollContainer.addEventListener('wheel', handleWheel, { passive: false })
      return () => scrollContainer.removeEventListener('wheel', handleWheel)
    }
  }, [showLoading, currentPage])

  return (
    <>
      {showLoading && (
        <LoadingAnimation onComplete={() => setShowLoading(false)} />
      )}
      
      {!showLoading && (
        <>
          <main id="snap" className="snap">
            {pages.map((page, index) => {
              const PageComponent = page.component
              return (
                <section key={index} className="page">
                  {index === 0 ? (
                    <HeroPage skipInitialAnimation={true} />
                  ) : index === 2 ? (
                    <ProcessPage />
                  ) : (
                    <PageComponent />
                  )}
                </section>
              )
            })}
          </main>
          
          {/* Page counter */}
          <div className="fixed top-4 left-4 text-white/50 text-sm bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20 z-50">
            {currentPage + 1} / {pages.length}
          </div>
        </>
      )}
    </>
  )
} 