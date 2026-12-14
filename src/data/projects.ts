export const PRIVATE_PROJECT_EVIDENCE_SOURCE = "Private evidence" as const

export const PROJECT_EVIDENCE_SOURCES = [
    "Public product",
    "Public source",
    PRIVATE_PROJECT_EVIDENCE_SOURCE,
] as const

export type ProjectEvidenceSource = typeof PROJECT_EVIDENCE_SOURCES[number]

export type ProjectEvidence = {
    label: string
    source: ProjectEvidenceSource
    supports: string
    url?: string
}

export const projects = [
    {
        title: "Open Narrative",
        slug: "open-narrative",
        description: "An AI writing tool that helps people review their drafts, adjust the tone and make their writing sound more natural.",
        longDescription: "Editing AI-generated text should not require switching between several tools. Open Narrative brings writing and editing together in one place.",
        challenges: [
            "Make it easy to review text and improve its tone.",
            "Help people keep the meaning of their original writing.",
            "Make account access and pricing clear."
        ],
        solutionSummary: "I built a writing editor where people can paste text, analyze it, and work toward a more natural version.",
        solutions: [
            "Built a central editor with separate actions for analyzing content and producing a more natural version.",
            "Designed a simple hierarchy around the text, word limit, and processing status.",
            "Integrated public access, registration, and pricing flows into a coherent SaaS experience."
        ],
        results: "The original review documented an editor, text analysis and rewriting. On December 14, 2026, both desktop and mobile browser checks failed to resolve the historical domain. The case study records the earlier implementation; no current service availability is claimed.",
        technologies: ["Next.js", "TypeScript", "OpenAI API", "Stripe", "Supabase"],
        evidence: [
            { label: "Historical product review", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "The earlier review documented the public product before its domain stopped resolving." },
            { label: "Historical editor review", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "The earlier implementation included a text editor; present availability is not verified." },
            { label: "Historical access and pricing review", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "The original interface presented access and pricing options." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-06-30",
        role: "Application design and development",
        status: "Historical case study · live domain unavailable",
        image: "/images/opennarrative.png",
        imageAlt: "Open Narrative homepage with its AI writing editor and primary call to action",
        github: "",
        demo: "",
        featured: true,
        category: "AI writing application"
    },
    {
        title: "Nativa Market",
        slug: "nativa-market",
        description: "An archived version of the online store, demonstrating product browsing, cart and checkout.",
        longDescription: "Nativa Market needed a simple way to show natural products online and let customers prepare an order.",
        challenges: [
            "Make products easy to find and compare.",
            "Keep the shopping experience clear on mobile.",
            "Prepare orders without requiring an online payment gateway."
        ],
        solutionSummary: "I designed and built a store with product browsing, a shopping cart and a checkout that guides customers toward WhatsApp confirmation.",
        solutions: [
            "Organized the system by feature on Next.js 16, React 19, PostgreSQL, Supabase, and Drizzle, with protected server-side administrative actions.",
            "Designed a checkout that separates customer details, delivery, payment choice, and a clear order summary before WhatsApp confirmation; current verification stops before submitting an order.",
            "Redesigned the store with a boutique visual direction, touch carousels, complete image framing, and responsive catalogue, cart, checkout, and confirmation flows.",
            "Implemented canonicals, a dynamic sitemap, category routes, and OnlineStore, Product, Offer, and BreadcrumbList structured data, with noindex rules for private flows."
        ],
        results: "The public demo lets visitors browse products, add them to a cart and review checkout totals. This was checked on October 11, 2026. No order or payment was submitted; the current operation of the order database and administration was not verified. The original client engagement has ended; this case describes the October 2026 store version, not a current artisan-store redesign.",
        technologies: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Drizzle ORM", "Motion"],
        evidence: [
            { label: "Public Vercel demonstration", source: "Public product", supports: "The storefront and catalogue load on the Vercel URL.", url: "https://nativa-gamma.vercel.app/" },
            { label: "Cart and checkout experience", source: "Public product", supports: "Public review reached checkout after adding a product; order submission and persistence were not tested.", url: "https://nativa-gamma.vercel.app/carrito" },
            { label: "Historical implementation", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "The original project included backend and administrative work; their current operational status is not certified by this demo review." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-10-11",
        role: "Store design and development",
        status: "Archived store demo · original engagement closed",
        image: "/images/review-2026-12-14/nativa-market.jpg",
        imageAlt: "Nativa Market ecommerce storefront showing its natural-products catalogue",
        github: "",
        demo: "https://nativa-gamma.vercel.app/",
        featured: true,
        category: "Online store demo"
    },
    {
        title: "Mandalas Hostal",
        slug: "mandalas-hostal",
        description: "A website that helps travelers explore two hostels, book directly and contact the business. It also connects reservation information for staff.",
        longDescription: "Mandalas has two hostels with different personalities: one in town and one in a quieter lakeside setting. Travelers needed an easy way to choose the right stay and book it.",
        challenges: [
            "Present both hostels under one recognizable brand.",
            "Make direct reservations easy to find.",
            "Help the business understand which parts of the site lead to booking or contact."
        ],
        solutionSummary: "I built a website that introduces both hostels, connects guests to their direct booking pages and helps staff view reservation information. Anonymous analytics track booking and contact intent.",
        solutions: [
            "Designed a comparative homepage that introduces both properties in the first viewport.",
            "Connected each property to its Cloudbeds booking engine and implemented a read-only server-side client with a dashboard, room mapping, and operational tools.",
            "Combined Vercel Analytics and PostHog to measure visits and conversion intent through booking_intent and whatsapp_intent events, without autocapture, personal profiles, or session recordings; Playwright protects critical public journeys."
        ],
        results: "The public homepage reviewed in December introduces both properties, offers a guided choice and links to their Cloudbeds booking flows. The documented analytics track intent rather than confirmed sales; no reservation or staff operation was tested during this review.",
        technologies: ["Next.js 16", "TypeScript", "Cloudbeds API", "PostHog", "Vercel Analytics", "Playwright"],
        evidence: [
            { label: "Production domain", source: "Public product", supports: "The hospitality website is live on its own domain.", url: "https://www.mandalashostels.com/" },
            { label: "Direct Cloudbeds bookings", source: "Public product", supports: "Property pages connect visitors to direct booking flows.", url: "https://www.mandalashostels.com/pueblo" },
            { label: "Read-only Cloudbeds integration", source: "Public source", supports: "The source includes a read-only Cloudbeds integration layer.", url: "https://github.com/pascal1010100/mandalas/tree/main/src/infrastructure/cloudbeds" },
            { label: "Analytics and Speed Insights", source: "Public source", supports: "The application installs the documented analytics tooling.", url: "https://github.com/pascal1010100/mandalas/blob/main/src/app/layout.tsx" },
            { label: "Anonymous PostHog analytics", source: "Public source", supports: "The analytics configuration disables personal profiles and session recording.", url: "https://github.com/pascal1010100/mandalas/blob/main/instrumentation-client.ts" },
            { label: "Conversion-intent events", source: "Public source", supports: "The implementation defines booking and WhatsApp intent events.", url: "https://github.com/pascal1010100/mandalas/blob/main/src/lib/analytics.ts" },
            { label: "Critical-route smoke tests", source: "Public source", supports: "Playwright tests cover critical public journeys.", url: "https://github.com/pascal1010100/mandalas/blob/main/tests/e2e/public-site.spec.ts" }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-07-14",
        role: "Website redesign, development and booking integration",
        status: "Live website · operational integration evolving",
        image: "/images/review-2026-12-14/mandalas-hostal.jpg",
        imageAlt: "Mandalas Hostal website introducing its two Lake Atitlán properties",
        github: "https://github.com/pascal1010100/mandalas",
        demo: "https://www.mandalashostels.com/",
        featured: true,
        category: "Hostel website and bookings"
    },
    {
        title: "Not Your Money Laundry",
        slug: "not-your-money-laundry",
        description: "A web application that lets customers request laundry pickup, choose a service and coordinate delivery through WhatsApp.",
        longDescription: "Coordinating laundry pickups through messages can become confusing. Customers and staff need to agree on services, pickup details and pricing.",
        challenges: [
            "Collect pickup details without a long form.",
            "Explain pricing before the final weight is known.",
            "Keep each request connected to the right laundry bag."
        ],
        solutionSummary: "I created a guided request form that collects service and pickup details and prepares a clear WhatsApp message for the business.",
        solutions: [
            "Built a step-by-step flow for service, pickup, care instructions, and confirmation.",
            "Designed a readable ticket that summarizes the request and prepares the WhatsApp message.",
            "Added unit and end-to-end test foundations to protect the core journey."
        ],
        results: "The original reviewed MVP guided customers through a pickup request and prepared WhatsApp coordination without upfront payment. The current public homepage loaded on December 14 and describes local pickup, bag tracking and a final weight-based total. The request submission and delivery flow were not tested.",
        technologies: ["Next.js", "TypeScript", "Supabase", "Zod", "Playwright"],
        evidence: [
            { label: "Operational public demo", source: "Public product", supports: "The laundry request MVP is publicly accessible.", url: "https://not-your-money-laundry.vercel.app/" },
            { label: "Functional guided flow", source: "Public product", supports: "Customers can move through the guided request flow.", url: "https://not-your-money-laundry.vercel.app/" },
            { label: "Unit and E2E tests", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "Private test suites support the documented core-journey coverage." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-06-30",
        role: "Application design and development",
        status: "Public website · request flow review pending",
        image: "/images/review-2026-12-14/not-your-money-laundry.jpg",
        imageAlt: "Not Your Money Laundry homepage presenting its pickup service and workflow",
        github: "",
        demo: "https://not-your-money-laundry.vercel.app/",
        featured: true,
        category: "Service request application"
    },
    {
        title: "Nómada Fantasma",
        slug: "nomada-fantasma",
        description: "A bilingual travel website that helps visitors find tours, transportation and places to explore in Guatemala.",
        longDescription: "Travel information around Guatemala is often spread across messages, social media and personal recommendations. Travelers need one place to explore their options.",
        challenges: [
            "Bring tours, transport and useful places together.",
            "Make the site accessible in Spanish and English.",
            "Keep location and booking information verifiable."
        ],
        solutionSummary: "I built a bilingual travel website with an interactive map, tour catalogue and transportation options.",
        solutions: [
            "Structured the platform around three decisions: experiences, transportation, and map.",
            "Implemented internationalization with language-based routes and localized content.",
            "Added testing, release verification, and a Leaflet-based geographic layer."
        ],
        results: "The website is live on its own domain with Spanish and English navigation, a map of San Pedro and ways to explore tours and transportation.",
        technologies: ["Next.js", "TypeScript", "Supabase", "Leaflet", "next-intl"],
        evidence: [
            { label: "Production domain", source: "Public product", supports: "The travel platform is live on its own domain.", url: "https://nomadafantasma.com/es" },
            { label: "Public implementation", source: "Public source", supports: "The application implementation is publicly reviewable.", url: "https://github.com/pascal1010100/nomada-fantasma" },
            { label: "Bilingual map and routes", source: "Public product", supports: "The public product includes localized routes and a San Pedro map.", url: "https://nomadafantasma.com/es/mapa?town=san-pedro" }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-06-30",
        role: "Website, map and application development",
        status: "Public platform evolving",
        image: "/images/review-2026-12-14/nomada-fantasma.jpg",
        imageAlt: "Nómada Fantasma Spanish homepage presenting routes, experiences and transportation",
        github: "https://github.com/pascal1010100/nomada-fantasma",
        demo: "https://nomadafantasma.com/es",
        featured: false,
        category: "Travel website and map"
    },
    {
        title: "GuateRaw Travel",
        slug: "guateraw-travel",
        description: "An English-language travel website presenting diving, cultural experiences and private transfers around Lake Atitlán.",
        longDescription: "GuateRaw Travel needed a clearer online presence for international visitors interested in diving and other experiences around Lake Atitlán.",
        challenges: [
            "Explain experiences, packages and pricing clearly.",
            "Help international travelers find the website through relevant searches.",
            "Connect visitors to existing booking options without building a new reservation system."
        ],
        solutionSummary: "I built an English-language travel website with dedicated experience pages, booking guidance and inquiry paths.",
        solutions: [
            "Built an English-language Astro website with dedicated experience and transfer pages.",
            "Distinguished direct Recurrente checkout for learn-to-dive from services that require an inquiry, and retreat concepts that are still in development.",
            "Implemented social metadata, sitemap, canonicals, FAQs, and TravelAgency, Service, Offer, and FAQPage structured data, together with Vercel Analytics for traffic observation."
        ],
        results: "The public pages reviewed in December present diving, Santiago cultural experiences, private transfers, and two retreat concepts in development. The booking information distinguishes the learn-to-dive checkout from inquiry-only services. No payment, availability, or search outcome was tested.",
        technologies: ["Astro 7", "TypeScript", "Schema.org", "Vercel Analytics", "Recurrente", "Google Search Console"],
        evidence: [
            { label: "Production domain", source: "Public product", supports: "The commercial travel site is live on its own domain.", url: "https://guaterawtravel.com/" },
            { label: "Catalogue and booking paths", source: "Public product", supports: "The public experience presents the catalogue and routes visitors toward booking.", url: "https://guaterawtravel.com/experiences/" },
            { label: "Current booking guidance", source: "Public product", supports: "The site distinguishes direct checkout, enquiries and retreats in development.", url: "https://guaterawtravel.com/booking-information/" },
            { label: "SEO and structured data", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "Private implementation evidence supports the documented technical SEO work." },
            { label: "Vercel Analytics and metadata", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "Private implementation evidence supports the documented analytics and metadata setup." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-07-14",
        role: "Website design, development and search optimization",
        status: "Live website · SEO under observation",
        image: "/images/review-2026-12-14/guateraw-travel.jpg",
        imageAlt: "GuateRaw Travel landing page presenting Lake Atitlán diving experiences",
        github: "",
        demo: "https://guaterawtravel.com/",
        featured: false,
        category: "Travel and bookings"
    }
,
{
    title: "Taylor Warner Digital",
    slug: "taylor-warner-digital",
    description: "An English-language service website for a fractional project and client leadership practice.",
    longDescription: "The practice needed a clear online introduction to its services and a direct route for potential clients to start a conversation.",
    challenges: [
        "Explain the offer in accessible language.",
        "Keep the visual identity personal and professional.",
        "Make contact straightforward."
    ],
    solutionSummary: "I developed a responsive commercial website with service information, a personal introduction and direct contact paths.",
    solutions: [
        "Structured the public site around the business offer and service navigation.",
        "Implemented a responsive presentation using the project's own visual identity.",
        "Connected the contact section to the documented email and Upwork destinations."
    ],
    results: "Vercel records a ready production deployment from November 6, 2026, with the business domain configured. The implementation and original social cover were reviewed in the repository on December 14. Both desktop and mobile homepages loaded on December 14. The automated browser encountered a YouTube verification screen in the embedded video; the current services section is used as the cover instead of the blocked video. No client outcome measurements were performed.",
    technologies: [
        "Next.js",
        "React",
        "TypeScript"
    ],
    evidence: [
        {
            label: "Production deployment record",
            source: "Private evidence",
            supports: "Vercel lists a ready production deployment from the main branch at commit 27b7e687."
        },
        {
            label: "Website implementation",
            source: "Private evidence",
            supports: "The repository contains the homepage and typed service and contact configuration."
        },
        {
            label: "Current services capture",
            source: "Private evidence",
            supports: "The displayed cover is a browser screenshot of the live services section on December 14."
        }
    ] satisfies ProjectEvidence[],
    verifiedAt: "2026-12-14",
    role: "Website design and development",
    status: "Public website · video check pending",
    image: "/images/review-2026-12-14/taylor-services.jpg",
    imageAlt: "Taylor Warner Digital current services page with its cream and green visual identity",
    github: "",
    demo: "https://taylorwarnerdigital.com/",
    featured: false,
    category: "Professional services website"
},
{
    title: "Taller Caos",
    slug: "taller-caos",
    description: "An interactive concept website for an independent artisan workshop, presenting its creative process and a way to prepare a project brief.",
    longDescription: "The design explores how to communicate the intention, material and transformation behind individual handmade pieces.",
    challenges: [
        "Communicate the workshop's creative process.",
        "Present concept studies without misrepresenting them as actual finished commissions.",
        "Make it possible to prepare an inquiry without storing personal data."
    ],
    solutionSummary: "I developed a visual web experience that connects the artisan process to a browser-based brief configurator.",
    solutions: [
        "Created a narrative around intention, material, transformation and the individual piece.",
        "Presented clearly identified conceptual visual studies.",
        "Implemented a client-side brief flow without an application database or authentication."
    ],
    results: "A ready production-target deployment is listed in Vercel. The current repository documents the concept and local brief flow. Both public homepages loaded on December 14. The work is presented as a design concept; client approval of the final website was not verified.",
    technologies: [
        "Next.js",
        "React",
        "TypeScript"
    ],
    evidence: [
        {
            label: "Deployment record",
            source: "Private evidence",
            supports: "Vercel lists a ready production-target deployment for Taller Caos."
        },
        {
            label: "Implementation and scope",
            source: "Private evidence",
            supports: "The repository documents a client-side brief configurator without personal-data storage."
        },
        {
            label: "Current website capture",
            source: "Private evidence",
            supports: "The cover is a browser screenshot of the publicly accessible concept on December 14, not evidence of a finished commission."
        }
    ] satisfies ProjectEvidence[],
    verifiedAt: "2026-12-14",
    role: "Interactive website design and development",
    status: "Design concept · deployment recorded",
    image: "/images/review-2026-12-14/taller-caos-hero.jpg",
    imageAlt: "Taller Caos concept website hero, La materia se rebela, with its workshop atmosphere",
    github: "",
    demo: "https://taller-caos.vercel.app/",
    featured: false,
    category: "Interactive artisan website concept"
}
,
{
    title: "Simbiosis",
    slug: "simbiosis",
    description: "A digital experience that brings business consulting and technology together.",
    longDescription: "An independent collaborative initiative exploring how practical business guidance and digital solutions can support businesses at different stages.",
    challenges: [
        "Explain two complementary disciplines as one coherent offer.",
        "Create an immersive experience without obscuring the business message.",
        "Make the interactive experience usable on smaller screens."
    ],
    solutionSummary: "I developed a visual commercial experience with a generative hero, interactive solution exploration and a clear explanation of the working approach.",
    solutions: [
        "Built a procedural visual field with a static visual fallback.",
        "Structured the consulting and technology offers around business needs.",
        "Implemented an interactive experience using Astro, TypeScript and CSS."
    ],
    results: "A ready production deployment is recorded in Vercel and the main source contains the Simbiosis commercial experience. The public homepage loaded in desktop and mobile Chromium on December 14; the cover now shows the actual website hero. This is an independent initiative, not a claim of client results.",
    technologies: [
        "Astro",
        "TypeScript",
        "Canvas 2D",
        "CSS"
    ],
    evidence: [
        {
            label: "Production deployment",
            source: "Private evidence",
            supports: "Vercel lists a ready production deployment at revision e5387b02."
        },
        {
            label: "Commercial experience",
            source: "Private evidence",
            supports: "Main source documents consulting, technology, and the interactive solution explorer."
        },
        {
            label: "Current website capture",
            source: "Private evidence",
            supports: "The displayed image is an unchanged desktop browser screenshot of the published website."
        }
    ] satisfies ProjectEvidence[],
    verifiedAt: "2026-12-14",
    role: "Interactive experience design and web development",
    status: "Independent initiative · deployed",
    image: "/images/review-2026-12-14/simbiosis-hero.jpg",
    imageAlt: "Simbiosis website hero with its generative network and commercial introduction",
    github: "",
    demo: "https://carolina-jose.vercel.app/",
    featured: false,
    category: "Consulting and technology website"
}
]
