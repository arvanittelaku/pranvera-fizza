import { COMMON } from './i18n'
import { gallery, mapsDir, mapsEmbed, mapsSearch, u, type Hours, type Intent } from './base'
export type { Lang, Action } from './base'

// Verified on Google Maps (Dec 2026). Re-check before launch.
const PLACE = "Pranvera&Fizza, rr. UÇK nr. 6, Prishtinë"
export const SITE = {
  name: "Pranvera&Fizza",
  short: "Pranvera&Fizza",
  tagline: {"sq": "Sallon bukurie · Prishtinë", "en": "Beauty salon · Prishtina"},
  storageKey: "pranverafizza-lang",
  address: "Rr. UÇK, nr. 6, Prishtinë 10000, Kosovo",
  phoneDisplay: "+383 44 744 961",
  phoneHref: "tel:+38344744961",
  rating: 5.0,
  reviews: 96,
  ratingBars: [96, 0, 0, 0, 0],
  mapsReviews: mapsSearch(PLACE),
  mapsDirections: mapsDir(PLACE),
  mapsEmbed: mapsEmbed(PLACE),
  timeZone: 'Europe/Belgrade',
  hours: [null, [480, 1200], [480, 1200], [480, 1200], [480, 1200], [480, 1200], [480, 1200]] as Hours,
}

// Stock photos (Unsplash License). NOT the business's own photos.
export const IMG = {
  hero: u("1560750588-73207b1ef5b8", 1400, 1600),
  heroPos: 'center',
  about: u("1540555700478-4be289fbecef", 1200, 1400),
  services: ["1600334089648-b0d9d3028eb2", "1570172619644-dfd03ed5d881", "1552693673-1bf958298935", "1515377905703-c4788e51af15"].map((id) => u(id, 900, 675)),
  gallery: gallery(["1457972729786-0411a3b2b626", "1540555700478-4be289fbecef", "1570172619644-dfd03ed5d881", "1552693673-1bf958298935", "1634449571010-02389ed0f9b0", "1515377905703-c4788e51af15"]),
}

export const T = {
  sq: {
    ...COMMON.sq,
    title: "Pranvera&Fizza | Sallon bukurie në Prishtinë",
    nav: [["services", "Shërbimet"], ["reviews", "Vlerësimet"], ["gallery", "Galeria"], ["faq", "Pyetje"], ["contact", "Kontakti"]] as [string, string][],
    hero: { eyebrow: "Sallon bukurie · Prishtinë", title: "Duar të arta,", titleAccent: "kujdes i veçantë.", sub: "Depilim dhe kujdes bukurie në një ambient të pastër dhe të rehatshëm. 5.0 nga 96 vlerësime. E hënë – e shtunë, 08:00–20:00.", imgAlt: "Ambient i qetë spa (fotografi ilustruese)", card: { label: "E hënë – e shtunë", value: "08:00 – 20:00", sub: "Hapemi herët" } },
    stats: [["5.0★", "Vlerësimi në Google"], ["96", "Vlerësime, të gjitha 5★"], ["17", "Përmendje: depilim"], ["13", "Përmendje: pastërti"]] as [string, string][],
    services: { eyebrow: "Shërbimet", title: "Kujdes që e ndieni.", sub: "Shërbimet që klientët përmendin më shpesh në vlerësime.", ask: "Pyesni për këtë", items: [["Depilim", "Shërbimi më i përmendur nga klientet, i shpejtë dhe i kujdesshëm.", "Trajtim relaksues (fotografi ilustruese)"], ["Heqje qimesh", "Heqje qimesh me qasje profesionale.", "Trajtim i fytyrës (fotografi ilustruese)"], ["Kujdes i veçantë", "Klientet përmendin kujdesin e veçantë që marrin.", "Trajtim kozmetik (fotografi ilustruese)"], ["Ambient i pastër", "Pastërtia është një nga temat më të përmendura.", "Produkt kujdesi (fotografi ilustruese)"]] as [string, string, string][], note: "Shërbimet janë propozuar nga vlerësimet publike në Google dhe duhet të konfirmohen nga pronari." },
    about: { eyebrow: "Rreth nesh", title: "Staf i përzemërt, ambient i rehatshëm.", p: "Në 96 vlerësime, të gjitha me pesë yje, klientet e Pranvera&Fizza përmendin më shpesh stafin miqësor, depilimin, pastërtinë dhe ambientin e rehatshëm.", points: ["Staf miqësor dhe i sjellshëm", "Pastërti", "Proces i shpejtë", "Ambient i rehatshëm"], imgAlt: "Peshqirë dhe tulipanë në spa (fotografi ilustruese)" },
    reviews: { eyebrow: "Vlerësimet", title: "96 vlerësime. Të gjitha 5 yje.", themes: [["Staf miqësor", 23], ["Depilim", 17], ["Pastërti", 13], ["Ambient i rehatshëm", 8], ["Staf i sjellshëm", 7], ["Kujdes i veçantë", 4]] as [string, number][] },
    gallery: { eyebrow: "Galeria", title: "Momente kujdesi.", alts: ["Manikyr", "Peshqirë dhe tulipanë", "Maskë fytyre", "Trajtim fytyre", "Larje flokësh", "Vaj kozmetik"] },
    faq: { eyebrow: "Pyetje", title: "Pyetjet më të shpeshta.", items: [["Cili është orari?", "E hënë – e shtunë 08:00–20:00. Të dielën jemi mbyllur."], ["Ku ndodheni?", "Në rrugën UÇK, nr. 6, Prishtinë."], ["Si rezervoj termin?", "Na telefononi në +383 44 744 961."], ["Sa kushton depilimi?", "Çmimi varet nga zona. Na telefononi për informacion."], ["Sa zgjat depilimi?", "Klientet e përshkruajnë procesin si të shpejtë. Kohëzgjatja varet nga zona; pyesni me telefon."]] as [string, string][] },
    contact: { eyebrow: "Kontakti", title: "Rezervoni terminin tuaj." },
  },
  en: {
    ...COMMON.en,
    title: "Pranvera&Fizza | Beauty Salon in Prishtina",
    nav: [["services", "Services"], ["reviews", "Reviews"], ["gallery", "Gallery"], ["faq", "FAQ"], ["contact", "Contact"]] as [string, string][],
    hero: { eyebrow: "Beauty salon · Prishtina", title: "Golden hands,", titleAccent: "special care.", sub: "Waxing and beauty care in a clean, comfortable space. Rated 5.0 from 96 reviews. Monday – Saturday, 08:00–20:00.", imgAlt: "Calm spa interior (illustrative photo)", card: { label: "Monday – Saturday", value: "08:00 – 20:00", sub: "Early opening" } },
    stats: [["5.0★", "Google rating"], ["96", "Reviews, all 5★"], ["17", "Mentions: waxing"], ["13", "Mentions: cleanliness"]] as [string, string][],
    services: { eyebrow: "Services", title: "Care you can feel.", sub: "The services clients mention most often in reviews.", ask: "Ask about this", items: [["Waxing", "The most mentioned service: quick and careful.", "Relaxing treatment (illustrative photo)"], ["Hair removal", "Hair removal with a professional approach.", "Facial treatment (illustrative photo)"], ["Special care", "Clients mention the special care they receive.", "Beauty treatment (illustrative photo)"], ["Clean space", "Cleanliness is one of the most mentioned topics.", "Care product (illustrative photo)"]] as [string, string, string][], note: "Services proposed from public Google reviews; to be confirmed by the owner." },
    about: { eyebrow: "About", title: "Warm staff, comfortable space.", p: "Across 96 reviews, all five stars, Pranvera&Fizza clients most often mention the friendly staff, waxing, cleanliness and the comfortable atmosphere.", points: ["Friendly, kind staff", "Cleanliness", "Quick process", "Comfortable atmosphere"], imgAlt: "Towels and tulips in a spa (illustrative photo)" },
    reviews: { eyebrow: "Reviews", title: "96 reviews. All 5 stars.", themes: [["Friendly staff", 23], ["Waxing", 17], ["Cleanliness", 13], ["Comfortable atmosphere", 8], ["Kind staff", 7], ["Special care", 4]] as [string, number][] },
    gallery: { eyebrow: "Gallery", title: "Moments of care.", alts: ["Manicure", "Towels and tulips", "Face mask", "Facial treatment", "Hair wash", "Cosmetic oil"] },
    faq: { eyebrow: "FAQ", title: "Frequently asked questions.", items: [["What are your hours?", "Monday – Saturday 08:00–20:00. Closed on Sunday."], ["Where are you?", "At UÇK street no. 6, Prishtina."], ["How do I book?", "Call us on +383 44 744 961."], ["How much is waxing?", "It depends on the area. Call us for information."], ["How long does waxing take?", "Clients describe it as quick. It depends on the area; ask us by phone."]] as [string, string][] },
    contact: { eyebrow: "Contact", title: "Book your appointment." },
  },
}

export const CHAT = {
  emoji: "🌸",
  sq: { title: "Asistenti i Pranvera&Fizza", hello: "Përshëndetje! 👋 Jam asistenti virtual i Pranvera&Fizza. Si mund t’ju ndihmoj?", chips: ["A jeni hapur tani?", "Orari", "Ku ndodheni?", "Shërbimet", "Çmimet", "Rezervo termin"] },
  en: { title: "Pranvera&Fizza Assistant", hello: "Hi! 👋 I'm Pranvera&Fizza's virtual assistant. How can I help?", chips: ["Are you open now?", "Opening hours", "Where are you?", "Services", "Prices", "Book an appointment"] },
}

export const CHAT_INTENTS: Intent[] = [
  { re: /depil|wax|qime|hair removal|epil/, sq: "Po, depilimi është shërbimi ynë më i kërkuar dhe klientet e përshkruajnë si të shpejtë. Telefononi për termin dhe çmim.", en: "Yes, waxing is our most requested service, and clients describe it as quick. Call us to book and for prices.", actions: ['call'] },
  { re: /pastert|higjien|clean|hygien/, sq: "Pastërtia është një nga gjërat që klientet tona përmendin më shpesh. ✨", en: "Cleanliness is one of the things our clients mention most. ✨" },
]
