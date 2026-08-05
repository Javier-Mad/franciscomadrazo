import { Check } from "lucide-react"
import { finaleConfig } from "@/config"
import { Button } from "@/components/ui/button"

export function Finale() {
  if (!finaleConfig.headingMain && !finaleConfig.tagline) return null

  return (
    <section id="filosofia" className="relative overflow-hidden bg-black py-28">
      {finaleConfig.decorativeText && (
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[16vw] font-black leading-none text-white/[0.03]">
          {finaleConfig.decorativeText}
        </span>
      )}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-5 lg:px-10">
        <div className="lg:col-span-3">
          {finaleConfig.sectionLabel && (
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-pink">
              {finaleConfig.sectionLabel}
            </span>
          )}

          <h2 className="mt-4 font-display text-4xl font-black leading-tight text-white sm:text-5xl">
            {finaleConfig.headingMain}
            <br />
            <span className="text-pink">{finaleConfig.headingAccent}</span>
          </h2>

          {finaleConfig.tagline && (
            <p className="mt-6 max-w-xl font-body text-lg text-white/70">{finaleConfig.tagline}</p>
          )}

          {finaleConfig.features.length > 0 && (
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {finaleConfig.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 font-body text-white/80">
                  <Check className="h-5 w-5 shrink-0 text-pink" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {finaleConfig.ctaText && (
            <a href={finaleConfig.ctaHref} className="mt-10 inline-block">
              <Button size="lg">{finaleConfig.ctaText}</Button>
            </a>
          )}
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 lg:col-span-2">
          {finaleConfig.image ? (
            <img
              src={finaleConfig.image}
              alt={finaleConfig.imageAlt}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="animate-breathe flex h-full w-full items-center justify-center bg-gradient-to-br from-pink/30 via-black to-black">
              <span className="font-display text-sm uppercase tracking-widest text-white/40">
                {finaleConfig.imageAlt}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
