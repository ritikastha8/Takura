import catConstruction from "@/assets/cat-construction.jpg";
import catManufacturing from "@/assets/cat-manufacturing.jpg";
import catOilGas from "@/assets/cat-oilgas.jpg";
import catTransport from "@/assets/cat-transport.jpg";
import catFacilities from "@/assets/cat-facilities.jpg";
import catHealthcare from "@/assets/cat-healthcare.jpg";
import catHospitality from "@/assets/cat-hospitality.jpg";
import catFinance from "@/assets/cat-finance.jpg";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "What We Do", href: "/services" },
  { label: "Recruitment Process", href: "/process" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

export const CONTACT = {
  address: "Talchhikhel-15, Lalitpur, Nepal",
  phones: ["+977 1 4529674", "+977 1 4529675"],
  whatsapp: "+977 9851075571",
  whatsappHref: "https://wa.me/9779851075571",
  email: "info@takuraoverseas.com.np",
  website: "www.takuraoverseas.com.np",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Talchhikhel-15%2C%20Lalitpur%2C%20Nepal",
  licence: "1538/078/79",
};

export const CATEGORIES = [
  { name: "Construction", image: catConstruction, alt: "Construction workers reviewing site plans" },
  { name: "Manufacturing", image: catManufacturing, alt: "Technicians on a modern manufacturing floor" },
  { name: "Oil & Gas Industries", image: catOilGas, alt: "Engineer overlooking an oil and gas refinery" },
  { name: "Transportation", image: catTransport, alt: "Professional driver beside a logistics fleet" },
  { name: "Facilities Management", image: catFacilities, alt: "Facilities team maintaining an office lobby" },
  { name: "Healthcare", image: catHealthcare, alt: "Healthcare professionals in a hospital corridor" },
  { name: "Hospitality Sector", image: catHospitality, alt: "Hotel reception staff welcoming guests" },
  { name: "Finance & Education", image: catFinance, alt: "Business professionals in a finance meeting" },
];

export const STEPS: { title: string; detail: string }[] = [
  { title: "Client Approach", detail: "We study your manpower requirement, timelines and budget before anything else." },
  { title: "Kickoff Meeting", detail: "Roles, salary structures, contract terms and mobilisation plans are agreed in writing." },
  { title: "Demand Letter Attestation", detail: "Demand letter, power of attorney and agreement attested through the concerned embassy." },
  { title: "Releasing Newspaper", detail: "Public advertisement published as required by the Department of Foreign Employment." },
  { title: "Sourcing from Data Bank", detail: "Our verified candidate database is filtered against your trade and experience criteria." },
  { title: "Screening of Applicants", detail: "Documents, experience and references of every shortlisted applicant are validated." },
  { title: "Interview Procedure", detail: "In-person or virtual interviews arranged with your panel at our Lalitpur office." },
  { title: "Practical Trade Test", detail: "Hands-on skill tests conducted at accredited trade testing centres." },
  { title: "Initial Orientation", detail: "Selected candidates complete pre-departure orientation on culture, safety and law." },
  { title: "Medical Checkup", detail: "GAMCA/approved medical centres certify each candidate's fitness for deployment." },
  { title: "Visa Stamp Processing", detail: "Visa applications submitted, tracked and stamped with full documentation control." },
  { title: "Immigration Clearance", detail: "Labour approval, insurance, welfare fund and immigration paperwork completed." },
  { title: "Departure of Candidates", detail: "Ticketing, briefing and airport assistance right up to boarding." },
  { title: "Candidate Assessment Form", detail: "Post-arrival feedback loop so performance and retention stay measurable." },
];

export const CORE_VALUES = [
  {
    title: "Integrity & Transparency",
    body: "We hold the highest ethical standards in every placement - no hidden fees, no false promises, fully compliant recruitment.",
  },
  {
    title: "Empowerment & Growth",
    body: "We upskill Nepali talent through structured training so workers step into global roles ready to perform.",
  },
  {
    title: "Reliability & Excellence",
    body: "Disciplined operations, documented processes and measurable outcomes that deliver long-term value to employers.",
  },
];

export const CLIENT_LOGOS = [
  "Qatar Airways",
  "McDonald's",
  "Unilever",
  "Ajinomoto",
  "Marriott",
  "Holiday Inn",
  "Crowne Plaza",
  "Tata",
  "Almarai",
  "Hilton",
  "Landmark Group",
  "Al Futtaim",
];

export const COUNTRIES = [
  {
    country: "Saudi Arabia",
    flag: "🇸🇦",
    clients: [
      "Almarai Company",
      "Al Bawani Contracting",
      "Nesma & Partners",
      "Saudi Binladin Group",
      "Marriott Riyadh",
      "Al Fanar Facility Management",
      "Abdul Latif Jameel",
    ],
  },
  {
    country: "Qatar",
    flag: "🇶🇦",
    clients: [
      "Qatar Airways",
      "Crowne Plaza Doha",
      "Holiday Inn Doha",
      "QDVC Construction",
      "Al Jaber Engineering",
      "Doha Facilities Management",
    ],
  },
  {
    country: "Bahrain",
    flag: "🇧🇭",
    clients: [
      "McDonald's Bahrain",
      "Gulf Hotels Group",
      "Almoayyed Contracting",
      "Bahrain Facility Services",
      "Nass Corporation",
    ],
  },
  {
    country: "United Arab Emirates",
    flag: "🇦🇪",
    clients: [
      "Marriott International UAE",
      "Emirates Facilities Management",
      "Al Futtaim Group",
      "Landmark Group",
      "Dubai Contracting Company",
      "Unilever Gulf",
    ],
  },
  {
    country: "Malaysia",
    flag: "🇲🇾",
    clients: [
      "Ajinomoto Malaysia",
      "Top Glove Corporation",
      "Sunway Construction",
      "Genting Hospitality",
      "Kossan Rubber Industries",
    ],
  },
  {
    country: "Kuwait",
    flag: "🇰🇼",
    clients: [
      "Kuwait Oil Field Services",
      "Alghanim Industries",
      "Kharafi National",
      "Crowne Plaza Kuwait",
      "Agility Logistics",
    ],
  },
];

export const SISTER_CONCERNS = [
  {
    name: "Vintage Dé Home Restaurant",
    initials: "VD",
    body: "A multi-cuisine fine dining destination with a full-service bar and coffee shop in the heart of the valley.",
  },
  {
    name: "Lhotse Thakali & Sekuwa",
    initials: "LT",
    body: "Authentic Nepali Thakali thali sets and charcoal-grilled sekuwa specialities served in a warm traditional setting.",
  },
  {
    name: "Vintage Hub Private Limited",
    initials: "VH",
    body: "A hospitality and lifestyle company managing our portfolio of premium restaurant and café brands.",
  },
  {
    name: "Himalayan Java Coffee - Kumaripati",
    initials: "HJ",
    body: "Franchise partner outlet of Nepal's leading premium café brand, serving specialty single-origin coffee.",
  },
  {
    name: "Himalayan Java Coffee - Kamaladi / Skywalk Tower",
    initials: "HJ",
    body: "A modern café experience in central Kathmandu, built for meetings, remote work and everyday coffee rituals.",
  },
];
