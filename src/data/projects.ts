export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: "Security Engineering" | "Full-Stack" | "Product";
  description: string;
  stack: string[];
  highlights: string[];
  image: string;
  demoUrl?: string;
  confidential: boolean;
};

export const projects: Project[] = [
  {
    slug: "soc-automation-platform",
    title: "SOC Automation Platform",
    subtitle: "Incident detection & infrastructure monitoring",
    category: "Security Engineering",
    description:
      "Web application that automatically detects security incidents and monitors infrastructure across multiple data sources. Integrated with Datadog, Dynatrace, and Nagios for real-time collection, and Jira for automatic ticket creation and assignment.",
    stack: ["MERN", "TypeScript", "Datadog", "Dynatrace", "Nagios", "Jira"],
    highlights: [
      "Reduced manual incident response work by ~70% through workflow automation",
      "Security-first architecture with robust error handling",
      "Real-time data collection from three monitoring providers",
    ],
    image: "/images/projects/soc-automation.png",
    confidential: true,
  },
  {
    slug: "msp-provider-platform",
    title: "MSP Provider Management Platform",
    subtitle: "SLA, penalties & MTTD/MTTR tracking",
    category: "Security Engineering",
    description:
      "Full-stack platform for managing external service providers. Tracks Jira tickets, provider penalties, and SLA metrics (MTTD/MTTR), with an automated notification system that flags providers exceeding thresholds.",
    stack: ["MERN", "TypeScript", "Jira API", "Notifications"],
    highlights: [
      "Automated threshold notifications for MTTD/MTTR breaches",
      "Centralized penalty and SLA tracking per provider",
      "Used as SPOC tool by SOC team leadership",
    ],
    image: "/images/projects/msp-platform.png",
    confidential: true,
  },
  {
    slug: "soc-collaboration-system",
    title: "SOC Event Collaboration System",
    subtitle: "Real-time shift collaboration & event management",
    category: "Security Engineering",
    description:
      "Real-time web application for SOC team collaboration and event management. Enhanced coordination during security incidents with live updates, and introduced structured logging for traceability across shifts.",
    stack: ["MERN", "WebSockets", "Structured Logging"],
    highlights: [
      "Live updates for incident coordination across shifts",
      "Structured event logging for audit and knowledge sharing",
      "Improved traceability between team members",
    ],
    image: "/images/projects/soc-collab.png",
    confidential: true,
  },
  {
    slug: "saas-security-dashboard",
    title: "SaaS Security Dashboard",
    subtitle: "Jira ticket visualization & automated reporting",
    category: "Security Engineering",
    description:
      "Dashboard application connecting to the Jira API to visualize security tickets. Provided clients with monitoring of application security status, generated automated reports, and highlighted vulnerabilities.",
    stack: ["TypeScript", "React", "Node.js", "Jira API"],
    highlights: [
      "Client-facing security posture monitoring",
      "Automated report generation and vulnerability highlighting",
      "Data visualization for security metrics and KPIs",
    ],
    image: "/images/projects/saas-dashboard.png",
    confidential: true,
  },
  {
    slug: "fashionhub",
    title: "FashionHub",
    subtitle: "Full-featured e-commerce platform",
    category: "Full-Stack",
    description:
      "Full-featured online clothing store with product catalog, shopping cart, and checkout system. Includes user authentication, product search and filtering, and a responsive design with Stripe payment integration.",
    stack: ["MERN", "Redux", "Stripe API", "Responsive"],
    highlights: [
      "Complete checkout flow with Stripe integration",
      "Admin dashboard for inventory, orders, and sales analytics",
      "Optimized with image lazy loading and efficient queries",
    ],
    image: "/images/projects/fashionhub.png",
    confidential: false,
  },
 
  {
    slug: "spring-auth",
    title: "Spring Boot Authentication System",
    subtitle: "Secure auth & authorization reference",
    category: "Full-Stack",
    description:
      "Robust authentication and authorization system built with Spring Security 6 and JWT. Demonstrates understanding of secure web application development patterns outside the JavaScript ecosystem.",
    stack: ["Java", "Spring Boot", "Spring Security 6", "JWT"],
    highlights: [
      "Production-pattern JWT auth flow",
      "Role-based access control",
      "Cross-ecosystem security awareness",
    ],
    image: "/images/projects/spring-auth.png",
    confidential: false,
  },
  {
    slug: "ordercraft",
    title: "OrderCraft",
    subtitle: "QR ordering & real-time analytics for restaurants",
    category: "Product",
    description:
      "Cloud-based solution for restaurants and cafes featuring QR ordering, real-time order tracking, and analytics. Led full-stack development from concept to deployment as CEO and co-founder.",
    stack: ["MERN", "Real-time", "QR", "Analytics"],
    highlights: [
      "Full product lifecycle from concept to live deployment",
      "Real-time order updates and notifications",
      "Responsive UX for both restaurant staff and diners",
    ],
    image: "/images/projects/ordercraft.png",
    demoUrl: "https://order-craft-c.netlify.app/",
    confidential: false,
  },
];