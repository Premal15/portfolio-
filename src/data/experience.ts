export type ExperienceEntry = {
  company: string
  role: string
  duration: string
  points: string[]
}

export const experience: ExperienceEntry[] = [
  {
    company: 'Launchpad Technology, Ahmedabad',
    role: 'Full Stack Developer (MEAN Stack)',
    duration: 'June 2024 — Present',
    points: [
      'Architected the complete Node.js/Express.js REST API layer for a production Airbnb-style rental platform, delivering 42+ secure endpoints for authentication, listings, bookings, and geolocation search.',
      'Designed optimized MongoDB schemas with Mongoose, applying indexing and aggregation pipelines to improve search, filtering, and reporting performance across the platform.',
      'Implemented JWT-based authentication, role-based access control (RBAC), and centralized error handling middleware, strengthening API security and session management.',
      'Built responsive Angular modules for booking, authentication, property management, and messaging, and contributed to a companion React Native mobile app sharing the same backend APIs for authentication, property search, and booking.',
      'Diagnosed and resolved production issues across the API and database layer, improving platform stability and reliability for end users.',
      'Collaborated with frontend developers, QA engineers, and product stakeholders in an Agile/Scrum environment, participating in sprint planning, code reviews, and API documentation via Postman.',
    ],
  },
  {
    company: 'Launchpad Technology, Ahmedabad',
    role: 'Web Development Intern',
    duration: 'Jan 2024 — June 2024',
    points: [
      'Gained hands-on production experience across HTML, CSS, JavaScript, Angular, Node.js, and MongoDB, contributing to live feature modules under senior developer guidance.',
    ],
  },
]

export const education = {
  degree: 'B.Tech, Information Technology',
  school: 'GCET, Charutar Vidya Mandal University',
  duration: '2020 — Jan 2024',
}
