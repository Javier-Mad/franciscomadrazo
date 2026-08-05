import { useState } from "react"
import { colorPaletteConfig } from "@/config"

export function ColorPalette() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  if (colorPaletteConfig.colors.length === 0) return null

  return (
    <section id="pilares" className="relative overflow-hidden bg-black py-28">
      {colorPaletteConfig.decorativeText && (
        <span className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[14vw] font-black leading-none text-white/[0.03]">
          {colorPaletteConfig.decorativeText}
        </span>
      )}

      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-10">
        {colorPaletteConfig.sectionLabel && (
          <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-pink">
            {colorPaletteConfig.sectionLabel}
          </span>
        )}

        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-black leading-tight text-white sm:text-5xl">
          {colorPaletteConfig.headingMain}
          <span className="text-pink">{colorPaletteConfig.headingAccent}</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {colorPaletteConfig.colors.map((item, index) => {
            const isActive = activeIndex === index
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveIndex(isActive ? null : index)}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex((current) => (current === index ? null : current))}
                className={`group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border p-6 text-left transition-all duration-500 ${
                  isActive ? "scale-[1.03] border-pink/60" : "border-white/10"
                }`}
                style={{ backgroundColor: `${item.color}1a` }}
              >
                <span
                  className={`absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl transition-opacity duration-500 ${
                    isActive ? "opacity-60" : "opacity-20"
                  }`}
                  style={{ backgroundColor: item.color }}
                />

                <span
                  className="mb-4 inline-block h-10 w-10 rounded-full border border-white/20"
                  style={{ backgroundColor: item.color }}
                />

                <span className="font-display text-lg font-bold text-white">{item.name}</span>
                <span
                  className={`mt-1 font-body text-xs text-white/50 transition-all duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {item.nameSecondary}
                </span>
                <span
                  className={`mt-3 font-body text-sm text-white/70 transition-all duration-300 ${
                    isActive ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  {item.description}
                </span>
              </button>
            )
          })}
        </div>

        {colorPaletteConfig.bottomText && (
          <p className="mt-12 font-body text-sm text-white/50">{colorPaletteConfig.bottomText}</p>
        )}
      </div>
    </section>
  )
}
