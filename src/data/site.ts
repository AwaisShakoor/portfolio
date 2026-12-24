export const site = {
  name: "Muhammad Awais",
  shortName: "MA",
  role: "Full Stack Developer",
  location: "Gulraiz Phase II, Rawalpindi, Pakistan",
  experienceYears: "2 years",
  summary:
    "I build responsive web applications with React.js, Next.js, and TypeScript, and REST APIs with Node.js, Express.js, Prisma, and PostgreSQL.",
  email: "Awaisshakoor65@gmail.com",
  phone: "+92 300 6871588",
  phoneHref: "tel:+923006871588",
  linkedin: "https://www.linkedin.com/in/awais-shakoor4b3947141/",
  github: "https://github.com/AwaisShakoor",
  resumePath: "/Muhammad_Awais_Resume.pdf",
  resumeDownloadName: "Muhammad Awais.pdf",
} as const;

export const navItems = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export const orbitSkills = {
  inner: ["React.js", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  outer: ["JavaScript", "Express.js", "Prisma", "Tailwind CSS", "Git"],
} as const;

export const skillGroups = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    heading: "React.js and Next.js interfaces",
    blurb:
      "Responsive screens for catalogs, dashboards, and role-based workflows on BidSphere and ArcturusPro.",
    usedOn: "BidSphere and ArcturusPro",
    items: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "React Query",
      "Redux Toolkit",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend",
    heading: "REST APIs, auth, and live updates",
    blurb:
      "REST APIs with JWT authentication, Socket.IO updates, Nodemailer email, and Stripe checkout on BidSphere.",
    usedOn: "BidSphere",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Socket.IO",
      "Nodemailer",
      "Stripe",
    ],
  },
  {
    id: "database",
    index: "03",
    title: "Database",
    heading: "PostgreSQL data with Prisma",
    blurb:
      "PostgreSQL and Prisma are used on BidSphere for the auction data path, including transaction handling for concurrent bids.",
    usedOn: "BidSphere",
    items: ["PostgreSQL", "Prisma"],
  },
  {
    id: "tools",
    index: "04",
    title: "Tools",
    heading: "Git, API docs, delivery tracking, and Vercel",
    blurb:
      "Version control, Swagger API docs, delivery tracking, and deploys for the apps already in use.",
    usedOn: "BidSphere and ArcturusPro",
    items: ["Git", "GitHub", "Jira", "ClickUp", "Swagger", "Vercel"],
  },
] as const;

export const projects = [
  {
    id: "bidsphere",
    index: "01",
    name: "BidSphere Auction System",
    kind: "Full-stack auction platform",
    summary:
      "BidSphere is a live auction platform for buyers, sellers, and admins. Sellers list items, buyers bid from a live catalog, and admins approve auctions. After a win, checkout and seller payouts run through Stripe.",
    points: [
      {
        title: "Sign-in and roles",
        text: "JWT authentication and OTP verification. Buyer, seller, and admin accounts only open the screens allowed for that role.",
      },
      {
        title: "Live bids and alerts",
        text: "Database transactions keep concurrent bids in order. Socket.IO updates the live bid and in-app notifications, and Nodemailer sends the matching email alerts.",
      },
      {
        title: "Checkout and payouts",
        text: "Stripe handles checkout, seller payouts, and refunds. Scheduled jobs start and close auctions, then expire unpaid wins.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Socket.IO",
      "Nodemailer",
      "Stripe",
    ],
    links: [{ label: "Visit site", href: "https://bidsphere-demo.vercel.app" }],
    flow: [
      "Sign in with a user role",
      "Browse the live auction catalog",
      "Place a bid with live alerts",
      "Pay the winning checkout",
      "Send the seller payout",
    ],
    images: [
      {
        src: "/projects/bidsphere-catalog.svg",
        alt: "BidSphere live auction catalog and buyer dashboard",
        label: "Live auction catalog",
      },
      {
        src: "/projects/bidsphere-bidding.svg",
        alt: "BidSphere live bidding screen with bid history",
        label: "Live bidding",
      },
      {
        src: "/projects/bidsphere-notifications.svg",
        alt: "BidSphere in-app notifications and Nodemailer email alert",
        label: "In-app and email alerts",
      },
    ],
  },
  {
    id: "arcturus",
    index: "02",
    name: "ArcturusPro",
    kind: "Multi-tenant project management",
    summary:
      "ArcturusPro is a project management system for organizations that run multiple projects. Each organization is a separate tenant, so its projects, dashboards, and records stay in that organization's space. A user's role and assigned projects decide what they can open, including phase, resource, and budget views.",
    points: [
      {
        title: "Role and tenant access",
        text: "A user signs in, then organization membership and assigned projects decide which screens and records open.",
      },
      {
        title: "Project dashboards",
        text: "React.js and Next.js screens show project phase distribution, resource allocation, and cumulative budget spend for the projects a user is allowed to see.",
      },
      {
        title: "Authorized live data",
        text: "REST APIs handle secure sessions, authorization, and the live project data behind those screens.",
      },
    ],
    stack: ["React.js", "Next.js", "REST APIs", "RBAC"],
    links: [{ label: "Visit site", href: "https://arcturuspro.com" }],
    flow: [
      "Sign in with a secure session",
      "Check the user role",
      "Enter that organization",
      "Limit to assigned projects",
      "Load authorized live data",
    ],
    images: [
      {
        src: "/projects/arcturus-phase.svg",
        alt: "ArcturusPro dashboard Project Phase Distribution chart",
        label: "Project Phase Distribution",
      },
      {
        src: "/projects/arcturus-resources.svg",
        alt: "ArcturusPro Resources tab Resource Allocation Plan chart",
        label: "Resource Allocation Plan",
      },
      {
        src: "/projects/arcturus-budget.svg",
        alt: "ArcturusPro dashboard Cumulative Budget Spend chart",
        label: "Cumulative Budget Spend",
      },
    ],
  },
] as const;

export const experience = {
  title: "Frontend Developer",
  company: "Kodetics",
  place: "Rawalpindi, Pakistan",
  period: "Present",
  summary:
    "I currently work as a Frontend Developer at Kodetics. I build React.js and Next.js systems, including a Role-Based Management System with dashboards, access control, and REST API integration.",
  points: [
    "Built and maintained scalable React.js and Next.js systems, including a Role-Based Management System.",
    "Developed responsive dashboards with reusable components and role-based access control.",
    "Integrated REST APIs for authentication, authorization, and live data rendering.",
    "Improved UI workflows, fixed performance issues, and ensured cross-browser compatibility.",
  ],
} as const;
