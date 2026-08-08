export type Project = {
  slug: string
  name: string
  tagline: string
  role: string
  stack: string[]
  overview: string
  problem: string
  contribution: string[]
  architecture: string[]
  features: string[]
  challenges: { challenge: string; solution: string }[]
  github?: string
  live?: string
}

export const projects: Project[] = [
  {
    slug: 'homestay',
    name: 'Homestay',
    tagline: 'Full-stack property rental marketplace',
    role: 'Primary backend developer; Angular module & React Native contributor',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Angular', 'React Native', 'Socket.IO', 'Stripe', 'Firebase', 'AWS S3'],
    overview:
      'A production-grade rental marketplace connecting hosts and guests through property listings, real-time booking, secure payments, and messaging — with a companion React Native mobile app sharing the same backend.',
    problem:
      'Hosts and guests need a reliable way to list, discover, and book properties with trustworthy payments, real-time communication, and accurate availability — across both web and mobile.',
    contribution: [
      'Engineered 42+ backend controllers powering property management, bookings, payments, reviews, co-hosting, and host earnings tracking.',
      'Built a booking engine with an interactive availability calendar, applying pagination, filtering, and sorting to optimize property search and prevent double-bookings.',
      'Implemented JWT authentication with Google OAuth sign-in, OTP verification, and encrypted password storage across web and mobile clients.',
      'Integrated Stripe for booking payments, automated host payouts, and wallet/credit management, with automatic invoice generation for every transaction.',
      'Built a real-time chat system using Socket.IO for instant guest-host messaging with unread-message tracking, and configured Firebase (FCM) and Twilio for push notifications and SMS OTP delivery.',
      'Integrated AWS S3 with Multer for scalable upload and storage of property images and documents.',
      'Delivered a responsive Angular PWA with Google Maps-based property search and multi-language support, and contributed to the React Native (Expo) mobile app.',
      'Designed a co-host management system with invite tokens and role-based permissions, and a co-host discovery/marketplace feature with geospatial indexing.',
    ],
    architecture: [
      'Angular PWA / React Native client',
      'REST API layer (Express.js)',
      'Node.js — controllers, services, middleware',
      'MongoDB + Mongoose (geospatial indexing, aggregation pipelines)',
    ],
    features: [
      'Property listing & search with geolocation',
      'Booking engine with availability calendar',
      'Stripe payments, payouts & wallet credits',
      'Real-time chat (Socket.IO) with unread tracking',
      'Co-hosting with invite tokens & role permissions',
      'Google OAuth + OTP authentication',
      'Multi-language, installable PWA',
    ],
    challenges: [
      {
        challenge: 'Preventing double-bookings while keeping search fast across a growing property catalog.',
        solution: 'Combined MongoDB indexing and aggregation pipelines with calendar-aware availability checks in the booking engine.',
      },
      {
        challenge: 'Keeping host earnings and payout visibility accurate as bookings, cancellations, and wallet credits interact.',
        solution: 'Centralized payment logic around Stripe with automatic invoice generation and gated Earnings/Insights UI on active listing state.',
      },
      {
        challenge: 'Sharing one backend across a web PWA and a React Native app without duplicating auth or booking logic.',
        solution: 'Standardized the REST API and JWT/OAuth flow so both clients consume identical endpoints for auth, search, and booking.',
      },
    ],
  },
  {
    slug: 'tailor-shop-erp',
    name: 'Tailor Shop Management System',
    tagline: 'Full-stack business ERP application',
    role: 'Full-stack developer — designed and built independently',
    stack: ['Angular 17', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Socket.IO', 'JWT', 'AWS S3', 'NgRx'],
    overview:
      'A business management platform for tailoring shops, covering the full order lifecycle, inventory, measurements, and employee workflows — digitizing operations that were previously manual.',
    problem:
      'Tailoring businesses need to track orders, custom measurements, alterations, and staff work across multiple roles without losing visibility into where each order stands.',
    contribution: [
      'Designed and built a full-stack ERP system digitizing tailoring operations — customer management, order lifecycle tracking, measurements, and employee workflows.',
      'Implemented a 4-tier role-based access control system (superAdmin, admin, employee, tailor), enforced via Angular route guards to protect sensitive order and customer data.',
      'Built end-to-end order management, including a dedicated whiteboard view for tailors and alteration-request workflows.',
      'Automated customer communication via email, SMS, and WhatsApp notifications triggered on order events.',
      'Generated PDF invoices and Excel reports for business record-keeping, and built a dynamic measurement calculator for custom garment sizing.',
      'Secured API responses with end-to-end encryption, JWT authentication middleware, and input validation with centralized error handling.',
      'Deployed the application to Vercel with an NgRx-powered analytics dashboard.',
    ],
    architecture: [
      'Angular 17 client (route-guarded by role)',
      'REST API (Express.js)',
      'Node.js — controllers, services, middleware',
      'MongoDB + Mongoose',
    ],
    features: [
      '4-tier role-based access control',
      'Order lifecycle tracking & tailor whiteboard view',
      'Alteration-request workflows',
      'Dynamic measurement calculator',
      'PDF invoices & Excel reporting',
      'Email / SMS / WhatsApp order notifications',
      'NgRx-powered analytics dashboard',
    ],
    challenges: [
      {
        challenge: 'Four distinct roles (superAdmin, admin, employee, tailor) needed different views of the same order data without leaking access.',
        solution: 'Enforced access at the route level with Angular route guards backed by JWT-authenticated, role-checked API middleware.',
      },
      {
        challenge: 'Tailors needed a fast, low-friction way to track daily production without navigating a full admin UI.',
        solution: 'Built a dedicated whiteboard view scoped to the tailor role, focused on order status and alteration requests.',
      },
      {
        challenge: 'Business records needed to remain audit-friendly outside the app.',
        solution: 'Generated PDF invoices and Excel exports directly from order data for offline record-keeping.',
      },
    ],
  },
]
