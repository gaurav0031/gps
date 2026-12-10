export const profile = {
  name: 'Gaurav Pratap Singh',
  handle: 'gaurav',
  role: 'Software Engineer · Full Stack · Cloud & Production Systems',
  location: 'Noida, India',
  email: 'gauravpratap2631@gmail.com',
  github: 'https://github.com/gaurav0031',
  linkedin: 'https://www.linkedin.com/in/gaurav-pratap2631',
  resume: '/Gaurav_Pratap_Singh_Resume.pdf',
  tagline:
    'I build it, ship it, and keep it alive at 2 AM. Full stack engineer who owns the whole path: React UI, Node APIs, databases, AWS infrastructure and the pager.',
}

export const metrics = [
  { value: 50000, suffix: '+', label: 'students on an LMS I architected and run' },
  { value: 200, suffix: '+', label: 'schools onboarded on that platform' },
  { value: 1700, suffix: '+', label: 'students registered for WSC 2026 so far' },
  { value: 1, prefix: '~', suffix: 's', label: 'checkout init, after I optimized it' },
]

export const experience = [
  {
    role: 'Software Developer',
    org: 'AeroBay (Aviotron Aerospace)',
    period: 'Jun 2025 → now',
    status: 'RUNNING',
    points: [
      'Own the production web ecosystem end to end: frontend, backend, databases, DNS, deployments, AWS and on-call fixes.',
      'Own the LMS platform on AWS end to end (architecture, security, releases, cost), now serving ~50K students across 200+ schools.',
      'Built and run the World Skill Challenge platform solo: auth, payments, webhooks, multi-season registration. 700+ teams per season across 60+ schools.',
      'Rebuilt aerobay.in as a Next.js site, React admin CMS and Express + MySQL API, including the interactive Solar System homepage.',
      'Set up UAT, CI/CD and the release gate to production; requested and trained 2 interns.',
    ],
  },
  {
    role: 'Web Developer Intern',
    org: 'AeroBay (Aviotron Aerospace)',
    period: 'Jan 2025 → May 2025',
    status: 'COMPLETED',
    points: [
      'Shipped responsive React components wired to REST APIs and improved frontend performance.',
      'Assisted with EC2, SSL and staging deployments: my first taste of production.',
    ],
  },
  {
    role: 'B.Tech, Computer Science',
    org: 'SR Institute of Management & Technology, Lucknow',
    period: '2021 → 2025',
    status: 'COMPLETED',
    points: ['CGPA 7.5. Co-authored "Kernel Paradigms: A Comprehensive Analysis" (IJRPR).'],
  },
]

export const caseStudies = [
  {
    id: 'lms',
    code: 'CASE-001',
    title: 'AeroBay LMS on AWS',
    severity: 'SCALE',
    stack: ['AWS VPC', 'Multi-AZ', 'EC2', 'ALB', 'EFS', 'ElastiCache Redis', 'MySQL', 'AWS Backup', 'Nginx', 'GitHub Actions', 'Moodle / PHP'],
    context:
      'The company needed a learning platform for schools across India, built to grow toward 100K+ users. I owned the platform end to end: architecture, servers, security, releases, uptime and the AWS bill.',
    actions: [
      'Designed a highly available setup across 2 Availability Zones: load balancer in public subnets, app servers in private subnets with session affinity, data tier isolated in its own private subnets.',
      'Shared EFS storage and a Redis session store keep app servers stateless, so scaling out is just adding a server behind the load balancer.',
      'Chained security groups so each tier only talks to the one above it: internet → load balancer → app → data. Admin access only through a locked-down bastion host.',
      'Automated, encrypted backups of the database and shared storage.',
      'Asked for and got 2 interns, trained them in Moodle and PHP, and committed to a 4-month delivery. We shipped on time.',
      'Run the release gate: build and test locally → push to UAT → I verify everything in UAT → merge to production. I jump into the code myself when a deadline is tight.',
      'Found and fixed an authentication flaw in a production account flow.',
    ],
    impact: ['~50K registered students', '200+ schools', 'Multi-AZ, no single point of failure in the app tier', 'Right-sized for cost', 'Delivered in the promised 4 months'],
  },
  {
    id: 'wsc',
    code: 'CASE-002',
    title: 'World Skill Challenge platform',
    severity: 'REVENUE',
    flow: true,
    stack: ['Next.js App Router', 'React', 'MongoDB / Mongoose', 'Clerk', 'Razorpay', 'Zod', 'Upstash Redis', 'Zoho', 'Nodemailer', 'Tailwind', 'Vercel'],
    link: 'https://worldskillchallenge.com/',
    context:
      'A national student skill competition (ExperienceX, SoarFest, RC Thrill, online VirtualX) needed sign-up, team registration, payments and confirmations for hundreds of schools, live, on hard deadlines. I have built and run it solo since the first commit in August 2025: about 200 commits, every one of them mine.',
    actions: [
      'Full registration journey: sign-in, one-time profile, a category picker that knows what you already paid for, and team forms with per-category age, grade and team-size rules. Drafts autosave and an unfinished payment can be resumed.',
      'The server never trusts the browser: every request is schema-validated and re-checked against the season window, category rules and duplicates, with Redis rate limiting, before a payment link is created.',
      'Signed webhooks are the single source of truth: HMAC signatures checked with a timing-safe comparison, the paid amount checked against the expected price, and anything that does not match is held instead of confirmed.',
      'Retry-safe by design: replayed webhooks change nothing, coupons are claimed once per registration, and a student who closes the tab mid-payment is still confirmed when the webhook lands.',
      'Made the platform multi-season for 2026: migrated every 2025 registration, swapped the uniqueness rule to user + category + season, and added per-season history to each profile.',
      'Coupon engine with percentage or flat discounts, category limits, expiry and redemption caps, counted only after a payment succeeds.',
      'Kept it fast on serverless: cached database connections, indexes on every hot lookup, and checkout built server-side with no heavy SDK, so it starts in about 1 second.',
    ],
    timeline: [
      ['Aug 2025', 'launch: site, categories, registration'],
      ['Sep 2025', 'payments, coupons, duplicate prevention, SEO'],
      ['Jan 2026', 'multipage rebuild, results, custom forms'],
      ['Jun 2026', 'season-aware registration + data migration'],
      ['Jul 2026', 'WSC 2026 goes live'],
      ['Dec 2026', 'VirtualX online round'],
    ],
    impact: ['700+ teams in 2025 and again in 2026', '1,600+ students (2025)', '1,700+ students (2026, still open)', '60+ schools', 'Built and run solo', '16 months in production'],
  },
  {
    id: 'web',
    code: 'CASE-003',
    title: 'AeroBay.in website + CMS',
    severity: 'PRODUCT',
    link: 'https://aerobay.in/',
    media: { src: 'media/aerobay-solar.webm', poster: 'media/aerobay-solar.jpg', caption: 'The interactive Solar System on the AeroBay homepage. Pure CSS 3D + React, no WebGL.' },
    stack: ['Next.js 14', 'React', 'Node.js', 'Express', 'MySQL', 'Sequelize', 'Zod', 'JWT', 'React admin', 'Nginx', 'PM2', 'AWS EC2'],
    context:
      'aerobay.in is the front door for schools, parents and future hires across India. I rebuilt it as three pieces: a Next.js marketing site, a React admin CMS, and a Node/Express API on MySQL, and I run all of it in production.',
    actions: [
      'Designed the homepage Solar System: planets for each part of the AeroBay ecosystem orbit on elliptical paths, open into detail cards on hover, click or keyboard, and switch to a compact galaxy view on mobile.',
      'Kept it smooth on any device: transform-only animation, orbit and video paused when off-screen, lazy-loaded media, separate mobile assets and full reduced-motion support.',
      'Built a CMS so the team updates the site without a developer: testimonials and podcasts, leadership and team, client schools, job openings, school enquiries and media uploads, with ordering and show/hide controls.',
      'Secured the admin side: JWT sessions in HttpOnly secure cookies, three permission levels with route-level checks, and account status verified on every request.',
      'Production-grade API: schema validation, security headers, CORS limited to known origins, rate limits on login and enquiries, request and page-size limits, structured logs with redaction, health checks and graceful shutdown.',
      'SEO across every page: dynamic metadata, Open Graph cards, sitemap, robots rules and indexing switched on only in production.',
      'Ships as static builds behind Nginx with the API on PM2, on AWS EC2 that I manage.',
    ],
    impact: ['~60% of the site written by me', 'Website, CMS and API owned end to end', 'Content updates without a deploy'],
  },
]

export const skills = {
  Frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  Backend: ['Node.js', 'Express', 'REST APIs', 'JWT / OAuth', 'Webhooks', 'PHP'],
  Data: ['MongoDB', 'MySQL', 'Redis', 'Firebase'],
  Cloud: ['AWS EC2', 'VPC', 'ALB', 'EFS', 'RDS', 'IAM', 'NAT Gateway'],
  Ops: ['Linux', 'Nginx', 'GitHub Actions', 'PM2', 'SSL / DNS', 'Docker'],
  Integrations: ['Razorpay', 'Clerk', 'Zoho', 'Shopify', 'Moodle', 'H5P'],
}

export const awards = [
  { title: 'Humans of AeroBay Award 2026', note: 'One of ~10 employees recognized company-wide.' },
  { title: '1st Prize, Eureka Juniors (national)', note: 'Mentored the winning student team.' },
  { title: 'Robotics workshops', note: '200+ students taught ESP32, Arduino and Raspberry Pi.' },
  { title: 'Certifications', note: 'AWS Developer Learning Plan · IBM Data Science with Python · ICT Academy Data Analytics.' },
]

export const sideProjects = [
  {
    name: 'ANPR · Smart number plate recognition',
    kind: 'Hardware + computer vision',
    image: { src: 'media/anpr-dashboard.jpg', alt: 'SmartANPR dashboard running on a Raspberry Pi, flagging an unauthorized car (plate numbers blurred)' },
    pipeline: ['USB webcam', 'OpenCV', 'Tesseract OCR', 'plate match', 'live dashboard'],
    points: [
      'Runs on a Raspberry Pi: reads plates from a live camera feed and checks each car against an authorized list in real time.',
      'OpenCV pipeline: bilateral filtering, adaptive thresholds and contour detection to find the plate, then CLAHE contrast boost before OCR.',
      'Runs Tesseract in several modes and keeps the best read, boosting results that match the Indian plate format.',
      'Flask streams the video and detections to a Next.js dashboard with detection history, stats and manual plate entry.',
    ],
    stack: ['Python', 'OpenCV', 'Tesseract', 'Flask', 'Next.js', 'Raspberry Pi'],
    github: 'https://github.com/gaurav0031/ANPR',
    note: 'No live link: it runs on the hardware.',
  },
  {
    name: 'VitalScans.AI',
    kind: 'AI medical imaging',
    pipeline: ['upload X-ray', 'TensorFlow.js', '3 trained models', 'results report'],
    points: [
      'Upload a chest or bone X-ray and get screening results for tuberculosis, pneumonia and fractures.',
      'Three image classifiers trained with Teachable Machine run fully in the browser with TensorFlow.js, so the scan never leaves the device.',
      'Next.js + TypeScript app with a guided scan flow, a results page and a dark/light theme. Dockerfile included.',
    ],
    stack: ['Next.js', 'TypeScript', 'TensorFlow.js', 'Teachable Machine', 'Tailwind', 'Docker'],
    github: 'https://github.com/gaurav0031/VitalScan.AI',
    live: 'https://vitalscan-ai.vercel.app/',
  },
  {
    name: 'NeuroSketch',
    kind: 'Neurological screening',
    pipeline: ['spiral', 'tap', 'reaction', 'voice', 'motor score'],
    points: [
      'Browser-based screening for early signs of motor conditions like Parkinson\'s, built around four quick tests: spiral drawing, finger tapping, reaction time and voice.',
      'Canvas-based spiral test measures speed, smoothness and deviation from the ideal path, then rolls every test into one motor performance score.',
      'Firebase sign-in and Firestore keep each user\'s results, with printable reports for sharing with a doctor.',
    ],
    stack: ['JavaScript', 'Canvas API', 'Firebase Auth', 'Firestore', 'Bootstrap'],
    github: 'https://github.com/gaurav0031/Neurosketch',
    live: 'https://neurosketchtest.vercel.app/',
  },
]
