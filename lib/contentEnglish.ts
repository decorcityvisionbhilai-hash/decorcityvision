// English for the Hinglish *content* — i.e. text that comes from Sanity (or
// its lib/data.ts fallback) rather than from the components themselves, whose
// text lives in lib/i18n.ts.
//
// Resolution order for a field `x` in English mode (see toEnglish below):
//   1. the document's `xEn` field, when filled in Studio
//   2. a translation from the map below, when the text is one we know
//   3. the original text (most CMS text — names, tags, reviews — is already English)
//
// So: after changing Hinglish text in Studio, fill in its "(English)" field
// too, otherwise the English site shows the new Hinglish text.

const KNOWN: Record<string, string> = {
  // Hero
  "Ghar Ho To": "Homes Done",
  "Aisa.": "Right.",
  "Scroll Karke Kaam Dekhein": "Scroll to See Our Work",
  "Ab Trivandrum, Kerala Mein Bhi Open": "Now Open in Trivandrum, Kerala",
  "Bhilai, Durg, Rajnandgaon aur Raipur mein 500+ ghar aur office — khud aankhon se dekhiye.":
    "500+ homes and offices across Bhilai, Durg, Rajnandgaon and Raipur — see them for yourself.",
  "Hamara Kaam Dekhein": "See Our Work",
  "WhatsApp Karein": "WhatsApp Us",

  // Contact
  "Roz Khula": "Open Daily",

  // Differentiators
  "3D Mein Dekhiye, Pehle Hi": "See It in 3D First",
  "Kaam shuru hone se pehle, poora design 3D mein dekhein — site, floor aur elevation, sab kuch precise planning ke saath.":
    "See the entire design in 3D before work begins — site, floor and elevation, all precisely planned.",
  "Har Inch Ka Sahi Upyog": "Every Inch Used Well",
  "Aapke room ki exact dimensions ke hisaab se space planning — kuch bhi waste nahi, sab kuch intentional.":
    "Space planning based on your room's exact dimensions — nothing wasted, everything intentional.",
  "Har Stage Par Transparency": "Transparency at Every Stage",
  "Design se lekar handover tak, har stage ki jaankari aapke saath share hoti hai — koi surprise nahi, sirf clarity.":
    "From design to handover, we keep you informed at every stage — no surprises, only clarity.",
  "Cooperative Aur Dedicated Team": "Cooperative and Dedicated Team",
  "Hamari team khud site pe involved rehti hai — cooperative staff, custom design, aur aapke ghar jaisa hi apnapan.":
    "Our team is personally involved on site — cooperative staff, custom design, and the warmth of your own home.",

  // Services (homepage)
  "Ghar ya office ka poora interior — sofa se lekar ceiling tak, ek hi jagah.":
    "Complete interiors for your home or office — from sofa to ceiling, all in one place.",
  "Jagah ke hisaab se design ki gayi kitchen — sundar bhi, kaam ki bhi.":
    "A kitchen designed around your space — as practical as it is beautiful.",
  "Pipeline, tap aur bathroom fitting — sab plumbing kaam ek jagah.":
    "Pipelines, taps and bathroom fittings — all plumbing work in one place.",
  "Ghar ki lighting design aur wiring — dono ka poora dhyaan.":
    "Lighting design and wiring for your home — both handled with full care.",
  "Purane ghar ko naya look — painting aur renovation ke saath.":
    "A fresh look for your old home — with painting and renovation.",
  "Ghar aake dekhenge, sahi salaah denge — bilkul free mein.":
    "We'll visit your home and give you the right advice — completely free.",

  // FAQs
  "Kya consultation sach mein free hai?": "Is the consultation really free?",
  "Haan, bilkul. Hum aapke site pe aake dekhte hain aur sahi salaah dete hain — koi charge nahi, koi obligation nahi.":
    "Yes, absolutely. We visit your site, take a look and give you the right advice — no charge, no obligation.",
  "Interior design ke kaam mein kitna time lagta hai?": "How long does interior design work take?",
  "Ye project ke size par depend karta hai — ek modular kitchen kuch hafton mein ho jaati hai, poore ghar ke interior mein 6–10 hafte lag sakte hain. Exact timeline free consultation mein confirm karte hain.":
    "It depends on the size of the project — a modular kitchen is done in a few weeks, while a full home interior can take 6–10 weeks. We confirm the exact timeline during the free consultation.",
  "Kya kaam shuru hone se pehle 3D design dikhaya jaata hai?":
    "Will I see a 3D design before work begins?",
  "Haan — kaam shuru hone se pehle aapko poora design 3D mein dikhaya jaata hai, taaki final result mein koi surprise na ho.":
    "Yes — we show you the entire design in 3D before work begins, so there are no surprises in the final result.",
  "Kya aap Bhilai ke bahar bhi kaam karte hain?": "Do you work outside Bhilai too?",
  "Haan. Bhilai studio se hum Durg, Rajnandgaon aur Raipur mein kaam karte hain, aur ab Vellaikadavu, Trivandrum (Kerala) mein bhi hamara studio open hai.":
    "Yes. From our Bhilai studio we work in Durg, Rajnandgaon and Raipur, and our studio at Vellaikadavu, Trivandrum (Kerala) is now open too.",
  "Interior design ke alawa aur konsi services milti hain?":
    "What services do you offer besides interior design?",
  "False ceiling, plumbing, electrical, painting, civil work aur decor — sab kuch ek hi team se milta hai. Poori list humari Services page par dekh sakte hain.":
    "False ceilings, plumbing, electrical, painting, civil work and decor — all from one team. You can see the full list on our Services page.",
  "Budget kam ho to bhi kaam ho sakta hai?": "Can you work with a small budget?",
  "Bilkul. Hum har budget ke hisaab se kaam karte hain — ek room ke chhote kaam se lekar poore ghar ke renovation tak.":
    "Absolutely. We work with every budget — from a small job in one room to a full home renovation.",

  // Process
  "Hum aapke site pe aake aapki zaroorat aur budget samajhte hain — bilkul free.":
    "We visit your site to understand your needs and budget — completely free.",
  "Kaam shuru hone se pehle poora design 3D mein dekhein — koi guesswork nahi.":
    "See the entire design in 3D before work begins — no guesswork.",
  "Hamari team poora kaam sambhalti hai — design se lekar material tak, sab ek jagah.":
    "Our team handles everything — from design to materials, all in one place.",
  "Apne naye space mein shift karein — time par, jaisa promise kiya gaya tha.":
    "Move into your new space — on time, just as promised.",

  // Job openings (scripts/seed-job-openings.mjs)
  "Client requirements se lekar final design tak — space planning, material selection aur mood boards par kaam karenge.":
    "Work on everything from client requirements to the final design — space planning, material selection and mood boards.",
  "Interior Design mein diploma/degree ya equivalent experience":
    "Diploma/degree in Interior Design or equivalent experience",
  "AutoCAD aur SketchUp ya similar design software": "AutoCAD and SketchUp or similar design software",
  "Client ke saath directly baat karne mein comfortable": "Comfortable speaking directly with clients",
  "1-3 saal ka relevant experience preferred": "1-3 years of relevant experience preferred",
  "Design team ke saath milkar photorealistic 3D renders banayenge — clients ko unka final ghar dikhane ke liye.":
    "Work with the design team to create photorealistic 3D renders that show clients their finished home.",
  "3ds Max / SketchUp + V-Ray ya Corona render experience":
    "3ds Max / SketchUp + V-Ray or Corona render experience",
  "Lighting aur material texturing ki achi samajh": "Good understanding of lighting and material texturing",
  "Deadlines ke saath kaam karne ki capability": "Ability to work to deadlines",
  "Site par daily execution ka poora dhyaan — quality, timeline aur karigar coordination sambhalenge.":
    "Take charge of daily execution on site — quality, timelines and coordination with craftsmen.",
  "Civil/Interior site execution ka hands-on experience":
    "Hands-on experience in civil/interior site execution",
  "Material aur labour coordination ka experience": "Experience coordinating materials and labour",
  "Bhilai/Durg/Rajnandgaon ke sites par travel karne ke liye ready":
    "Willing to travel to sites in Bhilai/Durg/Rajnandgaon",
  "Naye leads ko handle karenge — site visits schedule karna, consultation dena aur client relationship maintain karna.":
    "Handle new leads — scheduling site visits, giving consultations and maintaining client relationships.",
  "Achi communication skills — Hindi aur English dono mein":
    "Good communication skills in both Hindi and English",
  "Sales ya client-facing role ka experience preferred":
    "Experience in sales or a client-facing role preferred",
  "Two-wheeler aur valid license (site visits ke liye)":
    "Two-wheeler and a valid license (for site visits)",
};

function isFilled(value: unknown): boolean {
  if (Array.isArray(value)) return value.length > 0;
  return typeof value === "string" ? value.trim() !== "" : value !== null && value !== undefined;
}

/** Returns a copy of `value` with every text field resolved to English. */
export function toEnglish<T>(value: T): T {
  if (typeof value === "string") return (KNOWN[value.trim()] ?? value) as T;
  if (Array.isArray(value)) return value.map(toEnglish) as T;
  if (typeof value !== "object" || value === null) return value;

  const source = value as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(source)) {
    const english = source[`${key}En`];
    result[key] = isFilled(english) ? english : toEnglish(source[key]);
  }
  return result as T;
}
