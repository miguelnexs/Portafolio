export const BRAND = {
  name: "Asenting",
  tagline: "Desarrollo de Software, Web & Cloud",
  siteUrl: "https://asenting.com",
  email: "contacto@asenting.com",
  privacyEmail: "privacidad@asenting.com",
  phoneDisplay: "+57 314 329 1149",
  whatsappNumber: "573143291149",
  address: "Cra 7 # 15-57 local 101, Pereira, Risaralda, Colombia",
  city: "Pereira, Colombia",
  logoUrl: "/asenting-logo.png",
  ogImageUrl: "/og-asenting.png",
  social: {
    facebook: "https://www.facebook.com/share/p/1CLmvUrgX1/",
    instagram: "https://instagram.com/asenting",
    youtube: "https://www.youtube.com/@Appwebsoluciones",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

