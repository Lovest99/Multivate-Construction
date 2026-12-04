import type { ServiceItem } from "../types/marketing";

export const SERVICES: ServiceItem[] = [
  {
    slug: "residential",
    indexLabel: "01",
    name: "Residential Construction",
    shortSummary:
      "Turnkey 2-to-5 bedroom homes and cluster builds across Masvingo with milestone-based payment schedules and weekly site photo reports for local and diaspora owners.",
    heroSubheadline:
      "Fixed-programme family homes and diaspora builds in Masvingo — transparent BOQ pricing, stage inspections, and zero surprise variations.",
    typicalDuration: "14–30 weeks",
    typicalBudgetBand: "$34,000 – $230,000+",
    heroImage: "/src/assets/images/masvingo_residential_dusk_1796362686396.jpg",
    heroImageAlt:
      "Completed 4-bedroom facebrick and smooth plastered residential build in Rhodene, Masvingo at dusk with charcoal Chromadek roof and interlocking concrete driveway",
    scopeOfWork: [
      "Site clearance, setting out, and Masvingo City Council stage inspection coordination",
      "Reinforced concrete strip or raft foundations engineered for local soil bearing",
      "Load-bearing brickwork, lintels, ring beams, and structural roof trusses",
      "Plumbing, electrical reticulation, solar-inverter pre-wiring, and septic/municipal tie-ins",
      "Interior plastering, ceilings, tiling, fitted kitchens, and external paving",
    ],
    deliverables: [
      "Line-by-line priced Bill of Quantities (BOQ) before breaking ground",
      "Gantt construction programme tied to 5 verifiable payment milestones",
      "Weekly WhatsApp photo & video progress log for local and diaspora clients",
      "12-month structural defects liability period after handover certificate",
    ],
    href: "/services/residential",
    faqs: [
      {
        id: "res-1",
        question: "How much does it cost per square metre to build a house in Masvingo?",
        answer:
          "As of Q1 2027, turnkey residential construction in Masvingo ranges from $380/m² for basic functional finishes to $550–$750/m² for standard to executive specifications, excluding land and council plan fees.",
        asOfDate: "Q1 2027",
      },
      {
        id: "res-2",
        question: "Can diaspora clients supervise a Masvingo build remotely without travelling?",
        answer:
          "Yes — 60% of our residential builds are managed for Zimbabwean diaspora owners. Every Friday we issue dated site photographs, material delivery dockets, and independent engineer stage sign-offs before any milestone invoice is released.",
        asOfDate: "Q1 2027",
      },
      {
        id: "res-3",
        question: "Do you handle Masvingo City Council building inspections?",
        answer:
          "Yes. Our site foreman schedules and signs off all mandatory council stage inspections — foundation trenches, damp-proof course, drainage pressure test, roof trusses, and final occupation certificate.",
        asOfDate: "Q1 2027",
      },
    ],
  },
  {
    slug: "commercial",
    indexLabel: "02",
    name: "Commercial & Institutional Builds",
    shortSummary:
      "PRAZ-registered office blocks, retail plazas, warehouses, clinics, and school wings delivered on liquidated-damages programmes with full statutory compliance.",
    heroSubheadline:
      "Office suites, retail spaces, warehouses, and institutional facilities built to CIFOZ contract standards and PRAZ tender governance.",
    typicalDuration: "18–48 weeks",
    typicalBudgetBand: "$78,000 – $960,000+",
    heroImage: "/src/assets/images/masvingo_commercial_plaza_1796362689261.jpg",
    heroImageAlt:
      "Completed two-storey commercial office and retail block in Masvingo CBD with off-white plastered concrete facade, steel canopy, aluminum shopfronts, and concrete parking apron",
    scopeOfWork: [
      "Reinforced concrete framed structures and wide-span structural steel portal warehouses",
      "Heavy-duty power-floated industrial slabs and loading bay aprons",
      "Commercial aluminum shopfronts, partitioned office fit-outs, and acoustic ceilings",
      "Fire detection, hose reels, emergency egress compliance, and 3-phase electrical distribution",
      "Full PRAZ, ZIMRA ITF263, and NSSA tender documentation packages",
    ],
    deliverables: [
      "Complete tender submission & priced BOQ compliant with PRAZ procurement rules",
      "Health, Safety & Environmental (HSE) site file with NSSA officer sign-off",
      "Monthly interim payment certificates reconciled with the client quantity surveyor",
      "As-built architectural, structural, and electrical drawings at practical completion",
    ],
    href: "/services/commercial",
    faqs: [
      {
        id: "com-1",
        question: "Is Multivate Construction registered for government and NGO commercial tenders?",
        answer:
          "As of Q1 2027, Multivate holds active PRAZ Category C registration (PRAZ/CON/2027/0418), CIFOZ membership, current ZIMRA ITF263 tax clearance, and NSSA clearance for public and institutional tenders.",
        asOfDate: "Q1 2027",
      },
      {
        id: "com-2",
        question: "How fast can you price a commercial Bill of Quantities (BOQ)?",
        answer:
          "We return a fully priced commercial BOQ and preliminary works programme within 5 working days of receiving complete architectural and structural tender drawings.",
        asOfDate: "Q1 2027",
      },
      {
        id: "com-3",
        question: "What contract forms do you work under for commercial builds?",
        answer:
          "We execute under NJCC, CIFOZ standard building contracts, or FIDIC Short Form (Green Book) with agreed retention percentages and defect liability periods.",
        asOfDate: "Q1 2027",
      },
    ],
  },
  {
    slug: "renovations",
    indexLabel: "03",
    name: "Renovations & Extensions",
    shortSummary:
      "Structural wall removals, steel I-beam openings, kitchen & bathroom overhauls, roof conversions, and double-storey extensions engineered without compromising existing structures.",
    heroSubheadline:
      "Structural remodeling, room additions, and full commercial or residential modernizations executed cleanly with fixed downtime windows.",
    typicalDuration: "4–18 weeks",
    typicalBudgetBand: "$8,500 – $135,000",
    heroImage: "/src/assets/images/masvingo_renovation_interior_1796362688298.jpg",
    heroImageAlt:
      "Completed structural home renovation in Masvingo showing an open-plan kitchen extension with exposed dark steel I-beam, large-format porcelain tiles, matte cabinetry, and black aluminum bifold doors",
    scopeOfWork: [
      "Load-bearing wall removals with engineered structural steel I-beam and padstone installations",
      "Room extensions, granny flats, covered verandas, and double-storey slab additions",
      "Complete kitchen, bathroom, and plumbing/electrical rewiring modernizations",
      "Roof structure repairs, asbestos-to-Chromadek conversions, and waterproofing",
      "Office and retail tenant fit-outs with strict handover deadlines",
    ],
    deliverables: [
      "Pre-contract structural & damp survey to expose hidden risks before pricing",
      "Itemized demolition, structural, and finishing BOQ with zero lump-sum guesswork",
      "Dust-contained work zones for occupied commercial or residential premises",
      "Certificate of electrical compliance and pressure-tested plumbing sign-off",
    ],
    href: "/services/renovations",
    faqs: [
      {
        id: "ren-1",
        question: "Do renovations require a structural engineer before removing interior walls?",
        answer:
          "Yes — any load-bearing wall removal requires a structural beam sizing calculation before demolition starts. As of Q1 2027, we include engineer coordination in our pre-contract survey within 7 working days.",
        asOfDate: "Q1 2027",
      },
      {
        id: "ren-2",
        question: "What is the minimum project size for a Multivate renovation?",
        answer:
          "Our dedicated renovation crews handle scopes starting from $8,500 USD (such as a full kitchen/bath overhaul or structural opening) up to $135,000+ whole-property modernizations.",
        asOfDate: "Q1 2027",
      },
    ],
  },
  {
    slug: "civil-works",
    indexLabel: "04",
    name: "Civil Works & Infrastructure",
    shortSummary:
      "Access roads, precast kerbing, stone-pitched stormwater drains, reinforced concrete box culverts, and stand water/sewer reticulation across Masvingo Province.",
    heroSubheadline:
      "Engineered roads, stormwater drainage, concrete culverts, and subdivision servicing built to Zimbabwe Ministry of Transport & municipal specs.",
    typicalDuration: "6–42 weeks",
    typicalBudgetBand: "$28,000 – $740,000+",
    heroImage: "/src/assets/images/masvingo_civil_works_1796362689557.jpg",
    heroImageAlt:
      "Completed civil works project in Masvingo Province featuring a newly surfaced asphalt access road, precast concrete kerbs, stone-pitched stormwater drain, and reinforced concrete box culvert during handover",
    scopeOfWork: [
      "Bulk earthworks, subgrade stabilization, gravel base compaction, and asphalt/surface dressing",
      "Precast concrete kerbing, interlocking heavy-duty paving, and industrial yards",
      "Stone-pitched stormwater drains, reinforced concrete box culverts, and gabion retaining walls",
      "Subdivision water reticulation, sewer lines, manholes, and pressure testing",
      "Compaction density testing (DCP / MOD AASHTO) certified by independent soils labs",
    ],
    deliverables: [
      "Surveyed setting-out levels and longitudinal section profiles",
      "Independent laboratory concrete cube (28-day) and layerworks compaction test results",
      "Traffic management and NSSA-compliant trench shoring safety plans",
      "Full municipal handover dossier and maintenance manual",
    ],
    href: "/services/civil-works",
    faqs: [
      {
        id: "civ-1",
        question: "Do you supply independent lab compaction and concrete cube tests?",
        answer:
          "Yes. As of Q1 2027, every road layerworks and reinforced culvert contract includes 7-day and 28-day concrete cube crushing certificates plus MDD compaction test sheets from an accredited Zimbabwe civil testing lab.",
        asOfDate: "Q1 2027",
      },
      {
        id: "civ-2",
        question: "Do you work outside Masvingo urban boundaries?",
        answer:
          "Yes — our civil teams mobilize across Masvingo Province (Chiredzi, Bikita, Gutu, Zvishavane, Mashava) as well as Harare and Bulawayo corridors for qualifying commercial and institutional civil contracts.",
        asOfDate: "Q1 2027",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
