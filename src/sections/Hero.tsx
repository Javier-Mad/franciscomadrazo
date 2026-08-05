import { heroConfig } from "@/config"
import { Button } from "@/components/ui/button"

export function Hero() {
  if (!heroConfig.titleLine1 && !heroConfig.titleLine2) return null

  const totalCells = heroConfig.gridRows * heroConfig.gridCols
  const isPink = (row: number, col: number) =>
    heroConfig.pinkCells.some((cell) => cell.row === row && cell.col === col)

  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden bg-black pt-20">
      <div
        className="pointer-events-none absolute inset-0 grid opacity-40"
        style={{
          gridTemplateRows: `repeat(${heroConfig.gridRows}, 1fr)`,
          gridTemplateColumns: `repeat(${heroConfig.gridCols}, 1fr)`,
        }}
      >
        {Array.from({ length: totalCells }).map((_, i) => {
          const row = Math.floor(i / heroConfig.gridCols)
          const col = i % heroConfig.gridCols
          const pink = isPink(row, col)
          return (
            <div
              key={i}
              className={`animate-flip-in border border-white/5 ${pink ? "bg-pink/30" : "bg-white/[0.02]"}`}
              style={{
                animationDelay: `${(row + col) * 0.04}s`,
                backgroundImage: heroConfig.backgroundImage ? `url(${heroConfig.backgroundImage})` : undefined,
                backgroundSize: `${heroConfig.gridCols * 100}% ${heroConfig.gridRows * 100}%`,
                backgroundPosition: `${(col / (heroConfig.gridCols - 1)) * 100}% ${(row / (heroConfig.gridRows - 1)) * 100}%`,
              }}
            />
          )
        })}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
          <span className="animate-slide-up block" style={{ animationDelay: "0.1s" }}>
            {heroConfig.titleLine1}
          </span>
          <span
            className="animate-slide-up block text-right text-pink"
            style={{ animationDelay: "0.25s" }}
          >
            {heroConfig.titleLine2}
          </span>
        </h1>

        {heroConfig.subtitle && (
          <p
            className="animate-slide-up mt-8 max-w-xl font-body text-lg text-white/70"
            style={{ animationDelay: "0.4s" }}
          >
            {heroConfig.subtitle}
          </p>
        )}

        {heroConfig.ctaText && (
          <a
            href={heroConfig.ctaHref}
            className="animate-slide-up mt-10 inline-block"
            style={{ animationDelay: "0.55s" }}
          >
            <Button size="lg">{heroConfig.ctaText}</Button>
          </a>
        )}
      </div>
    </section>
  )
}
