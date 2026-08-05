// Contenido del sitio. Edita este archivo para actualizar textos, enlaces e imágenes.
// Las secciones se ocultan automáticamente cuando su config está vacía.

export interface NavigationConfig {
  logo: string
  logoAccent: string
  navLinks: { label: string; href: string }[]
  ctaText: string
  ctaHref: string
}

export interface HeroConfig {
  titleLine1: string
  titleLine2: string
  subtitle: string
  ctaText: string
  ctaHref: string
  backgroundImage: string
  gridRows: number
  gridCols: number
  pinkCells: { row: number; col: number }[]
}

export interface ProductShowcaseConfig {
  sectionLabel: string
  headingMain: string
  headingAccent: string
  productName: string
  description: string
  price: string
  features: { value: string; label: string }[]
  colorSwatches: string[]
  colorSwatchesLabel: string
  ctaText: string
  ctaHref: string
  productImage: string
  productImageAlt: string
  decorativeText: string
}

export interface ColorPaletteConfig {
  sectionLabel: string
  headingMain: string
  headingAccent: string
  colors: { name: string; nameSecondary: string; color: string; description: string }[]
  bottomText: string
  decorativeText: string
}

export interface FinaleConfig {
  sectionLabel: string
  headingMain: string
  headingAccent: string
  tagline: string
  features: string[]
  ctaText: string
  ctaHref: string
  image: string
  imageAlt: string
  decorativeText: string
}

export interface FooterConfig {
  logo: string
  logoAccent: string
  brandDescription: string
  socialLinks: { platform: "instagram" | "twitter" | "youtube"; href: string; label: string }[]
  linkSections: { title: string; links: string[] }[]
  contact: { address: string; phone: string; email: string }
  legalLinks: { label: string; href: string }[]
  copyrightText: string
  decorativeText: string
}

export interface SiteConfig {
  title: string
  description: string
  language: string
}

export const navigationConfig: NavigationConfig = {
  logo: "Madrazo",
  logoAccent: ".ai",
  navLinks: [
    { label: "Inicio", href: "#inicio" },
    { label: "Diagnóstico", href: "#oferta" },
    { label: "Contenido", href: "#pilares" },
    { label: "Filosofía", href: "#filosofia" },
  ],
  ctaText: "Agenda tu diagnóstico",
  ctaHref: "#oferta",
}

export const heroConfig: HeroConfig = {
  titleLine1: "GROWTH MARKETING",
  titleLine2: "IMPULSADO POR IA",
  subtitle:
    "Ayudo a agencias, consultoras y B2B SaaS a construir motores de adquisición de clientes con Inteligencia Artificial — documentado cada semana en YouTube, sin humo ni teoría genérica.",
  ctaText: "Agenda tu diagnóstico gratuito",
  ctaHref: "#oferta",
  backgroundImage: "",
  gridRows: 6,
  gridCols: 8,
  pinkCells: [
    { row: 0, col: 5 },
    { row: 1, col: 2 },
    { row: 2, col: 6 },
    { row: 3, col: 1 },
    { row: 4, col: 4 },
    { row: 5, col: 7 },
  ],
}

export const productShowcaseConfig: ProductShowcaseConfig = {
  sectionLabel: "OFERTA SIGNATURE",
  headingMain: "Diagnóstico de Adquisición ",
  headingAccent: "con IA",
  productName: "Sprint de Growth + IA",
  description:
    "Una llamada estratégica de 30 minutos donde auditamos tu funnel de adquisición actual y diseñamos, en vivo, un plan de crecimiento con Inteligencia Artificial adaptado a tu operación. Sin pitch genérico, sin compromiso.",
  price: "Gratis",
  features: [
    { value: "30 min", label: "Duración de la llamada" },
    { value: "100%", label: "Enfocado en tu caso real" },
    { value: "0", label: "Costo del diagnóstico" },
  ],
  colorSwatches: [],
  colorSwatchesLabel: "",
  ctaText: "Reservar mi diagnóstico gratuito",
  ctaHref: "mailto:f.javier.madrazo@gmail.com?subject=Quiero%20agendar%20mi%20diagn%C3%B3stico%20gratuito",
  productImage: "",
  productImageAlt: "Sprint de Growth + IA",
  decorativeText: "GROWTH",
}

export const colorPaletteConfig: ColorPaletteConfig = {
  sectionLabel: "PILARES DE CONTENIDO",
  headingMain: "En qué me vas a ver ",
  headingAccent: "hablar cada semana",
  colors: [
    {
      name: "Growth + IA",
      nameSecondary: "growth marketing con inteligencia artificial",
      color: "#ff73c3",
      description: "Frameworks de growth marketing aplicados con Inteligencia Artificial.",
    },
    {
      name: "Automatización",
      nameSecondary: "generación de leads B2B",
      color: "#e055a8",
      description: "Cómo automatizar la generación y calificación de leads B2B.",
    },
    {
      name: "Agentes de IA",
      nameSecondary: "agentes para agencias",
      color: "#ff9dd4",
      description: "Agentes y herramientas de IA aplicadas a operaciones de agencia.",
    },
    {
      name: "Casos de Estudio",
      nameSecondary: "clientes reales, sin ads",
      color: "#ffffff",
      description: "Resultados reales de consultoría, sin humo ni anuncios pagados.",
    },
  ],
  bottomText: "Nuevo video cada semana — suscríbete para no perdértelo.",
  decorativeText: "PILARES",
}

export const finaleConfig: FinaleConfig = {
  sectionLabel: "FILOSOFÍA",
  headingMain: "No vendo humo,",
  headingAccent: "vendo sistemas",
  tagline:
    "Cada video que publico es exactamente el mismo método que uso con mis clientes de consultoría. Nada de teoría genérica: procesos documentados, herramientas reales y resultados medibles — grabados mientras suceden, no reconstruidos después.",
  features: [
    "Data-driven, no opiniones",
    "IA aplicada, no hype",
    "Documentado en público",
    "Resultados medibles, no vanity metrics",
  ],
  ctaText: "Agenda tu llamada estratégica",
  ctaHref: "#oferta",
  image: "",
  imageAlt: "Javier Madrazo",
  decorativeText: "SISTEMAS",
}

export const footerConfig: FooterConfig = {
  logo: "Madrazo",
  logoAccent: ".ai",
  brandDescription:
    "Growth Marketing + Inteligencia Artificial para agencias, consultoras y B2B SaaS. Documentado cada semana en YouTube.",
  socialLinks: [
    { platform: "youtube", href: "#", label: "YouTube" },
    { platform: "twitter", href: "#", label: "X / Twitter" },
    { platform: "instagram", href: "#", label: "Instagram" },
  ],
  linkSections: [
    { title: "Navegación", links: ["Inicio", "Diagnóstico", "Contenido", "Filosofía"] },
    { title: "Legal", links: ["Aviso de Privacidad", "Términos de Servicio"] },
  ],
  contact: {
    address: "",
    phone: "",
    email: "f.javier.madrazo@gmail.com",
  },
  legalLinks: [
    { label: "Aviso de Privacidad", href: "#" },
    { label: "Términos de Servicio", href: "#" },
  ],
  copyrightText: "Madrazo. Todos los derechos reservados.",
  decorativeText: "GROWTH",
}

export const siteConfig: SiteConfig = {
  title: "Madrazo — Growth Marketing con IA para B2B",
  description:
    "Ayudo a agencias, consultoras y B2B SaaS a construir motores de adquisición de clientes con Inteligencia Artificial. Diagnóstico gratuito de 30 minutos.",
  language: "es",
}
