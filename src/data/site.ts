import { dfPhotos, noirPhotos, aureliaPhotos, veroPhotos } from "./photos";

export interface PricePackage {
  eyebrow: string;
  name: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  /** Value written into the contact form, exactly as on the original site. */
  formValue: string;
  cta: string;
  featured?: boolean;
}

export const websitePackages: PricePackage[] = [
  {
    eyebrow: "Pachet 01",
    name: "START",
    price: "699",
    unit: "lei",
    description: "Pentru afaceri care au nevoie de o prezență online profesională.",
    features: ["Website de prezentare", "Design responsive", "Secțiune de contact"],
    formValue: "Website - START",
    cta: "Alege START",
  },
  {
    eyebrow: "Pachet 02",
    name: "BUSINESS",
    price: "999",
    unit: "lei",
    description: "Pentru afaceri care își doresc un website mai complex.",
    features: [
      "Tot ce include pachetul START",
      "Secțiuni suplimentare",
      "Formular de contact",
      "Integrare WhatsApp",
    ],
    formValue: "Website - BUSINESS",
    cta: "Alege BUSINESS",
    featured: true,
  },
  {
    eyebrow: "Pachet 03",
    name: "CARE",
    price: "199",
    unit: "lei / lună",
    description: "Pentru cei care vor să își păstreze website-ul actualizat.",
    features: [
      "Mentenanță website",
      "Modificări mici de conținut",
      "Verificări tehnice",
      "Suport de bază",
    ],
    formValue: "Website - CARE",
    cta: "Alege CARE",
  },
];

export const marketingPackages: PricePackage[] = [
  {
    eyebrow: "Pachet 01",
    name: "PROMO START",
    price: "299",
    unit: "lei / o singură dată",
    description: "Pentru afacerile care vor să înceapă promovarea online.",
    features: [
      "Configurare pagină Facebook și Instagram",
      "Optimizarea profilului afacerii",
      "2 materiale publicitare",
      "Configurarea unei campanii Meta Ads",
      "Recomandare de buget publicitar",
    ],
    formValue: "Marketing - PROMO START (299 lei)",
    cta: "Alege PROMO START",
  },
  {
    eyebrow: "Pachet 02",
    name: "PROMO BUSINESS",
    price: "499",
    unit: "lei / lună",
    description: "Pentru afacerile care vor promovare constantă pe Facebook și Instagram.",
    features: [
      "Administrare reclame Facebook și Instagram",
      "Până la 2 campanii active",
      "4 materiale publicitare pe lună",
      "Monitorizare și optimizare campanii",
      "Raport lunar de activitate",
    ],
    formValue: "Marketing - PROMO BUSINESS (499 lei/lună)",
    cta: "Alege PROMO BUSINESS",
    featured: true,
  },
  {
    eyebrow: "Pachet 03",
    name: "PROMO PRO",
    price: "799",
    unit: "lei / lună",
    description: "Pentru afacerile care vor să fie prezente pe mai multe platforme.",
    features: [
      "Promovare Facebook și Instagram",
      "Promovare TikTok Ads",
      "Până la 3 campanii active",
      "6 materiale publicitare pe lună",
      "Monitorizare și optimizare",
      "Raport lunar",
    ],
    formValue: "Marketing - PROMO PRO (799 lei/lună)",
    cta: "Alege PROMO PRO",
  },
  {
    eyebrow: "Pachet 04",
    name: "GOOGLE BOOST",
    price: "399",
    unit: "lei / lună",
    description: "Pentru afacerile care vor să fie găsite de clienți în Google.",
    features: [
      "Configurare și administrare Google Ads",
      "Cercetare cuvinte-cheie",
      "Optimizarea reclamelor",
      "Monitorizarea campaniei",
      "Raport lunar",
    ],
    formValue: "Marketing - GOOGLE BOOST (399 lei/lună)",
    cta: "Alege GOOGLE BOOST",
  },
  {
    eyebrow: "Serviciu individual",
    name: "GOOGLE BUSINESS PROFILE",
    price: "149",
    unit: "lei / o singură dată",
    description:
      "Pentru afacerile locale care vor să fie mai ușor de găsit în Google Maps și Search.",
    features: [
      "Crearea sau optimizarea profilului",
      "Adăugarea informațiilor afacerii",
      "Adăugarea fotografiilor și serviciilor",
      "Configurarea datelor de contact",
    ],
    formValue: "Marketing - GOOGLE BUSINESS PROFILE (149 lei)",
    cta: "Alege serviciul",
  },
];

export const services = [
  {
    eyebrow: "01 / Prezență online",
    title: "Site-uri de prezentare",
    text: "Un website modern prin care clienții descoperă afacerea și serviciile tale.",
  },
  {
    eyebrow: "02 / Experiență",
    title: "Design responsive",
    text: "Design adaptat pentru telefon, tabletă și desktop, cu navigare intuitivă.",
  },
  {
    eyebrow: "03 / Suport",
    title: "Mentenanță website",
    text: "Actualizări de conținut, verificări tehnice și suport de bază pentru site-ul tău.",
  },
] as const;

export const demos = [
  {
    slug: "noir",
    to: "/demo/noir",
    category: "Auto detailing",
    name: "NOIR Detail Studio",
    text: "Un concept premium pentru detailing auto și îngrijirea mașinilor.",
    image: noirPhotos.coverGarage,
    alt: "Automobil sport gri într-un garaj întunecat",
  },
  {
    slug: "aurelia",
    to: "/demo/aurelia",
    category: "Beauty & wellness",
    name: "AURELIA Beauty Studio",
    text: "Un spațiu digital elegant pentru servicii de frumusețe și răsfăț.",
    image: aureliaPhotos.coverSalon,
    alt: "Interior luminos de salon de frumusețe",
  },
  {
    slug: "vero",
    to: "/demo/vero",
    category: "Restaurant",
    name: "VERO Restaurant",
    text: "Un site cald și apetisant pentru un restaurant contemporan.",
    image: veroPhotos.coverInterior,
    alt: "Interior modern de restaurant cu mese pregătite",
  },
  { slug: "barber", to: "/demo/barber", category: "Frizerie", name: "BARBER DISTRICT", text: "Concept demonstrativ pentru frizerie.", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80", alt: "BARBER DISTRICT – imagine ilustrativă" },
  { slug: "origin", to: "/demo/origin", category: "Cafenea", name: "ORIGIN COFFEE", text: "Concept demonstrativ pentru cafenea.", image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80", alt: "ORIGIN COFFEE – imagine ilustrativă" },
  { slug: "atlas", to: "/demo/atlas", category: "Imobiliare", name: "ATLAS ESTATE", text: "Concept demonstrativ pentru imobiliare.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80", alt: "ATLAS ESTATE – imagine ilustrativă" },
] as const;

export const aboutStats = [
  { value: "100%", label: "Responsive" },
  { value: "6", label: "Demo-uri" },
  { value: "∞", label: "Idei" },
] as const;

export { dfPhotos };
