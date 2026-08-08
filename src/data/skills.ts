export type Skill = {
  name: string
  detail: string
  project: string
}

export type SkillGroup = {
  label: string
  route: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    route: '/frontend',
    skills: [
      { name: 'Angular (15/17)', detail: 'Booking, auth, property management and messaging modules; route guards for RBAC.', project: 'Homestay · Tailor Shop ERP' },
      { name: 'React.js', detail: 'Component-based UI work alongside the Angular platform.', project: 'General' },
      { name: 'TypeScript', detail: 'Typed the Angular 17 ERP codebase end to end.', project: 'Tailor Shop ERP' },
      { name: 'JavaScript', detail: 'Core language across every frontend and backend project.', project: 'All projects' },
      { name: 'HTML5 / CSS3', detail: 'Responsive layouts and PWA install experience.', project: 'Homestay' },
      { name: 'Bootstrap 5', detail: 'Responsive design system components.', project: 'Homestay' },
      { name: 'PWA', detail: 'Built a responsive, installable Angular Progressive Web App with multi-language support.', project: 'Homestay' },
    ],
  },
  {
    label: 'Mobile',
    route: '/mobile',
    skills: [
      { name: 'React Native', detail: 'Companion mobile app sharing the same backend APIs for auth, search, and booking.', project: 'Homestay' },
      { name: 'Expo', detail: 'Build and iteration tooling for the React Native app.', project: 'Homestay' },
      { name: 'React Navigation', detail: 'Navigation flows for the mobile client.', project: 'Homestay' },
    ],
  },
  {
    label: 'Backend',
    route: '/backend',
    skills: [
      { name: 'Node.js', detail: 'Runtime for both production applications.', project: 'Homestay · Tailor Shop ERP' },
      { name: 'Express.js', detail: 'REST API layer — 42+ endpoints across auth, listings, bookings, geolocation search.', project: 'Homestay' },
      { name: 'REST APIs', detail: 'Designed and documented via Postman for cross-team collaboration.', project: 'Homestay' },
      { name: 'Middleware', detail: 'Centralized error handling and auth middleware.', project: 'Homestay · Tailor Shop ERP' },
    ],
  },
  {
    label: 'Database',
    route: '/database',
    skills: [
      { name: 'MongoDB', detail: 'Primary datastore for both production applications.', project: 'Homestay · Tailor Shop ERP' },
      { name: 'Mongoose ODM', detail: 'Schema design and modeling.', project: 'Homestay · Tailor Shop ERP' },
      { name: 'Aggregation Pipeline', detail: 'Used to improve search, filtering, and reporting performance.', project: 'Homestay' },
      { name: 'Indexing', detail: 'Applied indexing strategies to speed up property search and geolocation queries.', project: 'Homestay' },
    ],
  },
  {
    label: 'Auth & Security',
    route: '/auth',
    skills: [
      { name: 'JWT', detail: 'Authentication middleware and session management on both platforms.', project: 'Homestay · Tailor Shop ERP' },
      { name: 'OAuth (Google Sign-In)', detail: 'Social login alongside standard credential auth.', project: 'Homestay' },
      { name: 'RBAC', detail: '4-tier role system (superAdmin, admin, employee, tailor) enforced via route guards.', project: 'Tailor Shop ERP' },
      { name: 'OTP Verification', detail: 'SMS OTP delivery via Twilio.', project: 'Homestay' },
    ],
  },
  {
    label: 'Cloud & Integrations',
    route: '/integrations',
    skills: [
      { name: 'AWS S3', detail: 'Multer-based upload and storage for property images and documents.', project: 'Homestay · Tailor Shop ERP' },
      { name: 'Firebase (FCM)', detail: 'Push notification delivery.', project: 'Homestay' },
      { name: 'Stripe', detail: 'Booking payments, automated host payouts, wallet/credit management, invoice generation.', project: 'Homestay' },
      { name: 'Twilio', detail: 'SMS OTP and notifications.', project: 'Homestay' },
      { name: 'Google Maps API', detail: 'Property search and geolocation.', project: 'Homestay' },
      { name: 'Nodemailer', detail: 'Transactional email delivery.', project: 'General' },
      { name: 'Socket.IO', detail: 'Real-time guest-host chat with unread-message tracking; also used for live order updates.', project: 'Homestay · Tailor Shop ERP' },
    ],
  },
  {
    label: 'Tools & Infrastructure',
    route: '/tools',
    skills: [
      { name: 'Git & GitHub', detail: 'Version control workflows across all projects.', project: 'All projects' },
      { name: 'Postman', detail: 'API design, testing, and documentation for a 42+ endpoint REST layer.', project: 'Homestay' },
      { name: 'MongoDB Compass', detail: 'Schema inspection and query debugging.', project: 'All projects' },
      { name: 'Nginx', detail: 'Reverse proxy configuration for production deployment.', project: 'Homestay' },
      { name: 'PM2', detail: 'Process management on Linux/Ubuntu server environments.', project: 'Homestay' },
      { name: 'Linux / Ubuntu', detail: 'Server environment for deployment.', project: 'Homestay' },
      { name: 'NgRx', detail: 'Analytics dashboard state management.', project: 'Tailor Shop ERP' },
    ],
  },
]
