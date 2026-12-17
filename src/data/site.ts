export interface PricePackage {
  eyebrow: string;
  name: string;
  price: string;
  unit: string;
  category: "website" | "social" | "extra";
  monthly: boolean;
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
    category: "website",
    monthly: false,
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
    category: "website",
    monthly: false,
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
    category: "extra",
    monthly: true,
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
    category: "social",
    monthly: false,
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
    category: "social",
    monthly: true,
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
    category: "social",
    monthly: true,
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
    category: "extra",
    monthly: true,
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
    category: "extra",
    monthly: false,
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

export const demos = [
  {
    slug: "noir",
    to: "/demo/noir",
    category: "Auto detailing",
    name: "NOIR Detail Studio",
    text: "Un concept premium pentru detailing auto și îngrijirea mașinilor.",
    image: "/studio/garage.webp",
    alt: "Automobil sport într-un garaj întunecat",
  },
  {
    slug: "aurelia",
    to: "/demo/aurelia",
    category: "Beauty & wellness",
    name: "AURELIA Beauty Studio",
    text: "Un spațiu digital elegant pentru servicii de frumusețe și răsfăț.",
    image: "/studio/aurelia.webp",
    alt: "Interior luminos de salon de frumusețe",
  },
  {
    slug: "vero",
    to: "/demo/vero",
    category: "Restaurant",
    name: "VERO Restaurant",
    text: "Un site cald și apetisant pentru un restaurant contemporan.",
    image: "/studio/vero.webp",
    alt: "Interior modern de restaurant cu mese pregătite",
  },
  {
    slug: "barber",
    to: "/demo/barber",
    category: "Frizerie",
    name: "BARBER DISTRICT",
    text: "Catalog de servicii, selecția frizerului și programare.",
    image: "/studio/barber.webp",
    alt: "BARBER DISTRICT – imagine ilustrativă",
  },
  {
    slug: "origin",
    to: "/demo/origin",
    category: "Cafenea",
    name: "ORIGIN COFFEE",
    text: "Meniu pe categorii și personalizarea comenzii.",
    image: "/studio/origin.webp",
    alt: "ORIGIN COFFEE – imagine ilustrativă",
  },
  {
    slug: "atlas",
    to: "/demo/atlas",
    category: "Imobiliare",
    name: "ATLAS ESTATE",
    text: "Filtre de buget, proprietăți și cereri de vizionare.",
    image: "/studio/atlas.webp",
    alt: "ATLAS ESTATE – imagine ilustrativă",
  },
] as const;
