import type { Lang } from "@/lib/i18n";

// One landing page per city or location at /interior-designer/<slug> (and the same under
// /hinglish). Each page's copy is written for that city — keep it that way
// when adding one: near-identical pages with only the city name swapped are
// treated as doorway pages by Google and can hurt the whole site.

export type StudioId = "bhilai" | "kerala";

type CityCopy = {
  metaTitle: string;
  metaDescription: string;
  headline: string;
  headlineAccent: string;
  summary: string;
  introTitle: string;
  intro: string[];
  points: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
};

export type City = {
  slug: string;
  name: string;
  region: string;
  /** schema.org type used in structured data. */
  placeType: "City" | "State" | "Place";
  /** Which studio handles this city. */
  studio: StudioId;
  /** Whether that studio is actually located in this city. */
  hasStudio: boolean;
  areas: string[];
  keywords: string[];
  copy: Record<Lang, CityCopy>;
};

/** Opened December 2026. Phone, WhatsApp, email and hours are shared with Bhilai. */
export const keralaStudio = {
  name: "Kerala",
  address: "Decorcity Vision, Vellaikadavu, Thiruvananthapuram (Trivandrum), Kerala",
  latitude: 8.5301094,
  longitude: 77.0123825,
  mapUrl: "https://maps.app.goo.gl/p2y8Hr3J4uqGqKiV8",
  mapEmbedUrl: "https://www.google.com/maps?q=8.5301094,77.0123825&z=15&output=embed",
};

export const cities: City[] = [
  {
    slug: "bhilai",
    name: "Bhilai",
    region: "Chhattisgarh",
    placeType: "City",
    studio: "bhilai",
    hasStudio: true,
    areas: ["Nehru Nagar", "Supela", "Smriti Nagar", "Kripal Nagar", "Vaishali Nagar", "Kohka", "Risali", "Junwani", "Hudco", "Township Sectors"],
    keywords: [
      "interior designer in Bhilai",
      "best interior designer in Bhilai",
      "modular kitchen in Bhilai",
      "home interior design Bhilai",
      "false ceiling contractor Bhilai",
      "furniture manufacturer Bhilai",
      "wardrobe design Bhilai",
      "office interior designer Bhilai",
      "interior designer Nehru Nagar Bhilai",
      "Vastu consultant Bhilai",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Bhilai — Home & Modular Kitchen | Decorcity Vision",
        metaDescription:
          "Interior designer in Bhilai since 2011. Modular kitchens, wardrobes, false ceilings, custom furniture and renovation, with 3D design and a 10-year warranty.",
        headline: "Interior Designer in",
        headlineAccent: "Bhilai.",
        summary: "Our home studio. Visit us at Avantibai Chowk, or call us to your site — the consultation is free.",
        introTitle: "Your local interior team in Bhilai",
        intro: [
          "Decorcity Vision started in Bhilai in 2011, and our main studio is still here, at Avantibai Chowk in Kripal Nagar. You can walk in and discuss your plan face to face before you decide anything.",
          "Being local also means our designers and site executives can reach your site easily while work is going on — whether it is a township quarter, an independent house or a shop.",
        ],
        points: [
          { title: "Independent houses", description: "Full interiors planned floor by floor — kitchen, bedrooms, living room, mandir unit and stair railing in one design." },
          { title: "Compact homes", description: "Sliding wardrobes, loft storage and fitted units that make the most of smaller rooms." },
          { title: "Offices & shops", description: "Reception desks, partitions, false ceilings and electrical work from one team." },
        ],
        faqs: [
          { q: "Where is your studio in Bhilai?", a: "At Avantibai Chowk, near Ashirwad Tiles Shop, Kripal Nagar, Bhilai 490023. You can message us on WhatsApp before you visit." },
          { q: "Do you take small jobs in Bhilai, such as only a kitchen or wardrobe?", a: "Yes. You can come to us for a single modular kitchen, wardrobe, TV unit or false ceiling — a full home interior is not required." },
          { q: "Can you renovate an old house in Bhilai while we live in it?", a: "Often yes, by working room by room. We check this during the free site visit and tell you which parts would need the room empty." },
        ],
      },
      hi: {
        metaTitle: "Bhilai Mein Interior Designer — Home & Modular Kitchen | Decorcity Vision",
        metaDescription:
          "2011 se Bhilai mein interior designer. Modular kitchen, wardrobe, false ceiling, custom furniture aur renovation — 3D design aur 10-year warranty ke saath.",
        headline: "Interior Designer,",
        headlineAccent: "Bhilai.",
        summary: "Hamara home studio. Avantibai Chowk par aaiye, ya humein apni site par bulaiye — consultation free hai.",
        introTitle: "Bhilai mein aapki apni interior team",
        intro: [
          "Decorcity Vision ki shuruaat 2011 mein Bhilai se hui, aur hamara main studio aaj bhi yahin hai — Avantibai Chowk, Kripal Nagar mein. Kuch bhi decide karne se pehle aap aakar aamne-saamne baat kar sakte hain.",
          "Local hone ka fayda ye bhi hai ki kaam ke dauran hamare designers aur site executives aapki site par aasani se pahunchte hain — township quarter ho, independent house ho ya shop.",
        ],
        points: [
          { title: "Independent houses", description: "Har floor ki poori planning — kitchen, bedroom, living room, mandir unit aur stair railing, sab ek hi design mein." },
          { title: "Compact ghar", description: "Sliding wardrobe, loft storage aur fitted units — chhote rooms ka poora upyog." },
          { title: "Office aur shops", description: "Reception desk, partition, false ceiling aur electrical kaam — ek hi team se." },
        ],
        faqs: [
          { q: "Bhilai mein aapka studio kahan hai?", a: "Avantibai Chowk, Ashirwad Tiles Shop ke paas, Kripal Nagar, Bhilai 490023. Aane se pehle WhatsApp par message kar sakte hain." },
          { q: "Kya aap sirf kitchen ya wardrobe ka chhota kaam bhi karte hain?", a: "Haan. Sirf ek modular kitchen, wardrobe, TV unit ya false ceiling ke liye bhi aa sakte hain — poore ghar ka interior karwana zaroori nahi." },
          { q: "Kya ghar mein rehte hue purane ghar ka renovation ho sakta hai?", a: "Aksar haan, ek-ek room karke. Free site visit mein hum dekhkar bata dete hain ki kaunsa room khaali karna padega." },
        ],
      },
    },
  },
  {
    slug: "durg",
    name: "Durg",
    region: "Chhattisgarh",
    placeType: "City",
    studio: "bhilai",
    hasStudio: false,
    areas: ["Padmanabhpur", "Borsi", "Mohan Nagar", "Adarsh Nagar", "Kasaridih", "Pulgaon", "Station Road"],
    keywords: [
      "interior designer in Durg",
      "best interior designer in Durg",
      "modular kitchen in Durg",
      "home interior design Durg",
      "false ceiling contractor Durg",
      "home renovation Durg",
      "furniture manufacturer Durg",
      "wardrobe design Durg",
      "Vastu consultant Durg",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Durg — Interiors & Renovation | Decorcity Vision",
        metaDescription:
          "Interior designer for homes and shops in Durg: modular kitchens, wardrobes, false ceilings, painting and renovation from neighbouring Bhilai. Free site visit.",
        headline: "Interior Designer in",
        headlineAccent: "Durg.",
        summary: "Our studio is next door in Bhilai, so a site visit in Durg is easy to arrange.",
        introTitle: "Renovation and interiors for Durg homes",
        intro: [
          "Durg and Bhilai are twin cities, and we serve both from our Bhilai studio, with the same designers and site executives.",
          "Many older family homes need more than new furniture. Plumbing, wiring, damp walls and flooring have to be put right first. We handle that civil work and the interior design together, so you do not have to coordinate separate contractors.",
        ],
        points: [
          { title: "Old homes, updated", description: "Bathroom renovation, rewiring, plumbing and tile work before the new interior goes in." },
          { title: "Damp and paint", description: "Waterproofing, putty and texture work, done in the right order so the finish lasts." },
          { title: "Joint-family planning", description: "Extra storage, a practical kitchen and a pooja space planned around how your family lives." },
        ],
        faqs: [
          { q: "Do you have an office in Durg?", a: "No, our studio is in neighbouring Bhilai. We come to your site in Durg for the consultation and during the work." },
          { q: "Is the site visit in Durg free?", a: "Yes. The first consultation and site visit are free, with no obligation to go ahead." },
          { q: "Do you handle civil and plumbing work too?", a: "Yes. Tile, plumbing, electrical, waterproofing and painting work can all be done by our team along with the interiors." },
        ],
      },
      hi: {
        metaTitle: "Durg Mein Interior Designer — Interior & Renovation | Decorcity Vision",
        metaDescription:
          "Durg mein ghar aur shop ke liye interior designer: modular kitchen, wardrobe, false ceiling, painting aur renovation — paas ke Bhilai studio se. Free site visit.",
        headline: "Interior Designer,",
        headlineAccent: "Durg.",
        summary: "Hamara studio paas mein hi Bhilai mein hai, isliye Durg mein site visit aasan hai.",
        introTitle: "Durg ke gharon ke liye renovation aur interior",
        intro: [
          "Durg aur Bhilai twin cities hain, aur hum dono mein apne Bhilai studio se hi kaam karte hain — wahi designers, wahi site executives.",
          "Kai purane family gharon ko sirf naye furniture se zyada ki zaroorat hoti hai. Pehle plumbing, wiring, seelan aur flooring theek karni padti hai. Hum civil kaam aur interior design dono saath karte hain, taaki aapko alag-alag contractor na sambhalne padein.",
        ],
        points: [
          { title: "Purana ghar, naya look", description: "Naye interior se pehle bathroom renovation, wiring, plumbing aur tile ka kaam." },
          { title: "Seelan aur paint", description: "Waterproofing, putty aur texture — sahi order mein, taaki finish tike." },
          { title: "Joint family planning", description: "Zyada storage, kaam ki kitchen aur pooja ki jagah — aapki family ke hisaab se." },
        ],
        faqs: [
          { q: "Kya Durg mein aapka office hai?", a: "Nahi, hamara studio paas ke Bhilai mein hai. Consultation aur kaam ke dauran hum Durg mein aapki site par aate hain." },
          { q: "Kya Durg mein site visit free hai?", a: "Haan. Pehli consultation aur site visit free hai, kaam karwane ki koi majboori nahi." },
          { q: "Kya civil aur plumbing ka kaam bhi karte hain?", a: "Haan. Tile, plumbing, electrical, waterproofing aur painting — sab interior ke saath hamari team kar sakti hai." },
        ],
      },
    },
  },
  {
    slug: "rajnandgaon",
    name: "Rajnandgaon",
    region: "Chhattisgarh",
    placeType: "City",
    studio: "bhilai",
    hasStudio: false,
    areas: ["Basantpur", "Kaurinbhatha", "Lakholi", "Mamta Nagar", "Chikhli", "Shankarpur"],
    keywords: [
      "interior designer in Rajnandgaon",
      "best interior designer in Rajnandgaon",
      "modular kitchen in Rajnandgaon",
      "home interior design Rajnandgaon",
      "false ceiling Rajnandgaon",
      "furniture manufacturer Rajnandgaon",
      "new house interior Rajnandgaon",
      "Vastu consultant Rajnandgaon",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Rajnandgaon — Home Interiors | Decorcity Vision",
        metaDescription:
          "Complete home interiors in Rajnandgaon: custom furniture, modular kitchen, false ceiling, lighting and painting. See it in 3D first. Free consultation.",
        headline: "Interior Designer in",
        headlineAccent: "Rajnandgaon.",
        summary: "Design, furniture and site work from one team, so you are not running between contractors to get your home finished.",
        introTitle: "Complete interiors for new homes in Rajnandgaon",
        intro: [
          "Building a house often means finding a carpenter, an electrician and a ceiling contractor separately, then keeping all of them in step. In Rajnandgaon, we bring that work together under one plan.",
          "The best time to call us is before the plaster and wiring are finished. Switch points, kitchen plumbing and ceiling heights can then follow the interior design, instead of being broken open later.",
        ],
        points: [
          { title: "Start at construction stage", description: "Electrical, AC piping and plumbing points planned to match the furniture layout." },
          { title: "Furniture made for you", description: "Beds, wardrobes, sofas and dining tables made to your room sizes." },
          { title: "Clear communication", description: "Reach us on phone or WhatsApp whenever you have a question about your project." },
        ],
        faqs: [
          { q: "Do you take projects in Rajnandgaon?", a: "Yes. Rajnandgaon is one of our service cities. Our team travels from the Bhilai studio." },
          { q: "When should I contact you for a house under construction?", a: "Ideally before wiring and plastering. Electrical and plumbing points are much easier to change at that stage." },
          { q: "Can I see the design before work starts?", a: "Yes. We show you the full design in 3D before work begins." },
        ],
      },
      hi: {
        metaTitle: "Rajnandgaon Mein Interior Designer — Home Interior | Decorcity Vision",
        metaDescription:
          "Rajnandgaon mein poore ghar ka interior: custom furniture, modular kitchen, false ceiling, lighting aur painting. Pehle 3D mein dekhiye. Free consultation.",
        headline: "Interior Designer,",
        headlineAccent: "Rajnandgaon.",
        summary: "Design, furniture aur site ka kaam ek hi team se — alag-alag contractor ke chakkar nahi.",
        introTitle: "Rajnandgaon ke naye gharon ka poora interior",
        intro: [
          "Ghar banwate waqt aksar carpenter, electrician aur ceiling wala alag-alag dhoondhna padta hai, aur sabko saath chalana padta hai. Rajnandgaon mein hum ye sab ek hi plan mein le aate hain.",
          "Humein bulane ka sabse sahi time plaster aur wiring poori hone se pehle hai. Tab switch point, kitchen plumbing aur ceiling height interior design ke hisaab se banti hai, baad mein todna nahi padta.",
        ],
        points: [
          { title: "Construction stage se shuruaat", description: "Electrical, AC piping aur plumbing points furniture layout ke hisaab se." },
          { title: "Aapke liye bana furniture", description: "Bed, wardrobe, sofa aur dining table — aapke room ke size mein." },
          { title: "Seedhi baat", description: "Project ke baare mein koi bhi sawaal ho, phone ya WhatsApp par poochein." },
        ],
        faqs: [
          { q: "Kya aap Rajnandgaon mein kaam karte hain?", a: "Haan. Rajnandgaon hamare service cities mein hai. Team Bhilai studio se aati hai." },
          { q: "Ghar ban raha ho to kab contact karna chahiye?", a: "Wiring aur plaster se pehle sabse accha hai. Us stage par electrical aur plumbing points badalna kaafi aasan hota hai." },
          { q: "Kya kaam se pehle design dekh sakte hain?", a: "Haan. Kaam shuru hone se pehle poora design 3D mein dikhate hain." },
        ],
      },
    },
  },
  {
    slug: "raipur",
    name: "Raipur",
    region: "Chhattisgarh",
    placeType: "City",
    studio: "bhilai",
    hasStudio: false,
    areas: ["Shankar Nagar", "Telibandha", "VIP Road", "Samta Colony", "Devendra Nagar", "Tatibandh", "Mowa", "Pandri", "Nava Raipur"],
    keywords: [
      "interior designer in Raipur",
      "best interior designer in Raipur",
      "modular kitchen in Raipur",
      "2BHK interior design Raipur",
      "3BHK interior design Raipur",
      "flat interior designer Raipur",
      "villa interior designer Raipur",
      "office interior designer Raipur",
      "false ceiling contractor Raipur",
      "interior designer Nava Raipur",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Raipur — 2BHK, 3BHK & Office | Decorcity Vision",
        metaDescription:
          "Interior designer in Raipur for 2BHK and 3BHK flats, villas and offices. Modular kitchens, wardrobes, wall panelling and false ceilings. Free consultation.",
        headline: "Interior Designer in",
        headlineAccent: "Raipur.",
        summary: "Flats, villas and offices across Raipur and Nava Raipur — designed in 3D, then built by the same team.",
        introTitle: "Flat, villa and office interiors in Raipur",
        intro: [
          "If you have just received possession of a 2BHK or 3BHK in Raipur, you start with bare walls and a long list. We turn that into one plan: kitchen, wardrobes, TV unit, ceiling, lighting and paint, shaped around your budget.",
          "For villas and offices we can go further, with wall panelling, custom furniture, glass partitions and decorative lighting. Our team works from the Bhilai studio and visits your site in Raipur.",
        ],
        points: [
          { title: "2BHK & 3BHK flats", description: "Storage-first layouts with furniture made to suit apartment room sizes." },
          { title: "Villas & bungalows", description: "Fluted panels, PU stone, designer ceilings and furniture made to match." },
          { title: "Offices & showrooms", description: "Cabins, partitions, false ceilings and receptions, with electrical work included." },
        ],
        faqs: [
          { q: "How much does a 2BHK or 3BHK interior cost in Raipur?", a: "It depends on the carpet area, materials and how many rooms you furnish. Tell us your budget and we will discuss what fits in it during the free consultation." },
          { q: "Do you have a studio in Raipur?", a: "Our studio is in Bhilai. For Raipur projects we visit your flat or office, and you can reach us on phone or WhatsApp in between." },
          { q: "Do you work in Nava Raipur?", a: "Yes, we take home and office projects in both Raipur and Nava Raipur." },
        ],
      },
      hi: {
        metaTitle: "Raipur Mein Interior Designer — 2BHK, 3BHK & Office | Decorcity Vision",
        metaDescription:
          "Raipur mein 2BHK, 3BHK flat, villa aur office ke liye interior designer. Modular kitchen, wardrobe, wall panelling aur false ceiling. Free consultation.",
        headline: "Interior Designer,",
        headlineAccent: "Raipur.",
        summary: "Raipur aur Nava Raipur mein flat, villa aur office — pehle 3D design, phir usi team se kaam.",
        introTitle: "Raipur mein flat, villa aur office ka interior",
        intro: [
          "Raipur mein 2BHK ya 3BHK ka possession milte hi saamne khaali deewarein aur lambi list hoti hai. Hum use ek plan mein badalte hain: kitchen, wardrobe, TV unit, ceiling, lighting aur paint — aapke budget ke hisaab se.",
          "Villa aur office ke liye wall panelling, custom furniture, glass partition aur decorative lighting bhi karte hain. Hamari team Bhilai studio se kaam karti hai aur Raipur mein aapki site par aati hai.",
        ],
        points: [
          { title: "2BHK aur 3BHK flats", description: "Storage par focus, aur apartment ke room size ke hisaab se bana furniture." },
          { title: "Villa aur bungalow", description: "Fluted panel, PU stone, designer ceiling aur usi se match karta furniture." },
          { title: "Office aur showroom", description: "Cabin, partition, false ceiling aur reception — electrical kaam ke saath." },
        ],
        faqs: [
          { q: "Raipur mein 2BHK ya 3BHK interior ka kharcha kitna hai?", a: "Ye carpet area, material aur kitne room karwane hain, us par depend karta hai. Apna budget bataiye, free consultation mein baat karenge ki usme kya ho sakta hai." },
          { q: "Kya Raipur mein aapka studio hai?", a: "Hamara studio Bhilai mein hai. Raipur projects ke liye hum aapke flat ya office aate hain, aur beech mein phone ya WhatsApp par available rehte hain." },
          { q: "Kya Nava Raipur mein bhi kaam karte hain?", a: "Haan, Raipur aur Nava Raipur dono mein ghar aur office ke projects lete hain." },
        ],
      },
    },
  },
  {
    slug: "trivandrum",
    name: "Trivandrum",
    region: "Kerala",
    placeType: "City",
    studio: "kerala",
    hasStudio: true,
    areas: ["Vellaikadavu", "Vattiyoorkavu", "Nettayam", "Sasthamangalam", "Peroorkada", "Kowdiar", "Pattom", "Poojappura", "Thirumala", "Kazhakkoottam"],
    keywords: [
      "interior designer in Trivandrum",
      "best interior designers in Trivandrum",
      "interior designers in Thiruvananthapuram",
      "home interior design Trivandrum",
      "modular kitchen in Trivandrum",
      "modular kitchen Thiruvananthapuram",
      "villa interior design Trivandrum",
      "home renovation Trivandrum",
      "false ceiling Trivandrum",
      "wardrobe design Trivandrum",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Trivandrum, Kerala | Decorcity Vision",
        metaDescription:
          "Decorcity Vision is now open at Vellaikadavu, Trivandrum. Home interiors, modular kitchens, wardrobes, false ceilings and renovation. Free consultation.",
        headline: "Interior Designer in",
        headlineAccent: "Trivandrum.",
        summary: "Our Kerala studio is now open at Vellaikadavu, Thiruvananthapuram.",
        introTitle: "Now open in Thiruvananthapuram",
        intro: [
          "After 15 years in Chhattisgarh, Decorcity Vision has opened in Kerala. Our Trivandrum studio is at Vellaikadavu, close to Vattiyoorkavu, and takes on homes, villas, flats and offices across the city.",
          "Interiors here have to cope with a long monsoon and humid air. So we talk about materials before colours: which plywood, hardware and finishes suit a damp climate, and where waterproofing should come first.",
        ],
        points: [
          { title: "Materials for Kerala's climate", description: "Moisture-resistant boards, rust-resistant hardware, and UPVC or aluminium windows where they make sense." },
          { title: "Modular kitchens", description: "Layouts and storage planned around everyday cooking, with easy-to-clean finishes." },
          { title: "Villas & family homes", description: "Wood tones, pooja space, wardrobes and ceilings planned together in one 3D design." },
        ],
        faqs: [
          { q: "Is your Trivandrum studio open now?", a: "Yes. We are open at Vellaikadavu, Thiruvananthapuram. You can visit any day during studio hours, or message us first on WhatsApp." },
          { q: "What number should I call for Kerala projects?", a: "Call or WhatsApp +91 70001 65318, and we will arrange your Trivandrum consultation." },
          { q: "Which plywood is good for a kitchen in Kerala?", a: "For areas near water, BWP (boiling water proof) grade plywood is usually the safer choice in humid weather. We suggest the right grade for each area once we have seen your kitchen." },
        ],
      },
      hi: {
        metaTitle: "Trivandrum, Kerala Mein Interior Designer | Decorcity Vision",
        metaDescription:
          "Decorcity Vision ab Vellaikadavu, Trivandrum mein open hai. Home interior, modular kitchen, wardrobe, false ceiling aur renovation. Free consultation.",
        headline: "Interior Designer,",
        headlineAccent: "Trivandrum.",
        summary: "Hamara Kerala studio ab Vellaikadavu, Thiruvananthapuram mein open hai.",
        introTitle: "Ab Thiruvananthapuram mein bhi open",
        intro: [
          "Chhattisgarh mein 15 saal ke baad Decorcity Vision ab Kerala mein bhi hai. Hamara Trivandrum studio Vellaikadavu mein, Vattiyoorkavu ke paas hai, aur poore shehar mein ghar, villa, flat aur office ka kaam leta hai.",
          "Yahan interior ko lamba monsoon aur hawa ki namee jhelni padti hai. Isliye hum color se pehle material ki baat karte hain: kaunsa plywood, hardware aur finish sahi rahega, aur kahan pehle waterproofing honi chahiye.",
        ],
        points: [
          { title: "Kerala ke mausam ke liye material", description: "Moisture-resistant board, rust-resistant hardware aur zaroorat ke hisaab se UPVC ya aluminium windows." },
          { title: "Modular kitchen", description: "Roz ke khaana banane ke hisaab se layout aur storage, aasani se saaf hone wali finish ke saath." },
          { title: "Villa aur family homes", description: "Wood tones, pooja space, wardrobe aur ceiling — sab ek hi 3D design mein." },
        ],
        faqs: [
          { q: "Kya Trivandrum studio ab open hai?", a: "Haan. Hum Vellaikadavu, Thiruvananthapuram mein open hain. Studio timing mein kisi bhi din aa sakte hain, ya pehle WhatsApp par message kar dein." },
          { q: "Kerala ke kaam ke liye kis number par call karein?", a: "+91 70001 65318 par call ya WhatsApp karein, hum Trivandrum consultation arrange kar denge." },
          { q: "Kerala mein kitchen ke liye kaunsa plywood sahi hai?", a: "Paani ke paas wale hisson mein, humid mausam ke liye BWP (boiling water proof) grade plywood aam taur par zyada safe hota hai. Kitchen dekhkar hum har jagah ke liye sahi grade batate hain." },
        ],
      },
    },
  },
  {
    slug: "vellaikadavu",
    name: "Vellaikadavu",
    region: "Trivandrum, Kerala",
    placeType: "Place",
    studio: "kerala",
    hasStudio: true,
    areas: ["Vellaikadavu", "Vattiyoorkavu", "Kulasekharam", "Nettayam", "Kodunganoor", "Puliyarakonam", "Maruthankuzhi"],
    keywords: [
      "interior designer in Vellaikadavu",
      "interior designer near Vattiyoorkavu",
      "interior designer near me Trivandrum",
      "modular kitchen Vattiyoorkavu",
      "wardrobe work Vattiyoorkavu",
      "home renovation Vattiyoorkavu",
      "interior studio Vellaikadavu",
      "interior designer Nettayam",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Vellaikadavu, Trivandrum | Decorcity Vision",
        metaDescription:
          "Visit the Decorcity Vision studio at Vellaikadavu, near Vattiyoorkavu, Trivandrum. Kitchens, wardrobes, ceilings and repairs for homes nearby. Open daily.",
        headline: "Interior Designer in",
        headlineAccent: "Vellaikadavu.",
        summary: "Our Kerala studio is right here. Drop in and talk to us about your home.",
        introTitle: "The neighbourhood studio near Vattiyoorkavu",
        intro: [
          "Our Kerala studio is at Vellaikadavu, just off the Vattiyoorkavu side of the city and close to the Karamana river. If you live nearby, there is no need to plan a trip across Trivandrum to discuss your home.",
          "Bring your floor plan, a few photos or just the measurements of one room. We will talk through what is possible, then come and see the place ourselves.",
        ],
        points: [
          { title: "One-room jobs welcome", description: "A new wardrobe, a TV unit, a study corner or a fresh coat of paint — small jobs are fine." },
          { title: "Easy site visits", description: "Homes around Vellaikadavu and Vattiyoorkavu are only a short distance from our studio." },
          { title: "Damp-prone walls", description: "Near the river and in heavy rain, we check for seepage before any paint or panelling goes up." },
        ],
        faqs: [
          { q: "How do I reach the Vellaikadavu studio?", a: "Use the Get Directions button on this page. It opens the exact location of our studio in Google Maps." },
          { q: "What should I bring for the first meeting?", a: "A floor plan if you have one, otherwise room measurements and a few phone photos. A rough budget also helps us suggest the right options." },
          { q: "Do you take repair and repainting work near Vattiyoorkavu?", a: "Yes. We do painting, waterproofing, plumbing, electrical and tile work, along with complete interiors." },
        ],
      },
      hi: {
        metaTitle: "Vellaikadavu, Trivandrum Mein Interior Designer | Decorcity Vision",
        metaDescription:
          "Vattiyoorkavu ke paas Vellaikadavu, Trivandrum mein Decorcity Vision ka studio. Aas-paas ke gharon ke liye kitchen, wardrobe, ceiling aur repair. Roz khula.",
        headline: "Interior Designer,",
        headlineAccent: "Vellaikadavu.",
        summary: "Hamara Kerala studio yahin hai. Aaiye aur apne ghar ke baare mein baat kijiye.",
        introTitle: "Vattiyoorkavu ke paas, aapke area ka studio",
        intro: [
          "Hamara Kerala studio Vellaikadavu mein hai, shehar ke Vattiyoorkavu side par, Karamana nadi ke paas. Aap aas-paas rehte hain to ghar ki baat karne ke liye poora Trivandrum paar karne ki zaroorat nahi.",
          "Floor plan, kuch photos ya sirf ek room ka naap le aaiye. Hum bataenge ki kya ho sakta hai, phir khud aakar jagah dekhenge.",
        ],
        points: [
          { title: "Ek room ka kaam bhi", description: "Naya wardrobe, TV unit, study corner ya sirf paint — chhota kaam bhi karte hain." },
          { title: "Aasan site visit", description: "Vellaikadavu aur Vattiyoorkavu ke ghar hamare studio se thodi hi door hain." },
          { title: "Seelan wali deewarein", description: "Nadi ke paas aur tez baarish mein, paint ya panelling se pehle hum seepage check karte hain." },
        ],
        faqs: [
          { q: "Vellaikadavu studio kaise pahunchein?", a: "Isi page par Directions Lein button dabaiye. Google Maps mein hamare studio ki exact location khul jaayegi." },
          { q: "Pehli meeting mein kya laana chahiye?", a: "Floor plan ho to accha, warna room ka naap aur phone se li hui kuch photos. Andaaze se budget bata denge to sahi options dena aasan hoga." },
          { q: "Kya Vattiyoorkavu ke paas repair aur repainting bhi karte hain?", a: "Haan. Poore interior ke saath painting, waterproofing, plumbing, electrical aur tile ka kaam bhi karte hain." },
        ],
      },
    },
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "India",
    placeType: "State",
    studio: "kerala",
    hasStudio: true,
    areas: ["Thiruvananthapuram", "Neyyattinkara", "Nedumangad", "Attingal", "Varkala", "Kollam"],
    keywords: [
      "interior designer in Kerala",
      "best interior designers in Kerala",
      "Kerala home interior design",
      "Kerala style interior design",
      "traditional Kerala home interior",
      "nalukettu style interior",
      "NRI home interior Kerala",
      "villa interior design Kerala",
      "modular kitchen Kerala",
      "house renovation Kerala",
    ],
    copy: {
      en: {
        metaTitle: "Interior Designer in Kerala — Villas & Family Homes | Decorcity Vision",
        metaDescription:
          "Interior design for Kerala homes: traditional and modern styles, villas, family houses and NRI homes. Studio at Vellaikadavu, Trivandrum. Free consultation.",
        headline: "Interior Designer in",
        headlineAccent: "Kerala.",
        summary: "Traditional warmth or clean modern lines — interiors for Kerala homes, from our Trivandrum studio.",
        introTitle: "Interiors that belong in a Kerala home",
        intro: [
          "A Kerala home has its own character: sloping roofs, a sit-out, a courtyard or nadumuttam in older houses, and plenty of wood. Good interiors should work with that, not cover it up.",
          "We plan both directions. Some families want teak tones, brass details and a proper pooja room. Others want a light, minimal home with hidden storage. Many want a bit of each, and that is where a 3D design helps you decide.",
        ],
        points: [
          { title: "Traditional Kerala style", description: "Wooden ceilings, carved details, brass lighting and a pooja room, drawn into one consistent design." },
          { title: "Contemporary homes", description: "Light colours, fluted panels, sliding wardrobes and clean false ceilings." },
          { title: "Homes of families abroad", description: "Share your plan and ideas on WhatsApp, and approve the 3D design from wherever you are." },
        ],
        faqs: [
          { q: "Which parts of Kerala do you work in?", a: "Our studio is in Trivandrum, so the city and nearby towns are the easiest for us. For projects further away, send us the location and scope on WhatsApp and we will tell you whether we can take it up." },
          { q: "I live abroad. Can you do the interiors of my house in Kerala?", a: "Yes. We can discuss the plan on phone and WhatsApp and share the 3D design for your approval before work begins." },
          { q: "Can you mix traditional Kerala style with a modular kitchen?", a: "Yes. Wood-tone shutters, brass-look handles and matching ceiling details let a modular kitchen sit comfortably in a traditional home." },
        ],
      },
      hi: {
        metaTitle: "Kerala Mein Interior Designer — Villa & Family Home | Decorcity Vision",
        metaDescription:
          "Kerala ke gharon ke liye interior design: traditional aur modern style, villa, family house aur NRI homes. Studio Vellaikadavu, Trivandrum mein. Free consultation.",
        headline: "Interior Designer,",
        headlineAccent: "Kerala.",
        summary: "Traditional apnapan ho ya saaf modern look — Kerala ke gharon ka interior, hamare Trivandrum studio se.",
        introTitle: "Kerala ke ghar jaisa hi interior",
        intro: [
          "Kerala ke ghar ki apni pehchaan hoti hai: dhalwa chhat, sit-out, purane gharon mein nadumuttam yaani aangan, aur dher saari lakdi. Accha interior isko chhupata nahi, isi ke saath chalta hai.",
          "Hum dono tarah ka kaam plan karte hain. Kuch families ko teak tones, brass details aur alag pooja room chahiye. Kuch ko halka, minimal ghar aur chhupa hua storage. Kai logon ko dono ka mix pasand aata hai, aur wahan 3D design se faisla aasan ho jaata hai.",
        ],
        points: [
          { title: "Traditional Kerala style", description: "Lakdi ki ceiling, carving, brass lighting aur pooja room — sab ek jaise design mein." },
          { title: "Modern ghar", description: "Halke colors, fluted panel, sliding wardrobe aur saaf-suthri false ceiling." },
          { title: "Bahar rehne wali families", description: "Plan aur ideas WhatsApp par bhejiye, aur jahan bhi hon wahin se 3D design approve kijiye." },
        ],
        faqs: [
          { q: "Kerala mein kahan-kahan kaam karte hain?", a: "Hamara studio Trivandrum mein hai, isliye shehar aur aas-paas ke towns sabse aasan hain. Door ke project ke liye location aur kaam WhatsApp par bhejiye, hum bata denge ki le sakte hain ya nahi." },
          { q: "Main videsh mein rehta/rehti hoon. Kya Kerala ke ghar ka interior karwa sakte hain?", a: "Haan. Plan phone aur WhatsApp par discuss kar sakte hain, aur kaam se pehle 3D design aapke approval ke liye bhejte hain." },
          { q: "Kya traditional Kerala style ke saath modular kitchen ho sakta hai?", a: "Haan. Wood-tone shutter, brass jaise handle aur match karti ceiling details se modular kitchen traditional ghar mein accha lagta hai." },
        ],
      },
    },
  },
];

export const cityPath = (slug: string) => `/interior-designer/${slug}`;

export const getCity = (slug: string) => cities.find((city) => city.slug === slug);
