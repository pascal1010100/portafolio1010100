export type JourneyStep = readonly [icon: string, title: string, description: string]
export type ProjectStory = {headline:string;need:string;build:string;available:string;scope:string;journey:readonly JourneyStep[]}
export const projectStories:Record<string,ProjectStory> = {
  "mandalas-hostal": {
    "headline": "Two hostels. One easy way to choose a stay.",
    "need": "Travelers needed to understand the difference between the two properties before making a reservation.",
    "build": "One website introduces both hostels and connects each to its direct booking page. Staff reservation tools and booking-intent analytics support the business.",
    "available": "Explore both properties, compare their atmosphere and reach their booking pages.",
    "scope": "Live website. Reservations and staff operations were not tested in the latest review.",
    "journey": [
      [
        "compass",
        "Explore",
        "Discover both hostels."
      ],
      [
        "hotel",
        "Choose",
        "Find the stay that suits you."
      ],
      [
        "calendar",
        "Book directly",
        "Continue to the property's booking page."
      ]
    ]
  },
  "nomada-fantasma": {
    "headline": "Discover Guatemala without searching everywhere.",
    "need": "Travelers often piece together tours, transport and places to visit from separate messages and recommendations.",
    "build": "A bilingual platform brings a tour catalogue, transportation options and a local map together.",
    "available": "Browse experiences, transport and the map in Spanish or English.",
    "scope": "Public platform, still evolving.",
    "journey": [
      [
        "globe",
        "Discover",
        "Browse in your language."
      ],
      [
        "map",
        "Explore",
        "Find places, tours and transport."
      ],
      [
        "route",
        "Plan",
        "Choose your next experience."
      ]
    ]
  },
  "guateraw-travel": {
    "headline": "A clearer path from discovery to adventure.",
    "need": "International travelers needed a simple way to understand the experiences around Lake Atitlán and how to arrange them.",
    "build": "Dedicated experience pages explain what is offered and whether to book online or contact the business.",
    "available": "Explore diving, cultural experiences and transfers. Learn-to-dive has a checkout link; other services may require an inquiry.",
    "scope": "Live website. Payments and availability were not tested.",
    "journey": [
      [
        "compass",
        "Discover",
        "Explore the experiences."
      ],
      [
        "book",
        "Understand",
        "Review the activity and booking guidance."
      ],
      [
        "message",
        "Take the next step",
        "Follow the checkout or inquiry path."
      ]
    ]
  },
  "not-your-money-laundry": {
    "headline": "Laundry pickup, without a long conversation.",
    "need": "Pickup requests can become confusing when service choices, locations and instructions are scattered across messages.",
    "build": "A guided request collects the details and prepares a clear summary for WhatsApp coordination.",
    "available": "The current site explains pickup, bag tracking and weight-based pricing.",
    "scope": "Public website. The original request flow is documented; submission and delivery were not re-tested.",
    "journey": [
      [
        "bag",
        "Choose",
        "Select a laundry service."
      ],
      [
        "pin",
        "Arrange pickup",
        "Add pickup and care details."
      ],
      [
        "message",
        "Confirm",
        "Prepare the request for WhatsApp."
      ]
    ]
  },
  "nativa-market": {
    "headline": "From finding a product to preparing an order.",
    "need": "The original store needed an easy way to show natural products and help customers organize purchases from a phone.",
    "build": "A responsive catalogue, cart and checkout guide customers toward WhatsApp order confirmation.",
    "available": "Explore the archived store demo, browse products and review the cart.",
    "scope": "Archived October store version. No orders or payments were submitted; this is not the current artisan-store redesign.",
    "journey": [
      [
        "search",
        "Browse",
        "Find products in the catalogue."
      ],
      [
        "cart",
        "Build your order",
        "Add products to the cart."
      ],
      [
        "message",
        "Review",
        "Prepare the order for confirmation."
      ]
    ]
  },
  "open-narrative": {
    "headline": "A writing workspace that brings editing together.",
    "need": "Writers needed a single place to review AI-generated drafts and refine their tone.",
    "build": "The original editor combined text input, analysis and rewriting in one workspace.",
    "available": "This case documents the original interface and editing flow.",
    "scope": "Historical case study. The public domain did not resolve in the latest review.",
    "journey": [
      [
        "file",
        "Write",
        "Start with a draft."
      ],
      [
        "scan",
        "Analyze",
        "Review the text."
      ],
      [
        "spark",
        "Refine",
        "Work toward a more natural version."
      ]
    ]
  },
  "taylor-warner-digital": {
    "headline": "Make professional expertise easy to understand.",
    "need": "Potential clients needed to quickly understand Taylor's services and know how to get in touch.",
    "build": "A responsive website presents her expertise, service offerings and contact paths in a consistent personal identity.",
    "available": "Explore the service pages and learn how to contact the practice.",
    "scope": "Public website. Embedded video still needs independent verification.",
    "journey": [
      [
        "book",
        "Understand",
        "Read about the services."
      ],
      [
        "users",
        "Find the fit",
        "Learn what support is offered."
      ],
      [
        "mail",
        "Get in touch",
        "Follow the contact options."
      ]
    ]
  },
  "taller-caos": {
    "headline": "An artisan's process becomes a digital experience.",
    "need": "The workshop concept needed to communicate the intention and transformation behind individual handmade pieces.",
    "build": "An expressive visual narrative leads into a browser-based tool for preparing a creative brief.",
    "available": "Explore the manifesto, conceptual visual studies and brief configurator.",
    "scope": "Public design concept; final client approval has not been verified.",
    "journey": [
      [
        "gem",
        "Discover",
        "Explore the material and artistic vision."
      ],
      [
        "layers",
        "Understand",
        "Follow the creative process."
      ],
      [
        "pencil",
        "Create an intention",
        "Prepare an individual brief."
      ]
    ]
  },
  "simbiosis": {
    "headline": "Business guidance and technology, working together.",
    "need": "Our independent initiative needed to explain how two different disciplines can help businesses at different stages.",
    "build": "An organic, generative visual experience introduces the offer and guides visitors through consulting and technology solutions.",
    "available": "Explore the business needs, service options and shared working approach.",
    "scope": "Independent initiative with a public website; no client outcomes are claimed.",
    "journey": [
      [
        "compass",
        "Identify",
        "Find the stage of your business."
      ],
      [
        "layers",
        "Explore",
        "Discover consulting and technology options."
      ],
      [
        "message",
        "Connect",
        "Start a conversation about your needs."
      ]
    ]
  }
}
