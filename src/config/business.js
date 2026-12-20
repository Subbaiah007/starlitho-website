/**
 * Centralised Business Configuration — Single Source of Truth
 *
 * Edit this file to update business contact details, email, phone numbers,
 * plant addresses, operating hours, Google profile links, or the Google Sheets Web App URL.
 */

export const businessConfig = {
  officialName: "Star Litho Digital Printing",
  shortName: "STAR LITHO",
  indiamartName: "Starlitho",
  tagline: "YOU IMAGINE IT. WE MAKE IT.",
  subheadline:
    "High-volume digital imaging, offset printing, ACP glow sign boards, backlit signage, standees, vinyl branding, and corporate print solutions across Tamil Nadu, Karnataka & Hyderabad.",

  branding: {
    hasOriginalLogo: true,
    logoStatus: "official",
    logoImage: "/images/brand/starlitho-logo.png",
    crestImage: "/images/brand/starlitho-crest.png",
    lockupImage: "/images/brand/starlitho-lockup.png",
  },

  proprietor: "Maheswaran",
  establishedYear: 2017,
  gstRegisteredYear: 2017,
  legalStatus: "Sole Proprietorship",
  historySummary:
    "Established in 2017, Star Litho first specialised in general corporate sites before expanding into large-format digital imaging, solvent & eco-solvent printing, and offset production for both internal and external brand applications.",
  serviceRegions: ["Tamil Nadu", "Karnataka", "Hyderabad"],
  natureOfBusiness: [
    "Manufacturer",
    "Offset & Digital Printing",
    "Retail & Corporate Branding",
    "Works Contract",
  ],
  gstNumber: "33AUKPM6400C2Z2",
  trustSealId: "255107",
  banker: "Indian Bank",
  paymentModes: ["Cash", "Bank Transfer", "Cheque", "DD", "Online"],
  shipmentMode: "By Road",
  hsnCodes: ["49011020", "49019900"],
  websiteUrl: "https://www.starlitho.in",
  websiteDisplay: "www.starlitho.in",

  address: {
    street: "No.21/62, Alapakkam Main Road, Danalakshmi Nagar Main Road",
    locality: "Maduravoyal",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600095",
    country: "India",
    full: "No.21/62, Alapakkam Main Road, Danalakshmi Nagar Main Road, Maduravoyal, Chennai - 600 095, Tamil Nadu",
    compact: "Maduravoyal, Chennai - 600 095",
    plusCode: "3538+X9 Chennai, Tamil Nadu",
    coordinates: {
      lat: 13.0549945,
      lng: 80.165949,
    },
  },

  plants: [
    {
      name: "All Printing Works — Chennai",
      type: "Digital, Solvent, Eco-Solvent & Signage",
      address:
        "No.21/62, Alapakkam Main Road, Danalakshmi Nagar Main Road, Maduravoyal, Chennai - 600 095",
    },
    {
      name: "Offset Plant — Sivakasi",
      type: "Multi-Colour Offset Printing",
      address: "No.151, North Car Street, Sivakasi - 626 123",
    },
  ],

  machinery: [
    {
      name: "Solvent & Eco-Solvent Printers",
      description:
        "High-resolution Mimaki wide-format digital printing for vinyl stickers, backlit flex, banners, standees, and indoor/outdoor brand graphics.",
      image: "/images/brochure/machine-solvent.png",
    },
    {
      name: "Multi-Colour Offset Press",
      description:
        "High-volume sheet-fed commercial offset printing at our Sivakasi plant for posters, danglers, promotional leaflets, packaging, and corporate stationery.",
      image: "/images/brochure/machine-offset.png",
    },
  ],

  contact: {
    primaryPhone: {
      verified: true,
      display: "+91 98848 81191",
      e164: "+919884881191",
      href: "tel:+919884881191",
      source: "Client provided",
    },
    indiamartVirtualNumber: {
      verified: true,
      display: "+91-7949361553",
      source: "IndiaMART Public Metadata",
    },
    secondaryPhone: {
      verified: true,
      display: "+91 70927 27150",
      e164: "+917092727150",
      href: "tel:+917092727150",
      source: "Client provided",
    },
    whatsapp: {
      verified: true,
      display: "+91 98848 81191",
      e164: "919884881191",
      href: "https://wa.me/919884881191",
      note: "Official WhatsApp business number.",
    },
    email: {
      verified: true,
      address: "starlithochennai@gmail.com",
      href: "mailto:starlithochennai@gmail.com",
      source: "Client provided & brochure",
    },
  },

  operatingHours: {
    verified: true,
    source: "Google Business Profile",
    summary: "Mon–Fri: 10:00 AM – 8:00 PM | Sat: 10:00 AM – 3:00 PM",
    schedule: [
      { day: "Monday", hours: "10:00 AM – 8:00 PM", open: true },
      { day: "Tuesday", hours: "10:00 AM – 8:00 PM", open: true },
      { day: "Wednesday", hours: "10:00 AM – 8:00 PM", open: true },
      { day: "Thursday", hours: "10:00 AM – 8:00 PM", open: true },
      { day: "Friday", hours: "10:00 AM – 8:00 PM", open: true },
      { day: "Saturday", hours: "10:00 AM – 3:00 PM", open: true },
      { day: "Sunday", hours: "Closed", open: false },
    ],
  },

  googleSheets: {
    webhookUrl: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL || "",
    sheetTitle: "Star Litho Enquiries",
  },

  profiles: {
    googleBusiness: {
      url: "https://share.google/rMk119c7CRysxQG9N",
      mapsUrl:
        "https://www.google.com/maps/place/Star+Litho+Digital+Printing/@13.0549945,80.165949,17z/data=!3m1!4b1!4m6!3m5!1s0x3a52613ff0b3fef7:0xde8896e42fbece95!8m2!3d13.0549945!4d80.165949!16s%2Fg%2F11tf_4pf4f",
      category: "Print shop",
      rating: 5.0,
      reviewCount: 4,
      qrImage: "/images/brand/google-business-qr.png",
      reviews: [
        {
          id: "gbp-rev-1",
          author: "pencil art",
          rating: 5,
          relativeTime: "8 months ago",
          text: "Led board was very nice finishing.. staff are too good . Manager mahesh sir very kind",
        },
        {
          id: "gbp-rev-2",
          author: "mahesh waran",
          rating: 5,
          relativeTime: "4 years ago",
          text: "Excellent work and Timing delivery.....",
        },
        {
          id: "gbp-rev-3",
          author: "S Senthil",
          rating: 5,
          relativeTime: "Recent",
          text: "Excellent service",
        },
      ],
    },
    indiamart: {
      catalogueUrl: "https://www.indiamart.com/starlitho-tamilnadu/our-products.html",
      profileUrl: "https://www.indiamart.com/starlitho-tamilnadu/",
      aboutUrl: "https://www.indiamart.com/starlitho-tamilnadu/about-us.html",
      trustSealVerified: true,
    },
  },

  deployment: {
    productionDomain:
      process.env.NEXT_PUBLIC_PRODUCTION_DOMAIN || "https://www.starlitho.in",
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    googleSiteVerification:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
};
