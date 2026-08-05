import { Youtube, Twitter, Instagram, Mail } from "lucide-react"
import { footerConfig } from "@/config"

const socialIcons = {
  youtube: Youtube,
  twitter: Twitter,
  instagram: Instagram,
}

export function Footer() {
  if (!footerConfig.logo) return null

  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className="relative overflow-hidden border-t border-white/10 bg-black py-16">
      {footerConfig.decorativeText && (
        <span className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 select-none font-display text-[12vw] font-black leading-none text-white/[0.03]">
          {footerConfig.decorativeText}
        </span>
      )}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-display text-2xl font-bold text-white">
              {footerConfig.logo}
              <span className="text-pink">{footerConfig.logoAccent}</span>
            </span>
            {footerConfig.brandDescription && (
              <p className="mt-4 max-w-sm font-body text-sm text-white/60">
                {footerConfig.brandDescription}
              </p>
            )}

            {footerConfig.socialLinks.length > 0 && (
              <div className="mt-6 flex gap-4">
                {footerConfig.socialLinks.map((social) => {
                  const Icon = socialIcons[social.platform]
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-pink hover:text-pink"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
                {footerConfig.contact.email && (
                  <a
                    href={`mailto:${footerConfig.contact.email}`}
                    aria-label="Email"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-pink hover:text-pink"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {footerConfig.linkSections.map((section) => (
            <div key={section.title}>
              <span className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                {section.title}
              </span>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link} className="font-body text-sm text-white/60">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <span className="font-body text-xs text-white/40">
            © {year} {footerConfig.copyrightText}
          </span>
          {footerConfig.legalLinks.length > 0 && (
            <div className="flex gap-6">
              {footerConfig.legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-xs text-white/40 transition-colors hover:text-pink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
