const image = (path) => `/assets/${path}`;

export const menus = {
  services: {
    label: "Core Services",
    allLabel: "View all services",
    allUrl: "https://riseatseven.com/services/",
    defaultImage: image("industries-b2b.png"),
    columns: [
      [
        {
          title: "Search & Growth Strategy",
          url: "https://riseatseven.com/services/strategy-growth/",
          image: image("service-strategy.png")
        },
        {
          title: "Onsite SEO",
          url: "https://riseatseven.com/services/onsite-seo/",
          image: image("service-onsite-seo.png")
        },
        {
          title: "Content Experience",
          url: "https://riseatseven.com/services/content-experience/",
          image: image("service-content-experience.png")
        },
        {
          title: "B2B Marketing",
          url: "https://riseatseven.com/services/b2b-marketing/",
          image: image("industries-b2b.png")
        }
      ],
      [
        {
          title: "Digital PR",
          url: "https://riseatseven.com/services/digital-pr/",
          image: image("service-digital-pr.png")
        },
        {
          title: "Social Media & Campaigns",
          url: "https://riseatseven.com/services/social/",
          image: image("service-social.png")
        },
        {
          title: "Data & Insights",
          url: "https://riseatseven.com/services/data-insights/",
          image: image("service-data.png")
        },
        {
          title: "Social SEO/Search",
          url: "https://riseatseven.com/services/social-seo-tiktok-youtube/",
          image: image("service-social-seo.png")
        }
      ]
    ]
  },
  industries: {
    optionSize: "34px",
    defaultImage: image("industries-b2b.png"),
    columns: [
      [
        {
          title: "B2B Marketing",
          url: "https://riseatseven.com/services/b2b-marketing/",
          image: image("industries-b2b.png")
        }
      ]
    ]
  },
  international: {
    optionSize: "34px",
    columns: [
      [
        {
          title: "US Digital PR",
          url: "https://riseatseven.com/international/us-digital-pr/",
          image: image("hero-home.png")
        },
        {
          title: "Spain Digital PR",
          url: "https://riseatseven.com/spain-digital-pr/",
          image: image("hero-home.png")
        },
        {
          title: "Germany Digital PR",
          url: "https://riseatseven.com/germany-digital-pr/",
          image: image("service-strategy.png")
        },
        {
          title: "Netherlands Digital PR",
          url: "https://riseatseven.com/netherlands-digital-pr/",
          image: image("about.png")
        }
      ]
    ]
  },
  about: {
    optionSize: "34px",
    columns: [
      [
        {
          title: "About Us",
          url: "https://riseatseven.com/about/",
          image: image("about.png")
        },
        {
          title: "Meet The Risers",
          url: "https://riseatseven.com/meet-the-team/",
          image: image("hero-home.png")
        },
        {
          title: "Culture",
          url: "https://riseatseven.com/culture/",
          image: image("service-social.png")
        },
        {
          title: "Testimonials",
          url: "https://riseatseven.com/testimonials/",
          image: image("service-b2b.png")
        }
      ]
    ]
  }
};

export const desktopLinks = [
  {
    label: "Services",
    url: "https://riseatseven.com/services/",
    menu: "services"
  },
  {
    label: "Industries",
    url: "https://riseatseven.com/services/b2b-marketing/",
    menu: "industries"
  },
  {
    label: "International",
    url: "https://riseatseven.com/international/",
    menu: "international"
  },
  {
    label: "About",
    url: "https://riseatseven.com/about/",
    menu: "about"
  },
  {
    label: "Work",
    url: "https://riseatseven.com/work/",
    badge: "25"
  },
  {
    label: "Careers",
    url: "https://riseatseven.com/careers/"
  },
  {
    label: "Blog",
    url: "https://riseatseven.com/blog/"
  },
  {
    label: "Webinar",
    url: "https://riseatseven.com/webinars/"
  }
];

export const mobileStandaloneLinks = [
  {
    label: "Work",
    url: "https://riseatseven.com/work/"
  },
  {
    label: "Careers",
    url: "https://riseatseven.com/careers/"
  },
  {
    label: "Blog",
    url: "https://riseatseven.com/blog/"
  }
];

export const agencyLogos = [
  { key: "capitalone", name: "Capital One", domain: "capitalone.com" },
  { key: "redbull", name: "Red Bull", domain: "redbull.com" },
  { key: "jd", name: "JD Sports", domain: "jdsports.co.uk" },
  { key: "kroger", name: "Kroger", domain: "kroger.com" },
  { key: "hubspot", name: "HubSpot", domain: "hubspot.com" },
  { key: "sixt", name: "SIXT", domain: "sixt.com" },
  { key: "sharkninja", name: "SharkNinja", domain: "sharkninja.com" },
  { key: "emirates", name: "Emirates", domain: "emirates.com" }
];

export const featuredCases = [
  {
    id: "sixt",
    category: "Car rental",
    brand: "SIXT",
    years: "[2023-2025]",
    summary: "An extra 3m clicks regionally through SEO",
    url: "https://riseatseven.com/work/sixt/",
    image: "/assets/Emirates-airpline-in-flight.png",
    overlayColor: "#ecd0bb"
  },
  {
    id: "dojo-b2b",
    category: "Card machines",
    brand: "Dojo - B2B",
    years: "[2021-2025]",
    summary: "A B2B success story for Dojo card machines",
    url: "https://riseatseven.com/work/dojo/",
    image: "/assets/Screenshot-2025-07-01-at-21.36.35.webp",
    overlayColor: "#9dd9cb"
  },
  {
    id: "magnet-trade-b2b",
    category: "B2B",
    brand: "Magnet Trade - B2B",
    years: "[2023-2024]",
    summary: "Driving B2B category demand for trade-led audiences",
    url: "https://riseatseven.com/work/",
    image: "/assets/RedBull-Instagram-Post-45.webp",
    overlayColor: "#f4df55"
  },
  {
    id: "leading-esim-global",
    category: "Telecom",
    brand: "Leading E Sim brand globally",
    years: "[2023-2025]",
    summary: "Scaling global eSIM discovery across high-intent markets",
    url: "https://riseatseven.com/work/",
    image: "/assets/service-b2b.png",
    overlayColor: "#ff8768"
  },
  {
    id: "jd-sports",
    category: "Sports retail",
    brand: "JD Sports",
    years: "[2025]",
    summary: "65% up YoY in clicks for JDSports FR, IT, ES",
    url: "https://riseatseven.com/work/jd-sports/",
    image: "/assets/service-social.png",
    overlayColor: "#d0d8ff"
  },
  {
    id: "parkdean-resorts-1",
    category: "Hospitality",
    brand: "Parkdean Resorts",
    years: "[2019-2025]",
    summary: "Driving shoulder-season demand through category-first SEO",
    url: "https://riseatseven.com/work/",
    image: "/assets/spaseekers.png",
    overlayColor: "#c4e1ff"
  },
  {
    id: "pooky",
    category: "Home decor",
    brand: "Pooky",
    years: "[2025]",
    summary: "Owning category moments for premium home inspiration",
    url: "https://riseatseven.com/work/",
    image: "/assets/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.webp",
    overlayColor: "#ffe2a8"
  },
  {
    id: "parkdean-resorts-2",
    category: "Hospitality",
    brand: "Parkdean Resorts",
    years: "[2019-2025]",
    summary: "Category authority that keeps holiday searches compounding",
    url: "https://riseatseven.com/work/",
    image: "/assets/spaseekers.png",
    overlayColor: "#c4e1ff"
  },
  {
    id: "revolution-beauty",
    category: "Beauty",
    brand: "Revolution Beauty",
    years: "[2022-2025]",
    summary: "Building the UK's leading beauty dupe brand",
    url: "https://riseatseven.com/work/revolution-beauty/",
    image: "/assets/RedBull-Instagram-Post-45.webp",
    overlayColor: "#efbcc6"
  },
  {
    id: "lloyds-pharmacy",
    category: "Healthcare",
    brand: "Lloyds Pharmacy",
    years: "[2022-23]",
    summary: "Owning high-intent journeys for pharmacy essentials",
    url: "https://riseatseven.com/work/",
    image: "/assets/service-onsite-seo.png",
    overlayColor: "#d6f4c9"
  },
  {
    id: "prettylittlething",
    category: "Fashion",
    brand: "PrettyLittleThing",
    years: "[2021-2023]",
    summary: "Driving discovery for everything \"outfits\" for PLT",
    url: "https://riseatseven.com/work/",
    image: "/assets/unnamed-6.webp",
    overlayColor: "#efbcc6"
  }
];

export const servicePills = [
  "Digital PR",
  "Organic Social & Content",
  "Search & Growth Strategy",
  "Content Experience",
  "Data & Insights",
  "Onsite SEO"
];

export const heroAwardLogos = [
  "/assets/logo-uk-search-awards.png",
  "/assets/logo-global-search-awards.png",
  "/assets/logo-us-search-awards.png",
  "/assets/logo-european-search-awards.png"
];

export const heroDynamicImages = [
  "/assets/Emirates-airpline-in-flight.png",
  "/assets/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.webp",
  "/assets/RedBull-Instagram-Post-45.webp",
  "/assets/Screenshot-2025-07-01-at-21.36.35.webp",
  "/assets/spaseekers.png",
  "/assets/unnamed-6.webp"
];

export function flattenMenuItems(menu) {
  return menu.columns.flat();
}
