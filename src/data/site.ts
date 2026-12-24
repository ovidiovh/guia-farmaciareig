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
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=Farmacia+Reig+C+Guatiza+10+Vecindario",
  cofLasPalmas: "https://www.coflaspalmas.es/",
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
  hours:
    "Lunes a viernes, 8:30–20:30. Sábado, domingo y festivos cerrado, salvo días de guardia: en días de guardia también abrimos sábados, domingos y festivos (turnos de guardia de Santa Lucía de Tirajana).",
  hoursShort:
    "lunes a viernes de 8:30 a 20:30, y también sábados, domingos y festivos en días de guardia",
  gaId: "G-EQMSSX611L",
  titular: "Beatriz Reig Schmidt",
  pharmacyNumber: "131",
  soe: "35131",
  college: "Colegio Oficial de Farmacéuticos de la Provincia de Las Palmas, colegiada n.º 1003",
  reviewer: {
    name: "Ovidio Vidal",
    jobTitle: "Farmacéutico adjunto",
    identifier: "Colegiado nº 1248 (COF de Las Palmas)",
    linkedin: "https://www.linkedin.com/in/ovidiov/",
    collegeNumber: "1248",
  },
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

export function formatDateEs(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
