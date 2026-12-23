export const SITE = {
  name: "Guías Farmacia Reig",
  shortName: "Farmacia Reig",
  origin: "https://guia.farmaciareig.net",
  store: "https://farmaciareig.net",
  storeEs: "https://farmaciareig.net/es-es",
  email: "gracias@farmaciareig.net",
  phoneDisplay: "+34 928 122 044",
  phoneTel: "+34928122044",
  whatsappDisplay: "+34 697 819 766",
  whatsapp: "https://api.whatsapp.com/send?phone=34697819766",
  maps: "https://maps.app.goo.gl/hsJKGDTtZYUdBAu99",
  instagram: "https://www.instagram.com/beareigschmidt",
  address: "C. Guatiza, 10, 35110 Vecindario, Las Palmas, España",
  street: "Calle Guatiza, 10",
  locality: "Vecindario",
  municipality: "Santa Lucía de Tirajana",
  region: "Las Palmas",
  postalCode: "35110",
  country: "ES",
  lat: 27.85422,
  lng: -15.444295,
  hours: "Lunes a viernes, 8:30–20:30. Sábado y domingo cerrado.",
  gaId: "G-EQMSSX611L",
  verifiedOn: "23 de diciembre de 2026",
  titular: "Beatriz Reig Schmidt",
  pharmacyNumber: "131",
  soe: "35131",
  college: "Colegio Oficial de Farmacéuticos de la Provincia de Las Palmas, colegiada n.º 1003",
} as const;

export const ISLANDS = [
  "Gran Canaria",
  "Tenerife",
  "Lanzarote",
  "Fuerteventura",
  "La Palma",
  "La Gomera",
  "El Hierro",
  "La Graciosa",
] as const;

export function utm(url: string, campaign: string): string {
  const join = url.includes("?") ? "&" : "?";
  return `${url}${join}utm_source=guia&utm_medium=seo&utm_campaign=${campaign}`;
}

export function wa(text?: string): string {
  if (!text) return SITE.whatsapp;
  return `${SITE.whatsapp}&text=${encodeURIComponent(text)}`;
}

export function abs(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.origin}${path.startsWith("/") ? path : `/${path}`}`;
}
