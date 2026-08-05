import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useIsMobile } from "@/hooks/use-mobile"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const ringX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" })
    const ringY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" })
    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" })
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" })

    const onMove = (e: MouseEvent) => {
      ringX(e.clientX)
      ringY(e.clientY)
      dotX(e.clientX)
      dotY(e.clientY)
    }

    const onEnterInteractive = () => gsap.to(ring, { scale: 2.2, duration: 0.3 })
    const onLeaveInteractive = () => gsap.to(ring, { scale: 1, duration: 0.3 })

    window.addEventListener("mousemove", onMove)

    const interactiveEls = document.querySelectorAll("a, button, [data-cursor-hover]")
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", onEnterInteractive)
      el.addEventListener("mouseleave", onLeaveInteractive)
    })

    return () => {
      window.removeEventListener("mousemove", onMove)
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive)
        el.removeEventListener("mouseleave", onLeaveInteractive)
      })
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pink/60"
      />
    </>
  )
}
