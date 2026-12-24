// Two languages, decided purely by URL: English (primary) lives at "/", and
// Hinglish at "/hinglish". Every page stays statically generated, each
// language is shareable/indexable, and there is no flash of the wrong one.

export type Lang = "en" | "hi";

export const HINGLISH_PREFIX = "/hinglish";

/** BCP 47 tags — "hi-Latn" is Hindi written in Latin script. */
export const htmlLang: Record<Lang, string> = { en: "en", hi: "hi-Latn" };

/** Adds the language prefix to a site path: ("/services", "hi") → "/hinglish/services". */
export function localePath(path: string, lang: Lang): string {
  if (lang === "en") return path;
  if (path === "/") return HINGLISH_PREFIX;
  return path.startsWith("/#") ? `${HINGLISH_PREFIX}${path.slice(1)}` : `${HINGLISH_PREFIX}${path}`;
}

/** canonical + hreflang alternates for a page that exists in both languages. */
export function localeAlternates(path: string, lang: Lang) {
  return {
    canonical: localePath(path, lang),
    languages: {
      en: path,
      "hi-Latn": localePath(path, "hi"),
      "x-default": path,
    },
  };
}

const en = {
  nav: {
    label: "Main navigation",
    home: "Home",
    about: "About",
    services: "Services",
    portfolio: "Portfolio",
    careers: "Careers",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  meta: {
    home: {
      title: "Interior Designer in Bhilai, Raipur & Trivandrum | Decorcity Vision",
      description:
        "Decorcity Vision — interior designer, furniture manufacturer and modular kitchen dealer in Bhilai, Durg, Rajnandgaon, Raipur and Trivandrum, Kerala. 500+ homes and offices done.",
    },
    services: {
      title: "Interior, Modular Kitchen & False Ceiling Services | Decorcity Vision",
      description:
        "Every Decorcity Vision service — interior design, false ceiling, furniture, renovation, civil, paint, windows, railing and decor — in Bhilai, Durg, Rajnandgaon, Raipur and Trivandrum.",
    },
    portfolio: {
      title: "Interior Design Portfolio — Home & Office | Decorcity Vision",
      description:
        "All completed interior design, furniture and renovation projects by Decorcity Vision — from Bhilai, Durg, Rajnandgaon and Raipur to Kerala, in one place.",
    },
    careers: {
      title: "Careers — Decorcity Vision",
      description:
        "Build your career with Decorcity Vision — design, site execution, sales and project management roles in Bhilai. Send your resume by email or WhatsApp.",
    },
  },
  common: { whatsapp: "WhatsApp Us", nowOpen: "Now Open" },
  about: {
    eyebrow: "About Us",
    lead: "Since 2011,",
    accent: "One Mission.",
    body: "Since 2011, Decorcity Vision has been turning homes and offices across Bhilai, Durg, Rajnandgaon and Raipur into smart, beautiful spaces. Our team is personally involved on site in every project — from the first 3D design to the final handover — so nothing gets lost between your vision and the finished room.",
    warranty: "10-Year Warranty",
    cta: "See Our Work",
    callAnytime: "call us anytime",
    experience: "Years of Experience",
  },
  services: {
    eyebrow: "Our Services",
    lead: "Not Just Design,",
    accent: "The Complete Job.",
    body: "Interior design along with plumbing, lighting and every household job — all in one place, from one team.",
    all: "View All Services",
    ask: "Ask About a Service",
  },
  differentiators: {
    eyebrow: "Why People Choose Us",
    lead: "Not Just Design,",
    accent: "Trust.",
    cta: "Talk to Us",
  },
  gallery: {
    eyebrow: "Photo Gallery",
    lead: "See It All",
    accent: "in One Click",
    all: "All",
    kerala: "Kerala Work",
    hint: "Click on a photo to view it larger",
    cta: "I Want Work Like This",
    close: "Close",
    prev: "Previous",
    next: "Next",
  },
  projects: {
    eyebrow: "Our Projects",
    lead: "Every Project,",
    accent: "The Full Story.",
    body: "Swipe through the photos and see what work was done — interior, plumbing, lighting or renovation. From Bhilai to Kerala.",
    all: "View All Projects",
    photoAlt: "Project photo",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
  },
  kerala: {
    lead: "After Bhilai,",
    accent: "Now in Kerala Too.",
    body: "The same trust, the same quality — our studio at Vellaikadavu, Trivandrum is now open.",
    cta: "Plan Your Kerala Home",
    more: "See Trivandrum Studio",
    workEyebrow: "Recently completed in Trivandrum",
    workAll: "See All Kerala Work",
  },
  testimonials: {
    eyebrow: "What People Say",
    lead: "Real People,",
    accent: "Real Reviews.",
    cta: "Give Us a Chance Too",
  },
  team: {
    eyebrow: "Our Team",
    lead: "The People",
    accent: "Behind the Work.",
    body: "From design to site — a dedicated team takes full care of your project at every stage.",
    cta: "Talk to Our Team",
  },
  process: {
    eyebrow: "How We Work",
    lead: "Our",
    accent: "Process.",
    cta: "Start Your Project",
  },
  faq: { eyebrow: "FAQs", lead: "Your", accent: "Questions.", cta: "Ask Another Question" },
  banner: {
    lead: "Serving Bhilai, Durg, Rajnandgaon and Raipur Since 2011,",
    accent: "With Trust.",
    body: "Our team is personally involved on site — cooperative staff, custom design, and transparency at every stage.",
  },
  youtube: {
    eyebrow: "Our Work on Video",
    lead: "Site Visits,",
    accent: "See Them Live.",
    body: "See for yourself how work happens on site, on our YouTube channel.",
    cta: "Watch on YouTube",
  },
  inquiry: {
    eyebrow: "Free Consultation",
    lead: "Send Us",
    accent: "Your Question.",
    body: "Fill in the form and we'll reply right away on WhatsApp.",
    areas: "Service available across Bhilai, Durg, Rajnandgaon, Raipur and Trivandrum.",
    name: "Your Name",
    namePlaceholder: "Enter your name",
    phone: "Phone Number",
    phonePlaceholder: "10 digit number",
    service: "Which Service Do You Need?",
    generalServices: "General Services",
    budget: "Your Budget",
    budgetAria: "Choose your budget",
    message: "Message (optional)",
    messagePlaceholder: "Anything else you'd like to tell us",
    submit: "Send on WhatsApp",
    call: "Call Directly",
    whatsappText: (f: InquiryFields) =>
      [
        `Hello, my name is ${f.name}.`,
        `I would like information about ${f.service}.`,
        `My budget is around ${f.budget}.`,
        f.message && `Message: ${f.message}`,
        `My number: ${f.phone}`,
      ]
        .filter(Boolean)
        .join(" "),
  },
  sticky: { whatsappAria: "WhatsApp Us", call: "Call Us", work: "See Work" },
  servicesPage: {
    eyebrow: "Our Services",
    lead: "Complete",
    accent: "Service List.",
    body: "From false ceilings to decor — every job for your home or office, from one team.",
    cta: "Tell Us What You Need",
  },
  portfolioPage: {
    eyebrow: "Our Portfolio",
    lead: "Full",
    accent: "Portfolio.",
    body: "Every photo, every project — interior, plumbing, lighting or renovation, from Bhilai to Kerala.",
  },
  studio: {
    title: (name: string) => `Our ${name} Studio`,
    mapTitle: (name: string) => `Decorcity Vision — ${name} studio on Google Maps`,
    directions: "Get Directions",
  },
  cityPage: {
    consult: "Book a Free Consultation",
    areas: (city: string) => `Areas We Cover in ${city}`,
    areasNote: "Don't see your area? Message us and we'll let you know.",
    otherCities: "We also work in",
    nearestStudio: "Your Nearest Studio: Bhilai",
  },
  careersPage: {
    eyebrow: "Careers",
    lead: "Join",
    accent: "Our Team.",
    body: "From design to site execution — Decorcity Vision offers you both growth and real experience.",
  },
  careers: {
    whyEyebrow: "Why Join Us",
    whyLead: "Grow",
    whyAccent: "With Us.",
    perks: [
      {
        title: "Real Projects, Real Impact",
        description: "Work on live client projects from day one — not just training, but real experience.",
      },
      {
        title: "3D Design & Site Skills",
        description: "From design software to site execution — learn both sides hands-on.",
      },
      {
        title: "Small, Close-Knit Team",
        description: "Every voice is heard — none of the bureaucracy of a big corporate setup.",
      },
      {
        title: "Fair Pay, On Time",
        description: "Timely salary and room to grow — people who do good work are valued for it.",
      },
    ],
    openEyebrow: "Open Positions",
    openLead: "Now",
    openAccent: "Hiring.",
    noneTitle: "There are no specific openings right now.",
    noneBody:
      "But we're always open to meeting talented people — send us your resume, and you'll be the first we contact when a role opens up.",
    sendResume: "Send Your Resume",
    apply: "Apply Now",
    howEyebrow: "How to Apply",
    howLead: "Easy",
    howAccent: "4 Steps.",
    steps: [
      {
        title: "Send Your Resume",
        description: "Use the buttons below to send your resume by email or WhatsApp.",
      },
      {
        title: "We Review It",
        description: "Our team looks at your profile and matches it to a role.",
      },
      {
        title: "Let's Talk",
        description: "If there's a match, we call or meet in person — no lengthy process.",
      },
      {
        title: "Join Us",
        description: "Once the offer is finalized, you become part of the team.",
      },
    ],
    sendEmail: "Send by Email",
    sendWhatsapp: "Send on WhatsApp",
    mailBody: (job?: string) =>
      job
        ? `Hello,\n\nI would like to apply for the "${job}" role. I have attached my resume.\n\nThank you.`
        : `Hello,\n\nI would like to work with Decorcity Vision. I have attached my resume.\n\nThank you.`,
  },
};

type InquiryFields = {
  name: string;
  service: string;
  budget: string;
  message: string;
  phone: string;
};

export type Dictionary = typeof en;

const hi: Dictionary = {
  nav: {
    label: "Main navigation",
    home: "Home",
    about: "Hamare Baare Mein",
    services: "Services",
    portfolio: "Portfolio",
    careers: "Careers",
    contact: "Sampark Karein",
    openMenu: "Menu Kholein",
    closeMenu: "Menu Band Karein",
    language: "Bhasha",
  },
  meta: {
    home: {
      title: "Decorcity Vision — Dekhiye Humara Kaam",
      description:
        "Decorcity Vision — interior designer, furniture manufacturer aur modular kitchen dealer, Bhilai, Durg, Rajnandgaon, Raipur & Kerala mein. 500+ ghar aur office ka kaam, photo aur video ke saath.",
    },
    services: {
      title: "Poori Service List — Decorcity Vision",
      description:
        "Decorcity Vision ke sabhi services — interior design, false ceiling, furniture, renovation, civil, paint, windows, railing aur decor — Bhilai, Durg, Rajnandgaon aur Raipur mein.",
    },
    portfolio: {
      title: "Poora Portfolio — Decorcity Vision",
      description:
        "Decorcity Vision ke sabhi completed interior design, furniture aur renovation projects — Bhilai, Durg, Rajnandgaon, Raipur se Kerala tak, ek hi jagah.",
    },
    careers: {
      title: "Careers — Decorcity Vision",
      description:
        "Decorcity Vision ke saath career banayein — design, site execution, sales aur project management roles Bhilai mein. Apna resume email ya WhatsApp par bhejein.",
    },
  },
  common: { whatsapp: "WhatsApp Karein", nowOpen: "Now Open" },
  about: {
    eyebrow: "Hamare Baare Mein",
    lead: "2011 Se,",
    accent: "Ek Hi Mission.",
    body: "2011 se Decorcity Vision, Bhilai, Durg, Rajnandgaon aur Raipur ke ghar aur offices ko smart aur khoobsurat spaces mein badal raha hai. Hamari team har project mein khud site pe involved rehti hai — pehle 3D design se lekar final handover tak — taaki aapki vision aur finished room ke beech kuch miss na ho.",
    warranty: "10-Year Warranty",
    cta: "Hamara Kaam Dekhein",
    callAnytime: "kabhi bhi call karein",
    experience: "Years of Experience",
  },
  services: {
    eyebrow: "Hamari Services",
    lead: "Sirf Design Nahi,",
    accent: "Poora Kaam.",
    body: "Interior design ke saath plumbing, lighting aur har household kaam — sab ek hi jagah, ek hi team se.",
    all: "Poori Service List Dekhein",
    ask: "Apni Service Puchein",
  },
  differentiators: {
    eyebrow: "Log Humein Kyun Chunte Hain",
    lead: "Sirf Design Nahi,",
    accent: "Bharosa.",
    cta: "Hamse Baat Karein",
  },
  gallery: {
    eyebrow: "Photo Gallery",
    lead: "Ek Click Mein",
    accent: "Sab Dekhein",
    all: "All",
    kerala: "Kerala Ka Kaam",
    hint: "Photo pe click karein, bada karke dekhein",
    cta: "Aisa Hi Kaam Chahiye",
    close: "Band Karein",
    prev: "Pichla",
    next: "Agla",
  },
  projects: {
    eyebrow: "Hamare Projects",
    lead: "Har Project Ki,",
    accent: "Poori Kahani.",
    body: "Photos ghumaake dekhein aur jaanein kaunsa kaam kiya gaya — interior, plumbing, lighting ya renovation. Bhilai se Kerala tak.",
    all: "Sabhi Projects Dekhein",
    photoAlt: "Project photo",
    prevPhoto: "Pichli Photo",
    nextPhoto: "Agli Photo",
  },
  kerala: {
    lead: "Bhilai Ke Baad,",
    accent: "Ab Kerala Mein Bhi.",
    body: "Wahi bharosa, wahi kaam — Vellaikadavu, Trivandrum mein hamara studio ab open hai.",
    cta: "Kerala Mein Kaam Shuru Karein",
    more: "Trivandrum Studio Dekhein",
    workEyebrow: "Trivandrum Mein Haal Ka Kaam",
    workAll: "Kerala Ka Saara Kaam Dekhein",
  },
  testimonials: {
    eyebrow: "Log Kya Kehte Hain",
    lead: "Real Log,",
    accent: "Real Reviews.",
    cta: "Hume Bhi Mauka Dein",
  },
  team: {
    eyebrow: "Hamari Team",
    lead: "Log Jo",
    accent: "Kaam Karte Hain.",
    body: "Design se lekar site tak — har stage par ek dedicated team aapke project ka poora dhyaan rakhti hai.",
    cta: "Hamari Team Se Baat Karein",
  },
  process: {
    eyebrow: "Kaise Kaam Karte Hain",
    lead: "Humara",
    accent: "Process.",
    cta: "Apna Project Shuru Karein",
  },
  faq: { eyebrow: "FAQs", lead: "Aapke", accent: "Sawaal.", cta: "Aur Sawaal Poochein" },
  banner: {
    lead: "2011 Se Bhilai, Durg, Rajnandgaon Aur Raipur Mein,",
    accent: "Bharose Ke Saath.",
    body: "Hamari team khud site pe involved rehti hai — cooperative staff, custom design, aur transparency har stage par.",
  },
  youtube: {
    eyebrow: "Kaam Ki Video",
    lead: "Site Visits,",
    accent: "Dekhiye Live.",
    body: "Site pe kaam kaisa hota hai — khud dekhiye, humare YouTube channel par.",
    cta: "YouTube Par Dekhein",
  },
  inquiry: {
    eyebrow: "Free Consultation",
    lead: "Apna Sawaal,",
    accent: "Humein Bhejein.",
    body: "Form bharein, hum WhatsApp par turant reply karenge.",
    areas: "Bhilai, Durg, Rajnandgaon, Raipur aur Trivandrum — sabhi jagah service available.",
    name: "Aapka Naam",
    namePlaceholder: "Naam likhein",
    phone: "Phone Number",
    phonePlaceholder: "10 digit number",
    service: "Kaunsi Service Chahiye",
    generalServices: "General Services",
    budget: "Aapka Budget",
    budgetAria: "Apna budget chunein",
    message: "Message (optional)",
    messagePlaceholder: "Kuch aur batana ho to yahan likhein",
    submit: "WhatsApp Par Bhejein",
    call: "Seedha Call Karein",
    whatsappText: (f) =>
      [
        `Namaste, mera naam ${f.name} hai.`,
        `Mujhe ${f.service} ke baare mein jaankari chahiye.`,
        `Mera budget lagbhag ${f.budget} hai.`,
        f.message && `Message: ${f.message}`,
        `Mera number: ${f.phone}`,
      ]
        .filter(Boolean)
        .join(" "),
  },
  sticky: { whatsappAria: "WhatsApp Karein", call: "Call Karein", work: "Kaam Dekhein" },
  servicesPage: {
    eyebrow: "Hamari Services",
    lead: "Poori",
    accent: "Service List.",
    body: "False ceiling se lekar decor tak — ghar ya office ka har kaam, ek hi team se.",
    cta: "Apni Zaroorat Batayein",
  },
  portfolioPage: {
    eyebrow: "Hamara Portfolio",
    lead: "Poora",
    accent: "Portfolio.",
    body: "Har photo, har project — interior, plumbing, lighting ya renovation, Bhilai se Kerala tak.",
  },
  studio: {
    title: (name) => `Hamara ${name} Studio`,
    mapTitle: (name) => `Decorcity Vision — Google Maps par ${name} studio`,
    directions: "Directions Lein",
  },
  cityPage: {
    consult: "Free Consultation Book Karein",
    areas: (city) => `${city} Mein Hamare Service Areas`,
    areasNote: "Aapka area list mein nahi hai? Message karein, hum bata denge.",
    otherCities: "Hum yahan bhi kaam karte hain",
    nearestStudio: "Sabse Paas Ka Studio: Bhilai",
  },
  careersPage: {
    eyebrow: "Careers",
    lead: "Hamari Team",
    accent: "Join Karein.",
    body: "Design se lekar site execution tak — Decorcity Vision mein aapke liye growth aur real experience, dono hain.",
  },
  careers: {
    whyEyebrow: "Kyun Join Karein",
    whyLead: "Hamare Saath,",
    whyAccent: "Grow Karein.",
    perks: [
      {
        title: "Real Projects, Real Impact",
        description: "Din 1 se hi live client projects par kaam — sirf training nahi, asli experience.",
      },
      {
        title: "3D Design & Site Skills",
        description: "Design software se lekar site execution tak — dono taraf ka hands-on kaam seekhein.",
      },
      {
        title: "Chhota, Close-Knit Team",
        description: "Har voice sunayi jaati hai — bade corporate setup jaisi bureaucracy nahi.",
      },
      {
        title: "Fair Pay, On Time",
        description: "Timely salary aur growth ke saath — jo kaam karta hai, use uski value milti hai.",
      },
    ],
    openEyebrow: "Open Positions",
    openLead: "Abhi",
    openAccent: "Hiring Mein.",
    noneTitle: "Abhi koi specific opening nahi hai.",
    noneBody:
      "Lekin hum hamesha talented log ko milne ke liye open hain — apna resume bhejein, jab bhi role khulega hum sabse pehle aapko contact karenge.",
    sendResume: "Resume Bhejein",
    apply: "Apply Karein",
    howEyebrow: "Apply Kaise Karein",
    howLead: "Aasan",
    howAccent: "4 Steps.",
    steps: [
      {
        title: "Resume Bhejein",
        description: "Neeche diye button se apna resume email ya WhatsApp par bhejein.",
      },
      {
        title: "Hum Review Karte Hain",
        description: "Hamari team aapka profile dekhti hai aur role se match karti hai.",
      },
      {
        title: "Baat Cheet",
        description: "Match hone par hum call ya in-person milte hain — koi lambi process nahi.",
      },
      {
        title: "Join Karein",
        description: "Offer finalize hone ke baad, seedha team mein shamil ho jayein.",
      },
    ],
    sendEmail: "Email Par Bhejein",
    sendWhatsapp: "WhatsApp Par Bhejein",
    mailBody: (job) =>
      job
        ? `Namaste,\n\nMain "${job}" role ke liye apply karna chahta/chahti hoon. Mera resume attach kiya hai.\n\nDhanyawad.`
        : `Namaste,\n\nMain Decorcity Vision ke saath kaam karna chahta/chahti hoon. Mera resume attach kiya hai.\n\nDhanyawad.`,
  },
};

export const ui: Record<Lang, Dictionary> = { en, hi };
