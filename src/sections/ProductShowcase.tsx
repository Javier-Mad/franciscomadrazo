import { productShowcaseConfig } from "@/config"
import { Button } from "@/components/ui/button"

export function ProductShowcase() {
  if (!productShowcaseConfig.productName) return null

  return (
    <section id="oferta" className="relative overflow-hidden bg-black py-28">
      {productShowcaseConfig.decorativeText && (
        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none font-display text-[14vw] font-black leading-none text-white/[0.03]">
          {productShowcaseConfig.decorativeText}
        </span>
      )}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div className="animate-float relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-pink/20 via-black to-black">
          {productShowcaseConfig.productImage ? (
            <img
              src={productShowcaseConfig.productImage}
              alt={productShowcaseConfig.productImageAlt}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-10 text-center">
              <span className="font-display text-2xl font-bold text-pink">
                {productShowcaseConfig.price}
              </span>
              <span className="font-display text-sm uppercase tracking-widest text-white/50">
                {productShowcaseConfig.productName}
              </span>
            </div>
          )}
        </div>

        <div>
          {productShowcaseConfig.sectionLabel && (
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-pink">
              {productShowcaseConfig.sectionLabel}
            </span>
          )}

          <h2 className="mt-4 font-display text-4xl font-black leading-tight text-white sm:text-5xl">
            {productShowcaseConfig.headingMain}
            <span className="text-pink">{productShowcaseConfig.headingAccent}</span>
          </h2>

          <h3 className="mt-6 font-display text-xl font-bold text-white">
            {productShowcaseConfig.productName}
          </h3>

          {productShowcaseConfig.description && (
            <p className="mt-4 font-body text-white/70">{productShowcaseConfig.description}</p>
          )}

          {productShowcaseConfig.features.length > 0 && (
            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/10 py-8">
              {productShowcaseConfig.features.map((feature) => (
                <div key={feature.label}>
                  <div className="font-display text-2xl font-black text-pink sm:text-3xl">
                    {feature.value}
                  </div>
                  <div className="mt-1 font-body text-xs text-white/50">{feature.label}</div>
                </div>
              ))}
            </div>
          )}

          {productShowcaseConfig.ctaText && (
            <a href={productShowcaseConfig.ctaHref} className="mt-10 inline-block">
              <Button size="lg">{productShowcaseConfig.ctaText}</Button>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
