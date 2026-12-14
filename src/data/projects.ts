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
        results: "The public website includes an interactive editor, text analysis and a rewriting flow. Visitors can explore the product themselves.",
        technologies: ["Next.js", "TypeScript", "OpenAI API", "Stripe", "Supabase"],
        evidence: [
            { label: "Operational public product", source: "Public product", supports: "The product is publicly available.", url: "https://opennarrative.co/" },
            { label: "Interactive editor available", source: "Public product", supports: "The public experience includes a text editor.", url: "https://opennarrative.co/" },
            { label: "Access and pricing flows", source: "Public product", supports: "The product publishes access and pricing options.", url: "https://opennarrative.co/pricing" }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-06-30",
        role: "Application design and development",
        status: "Public product in operation",
        image: "/images/opennarrative.png",
        imageAlt: "Open Narrative homepage with its AI writing editor and primary call to action",
        github: "",
        demo: "https://opennarrative.co/",
        featured: true,
        category: "AI writing application"
    },
    {
        title: "Nativa Market",
        slug: "nativa-market",
        description: "An online store demo for browsing natural products, adding them to a cart and exploring checkout.",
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
        results: "The public demo lets visitors browse products, add them to a cart and review checkout totals. This was checked on October 11, 2026. No order or payment was submitted; the current operation of the order database and administration was not verified. The original client engagement has ended.",
        technologies: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Drizzle ORM", "Motion"],
        evidence: [
            { label: "Public Vercel demonstration", source: "Public product", supports: "The storefront and catalogue load on the Vercel URL.", url: "https://nativa-gamma.vercel.app/" },
            { label: "Cart and checkout experience", source: "Public product", supports: "Public review reached checkout after adding a product; order submission and persistence were not tested.", url: "https://nativa-gamma.vercel.app/carrito" },
            { label: "Historical implementation", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "The original project included backend and administrative work; their current operational status is not certified by this demo review." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-10-11",
        role: "Store design and development",
        status: "Public demo · original engagement closed",
        image: "/images/nativa-market.png",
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
        results: "The website is live on its own domain. Guests can explore both properties and go directly to their booking flows. The site measures booking and contact intent, not confirmed sales.",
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
        image: "/images/mandalas.png",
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
        results: "The deployed application lets customers prepare a laundry request and continue coordination through WhatsApp, without paying upfront.",
        technologies: ["Next.js", "TypeScript", "Supabase", "Zod", "Playwright"],
        evidence: [
            { label: "Operational public demo", source: "Public product", supports: "The laundry request MVP is publicly accessible.", url: "https://not-your-money-laundry.vercel.app/" },
            { label: "Functional guided flow", source: "Public product", supports: "Customers can move through the guided request flow.", url: "https://not-your-money-laundry.vercel.app/" },
            { label: "Unit and E2E tests", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "Private test suites support the documented core-journey coverage." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-06-30",
        role: "Application design and development",
        status: "Deployed MVP",
        image: "/images/not-your-money-laundry.png",
        imageAlt: "Not Your Money Laundry interface for configuring a pickup request",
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
        image: "/images/nomadguide.png",
        imageAlt: "Nómada Fantasma travel platform with Guatemala experiences and map navigation",
        github: "https://github.com/pascal1010100/nomada-fantasma",
        demo: "https://nomadafantasma.com/es",
        featured: false,
        category: "Travel website and map"
    },
    {
        title: "GuateRaw Travel",
        slug: "guateraw-travel",
        description: "A website for international travelers to discover and book diving experiences, stays and transportation around Lake Atitlán.",
        longDescription: "GuateRaw Travel needed a clearer online presence for international visitors interested in diving and other experiences around Lake Atitlán.",
        challenges: [
            "Explain experiences, packages and pricing clearly.",
            "Help international travelers find the website through relevant searches.",
            "Connect visitors to existing booking options without building a new reservation system."
        ],
        solutionSummary: "I built an English-language website that presents travel experiences and connects visitors to Recurrente bookings or WhatsApp. I also prepared the site for relevant search queries.",
        solutions: [
            "Built a static English-language landing page with Astro, its own domain, and a hierarchy focused on search and conversion.",
            "Synchronized three commercial options with Recurrente and made the transition to its booking flow explicit.",
            "Implemented social metadata, sitemap, canonicals, FAQs, and TravelAgency, Service, Offer, and FAQPage structured data, together with Vercel Analytics for traffic observation."
        ],
        results: "The website is live on its own domain with three verified commercial options and links to Recurrente or WhatsApp. Search performance is still being observed.",
        technologies: ["Astro 7", "TypeScript", "Schema.org", "Vercel Analytics", "Recurrente", "Google Search Console"],
        evidence: [
            { label: "Production domain", source: "Public product", supports: "The commercial travel site is live on its own domain.", url: "https://guaterawtravel.com/" },
            { label: "Catalogue and booking paths", source: "Public product", supports: "The public experience presents the catalogue and routes visitors toward booking.", url: "https://guaterawtravel.com/#experiencias" },
            { label: "SEO and structured data", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "Private implementation evidence supports the documented technical SEO work." },
            { label: "Vercel Analytics and metadata", source: PRIVATE_PROJECT_EVIDENCE_SOURCE, supports: "Private implementation evidence supports the documented analytics and metadata setup." }
        ] satisfies ProjectEvidence[],
        verifiedAt: "2026-07-14",
        role: "Website design, development and search optimization",
        status: "Live website · SEO under observation",
        image: "/images/guateraw-travel.png",
        imageAlt: "GuateRaw Travel landing page presenting Lake Atitlán diving experiences",
        github: "",
        demo: "https://guaterawtravel.com/",
        featured: false,
        category: "Travel and bookings"
    }
]
