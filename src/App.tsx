import { useEffect, useRef } from "react"
import Lenis from "@studio-freight/lenis"
import gsap from "gsap"
import { CustomCursor } from "@/components/CustomCursor"
import { Navigation } from "@/components/Navigation"
import { Hero } from "@/sections/Hero"
import { ProductShowcase } from "@/sections/ProductShowcase"
import { ColorPalette } from "@/sections/ColorPalette"
import { Finale } from "@/sections/Finale"
import { Footer } from "@/sections/Footer"
import { siteConfig } from "@/config"

function App() {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = siteConfig.title
    document.documentElement.lang = siteConfig.language || "en"

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) metaDescription.setAttribute("content", siteConfig.description)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })

    const skewTo = mainRef.current ? gsap.quickTo(mainRef.current, "skewY", { duration: 0.5, ease: "power3" }) : null

    lenis.on("scroll", ({ velocity }: { velocity: number }) => {
      const clamped = Math.max(-3, Math.min(3, velocity * 0.2))
      skewTo?.(clamped)
    })

    let frame: number
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <Navigation />
      <div ref={mainRef} style={{ transformOrigin: "center" }}>
        <main>
          <Hero />
          <ProductShowcase />
          <ColorPalette />
          <Finale />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
