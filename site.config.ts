import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Nur Nibbles",
  tagline: "Halal charcuterie and grazing tables for weddings, showers, birthdays and corporate lunches.",
  category: "Halal charcuterie and grazing tables",
  schemaType: "FoodEstablishment",
  area: "Milton, ON",
  siteUrl: "https://nur-nibbles-ca.vercel.app",

  theme: {
    preset: "catering-events",
    colors: { accent: "#505830" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Halal charcuterie and grazing tables in Milton",
    headline: "Grazing tables for showers, weddings and celebrations",
    subhead: "Nur Nibbles creates charcuterie and grazing tables for weddings, bridal and baby showers, birthdays and corporate lunches in Milton and across the GTA, with halal, gluten free and vegetarian options. Now booking 2027. DM us your date, location and guest count for a quote.",
    primaryCta: { label: "DM for a quote", href: "https://ig.me/m/nurnibbles" },
    images: [
      { src: "/images/post-5.jpg", alt: "An overhead view of a colourful birthday grazing board with cheeses, fruit, crackers and dips by Nur Nibbles", width: 1214, height: 2160 },
      { src: "/images/post-10.jpg", alt: "A grazing board of brie, figs, strawberries, kiwi and melon for a baby shower by Nur Nibbles", width: 1218, height: 2160 },
      { src: "/images/post-4.jpg", alt: "A close view of a charcuterie board with brie, jam, grapes, strawberries and crackers by Nur Nibbles", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Charcuterie and grazing tables",
    "Halal, gluten free and vegetarian options",
    "Weddings, bridal and baby showers, and birthdays",
    "Wedding cocktail hour and corporate lunch catering",
    "Now booking 2027",
  ],

  about: {
    title: "Welcome to Nur Nibbles",
    body: [
      "Nur Nibbles is a Milton caterer creating charcuterie and signature bites, serving the GTA. Spreads are styled for weddings, bridal and baby showers, birthdays and corporate lunches.",
      "Halal, gluten free and vegetarian options are available. Planning a bridal shower, baby shower, birthday or a wedding cocktail hour in the GTA? DM us your date, location and guest count for a quote. Now booking 2027.",
    ],
    image: { src: "/images/post-10.jpg", alt: "A grazing board of brie, figs, strawberries, kiwi and melon for a baby shower by Nur Nibbles", width: 1218, height: 2160 },
  },

  menu: {
    label: "Offerings",
    title: "Grazing tables and signature bites",
    variant: "list",
    showPrices: false,
    priceNote: "DM us your date, location and guest count for a quote.",
    groups: [
      {
        title: "Spreads and bites",
        items: [
          { name: "Charcuterie and grazing tables", description: "Styled spreads for celebrations of every size." },
          { name: "Halal signature bites, finger food and canapes", description: "Small bites for cocktail hours and parties." },
          { name: "Bridal shower, baby shower and birthday grazing spreads", description: "Celebration spreads, including birthday grazing boards." },
          { name: "Wedding cocktail hour and corporate lunch catering", description: "Catering for wedding cocktail hours and corporate lunches." },
        ],
      },
      {
        title: "Dietary options",
        items: [
          { name: "Halal", description: "Halal charcuterie and signature bites." },
          { name: "Gluten free and vegetarian options", description: "Gluten free and vegetarian options are available." },
        ],
      },
    ],
    footnote: "Now booking 2027. Milton, serving the GTA.",
  },

  gallery: {
    title: "Recent spreads",
    items: [
      { src: "/images/post-5.jpg", width: 1214, height: 2160, alt: "An overhead view of a colourful birthday grazing board with cheeses, fruit, crackers and dips by Nur Nibbles", caption: "Birthday grazing board", href: "https://www.instagram.com/p/DgIwxSVykb3/" },
      { src: "/images/post-10.jpg", width: 1218, height: 2160, alt: "A grazing board of brie, figs, strawberries, kiwi and melon for a baby shower by Nur Nibbles", caption: "Baby shower grazing board", href: "https://www.instagram.com/p/DecAQMSKz5-/" },
      { src: "/images/post-4.jpg", width: 720, height: 1280, alt: "A close view of a charcuterie board with brie, jam, grapes, strawberries and crackers by Nur Nibbles", caption: "Charcuterie close up", href: "https://www.instagram.com/p/DgOUKqKqSgS/" },
      { src: "/images/post-8.jpg", width: 864, height: 1536, alt: "A long grazing table set up in an event venue by Nur Nibbles", caption: "Grazing table at a venue", href: "https://www.instagram.com/p/DfAF6jjRwAk/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "nurnibbles",
    embeds: ["https://www.instagram.com/p/DgIwxSVykb3/", "https://www.instagram.com/p/DecAQMSKz5-/", "https://www.instagram.com/p/DgOUKqKqSgS/"],
  },

  order: {
    label: "How to book",
    title: "Request a quote",
    intro: "DM us your date, location and guest count for a quote. Nur Nibbles caters bridal showers, baby showers, birthdays and wedding cocktail hours in Milton and across the GTA. Now booking 2027.",
    headerCtaLabel: "DM for a quote",
    dmMessage: "Hi Nur Nibbles! I would like a quote for a grazing table.\nDate:\nLocation:\nGuest count:\nOccasion:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/nurnibbles" },
    ],
    note: "Milton, serving the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I get a quote?", a: "DM us your date, location and guest count for a quote." },
    { q: "Are there halal and dietary options?", a: "Yes. Halal, gluten free and vegetarian options are available." },
    { q: "What events do you cater?", a: "Weddings and wedding cocktail hours, bridal and baby showers, birthdays and corporate lunches." },
    { q: "Where do you serve?", a: "Milton and across the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Milton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/nurnibbles/" },
    ],
  },

  seo: {
    title: "Nur Nibbles | Halal charcuterie and grazing tables in Milton and the GTA",
    description: "Halal charcuterie and grazing tables for weddings, bridal and baby showers, birthdays and corporate lunches in Milton and across the GTA. Now booking 2027. DM for a quote.",
    keywords: ["Nur Nibbles", "halal charcuterie GTA", "grazing tables Milton", "baby shower catering GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
