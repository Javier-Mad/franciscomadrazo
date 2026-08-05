import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navigationConfig } from "@/config"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!navigationConfig.logo && navigationConfig.navLinks.length === 0) return null

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#inicio" className="font-display text-xl font-bold tracking-tight text-white">
          {navigationConfig.logo}
          <span className="text-pink">{navigationConfig.logoAccent}</span>
        </a>

        {navigationConfig.navLinks.length > 0 && (
          <ul className="hidden items-center gap-10 md:flex">
            {navigationConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-display text-sm font-medium uppercase tracking-wide text-white/70 transition-colors hover:text-pink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {navigationConfig.ctaText && (
          <a href={navigationConfig.ctaHref} className="hidden md:block">
            <Button size="sm">{navigationConfig.ctaText}</Button>
          </a>
        )}

        <button
          type="button"
          aria-label="Abrir menú"
          className="text-white md:hidden"
          onClick={() => setIsOpen(true)}
        >
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black px-6 py-6 md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-bold text-white">
              {navigationConfig.logo}
              <span className="text-pink">{navigationConfig.logoAccent}</span>
            </span>
            <button type="button" aria-label="Cerrar menú" className="text-white" onClick={() => setIsOpen(false)}>
              <X className="h-7 w-7" />
            </button>
          </div>

          <ul className="mt-16 flex flex-1 flex-col items-start gap-8">
            {navigationConfig.navLinks.map((link) => (
              <li key={link.href} className="w-full">
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-3xl font-semibold text-white transition-colors hover:text-pink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {navigationConfig.ctaText && (
            <a href={navigationConfig.ctaHref} onClick={() => setIsOpen(false)}>
              <Button size="lg" className="w-full">
                {navigationConfig.ctaText}
              </Button>
            </a>
          )}
        </div>
      )}
    </header>
  )
}
