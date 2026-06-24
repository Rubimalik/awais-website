export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  role: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  results: string[];
  liveUrl?: string;
  codeUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "buysupply-ecommerce-platform",
    title: "BuySupply E-commerce Platform",
    category: "Full Stack",
    description:
      "A modern e-commerce platform with customer and dealer flows, product structure, authentication, dashboard logic, and responsive interface.",
    overview:
      "BuySupply is designed as a polished commerce experience that supports product discovery, account-based journeys, and scalable dashboard workflows. The interface focuses on clarity, fast scanning, and a premium buying flow across desktop and mobile.",
    role: "UI Design / Frontend / Backend",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Neon DB", "Auth"],
    features: [
      "Responsive product listing and detail flows",
      "Customer and dealer-oriented interface structure",
      "Dashboard-ready layout patterns",
      "Authentication-aware navigation and page states",
      "Reusable UI components for cards, forms, and calls to action",
    ],
    challenges: [
      "Keeping commerce pages dense enough for real use without making the interface feel crowded",
      "Designing layouts that can scale from mobile browsing to desktop dashboard workflows",
      "Balancing visual polish with performance-friendly component structure",
    ],
    results: [
      "A premium commerce foundation with consistent spacing and hierarchy",
      "Reusable patterns that can support future catalog and dashboard expansion",
      "A responsive experience that stays usable across mobile, tablet, and desktop",
    ],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    slug: "3d-portfolio-website",
    title: "3D Portfolio Website",
    category: "Frontend",
    description:
      "A futuristic portfolio experience with animated sections, 3D-inspired visuals, smooth transitions, and a premium responsive layout.",
    overview:
      "This portfolio creates a cinematic first impression and then supports it with focused, scroll-based sections for services, process, featured work, and contact paths. The goal is to make the site feel modern and memorable without sacrificing responsiveness.",
    role: "Creative Direction / Frontend",
    technologies: ["Next.js", "React", "Framer Motion", "Tailwind CSS", "Responsive UI"],
    features: [
      "Cinematic hero composition with custom motion",
      "Smooth scroll reveal animations after the hero",
      "Reusable dark glassmorphism section system",
      "Responsive project, services, process, and footer sections",
      "Orange and black futuristic visual direction",
    ],
    challenges: [
      "Preserving the hero animation while adding subtle motion to later sections",
      "Keeping decorative glows and motion from creating horizontal overflow",
      "Making large-screen layouts feel centered instead of stretched",
    ],
    results: [
      "A cohesive portfolio system with premium motion and consistent spacing",
      "Improved responsive behavior across mobile, tablet, laptop, and desktop",
      "A stronger content flow from hero to services, process, projects, and contact",
    ],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    slug: "creative-brand-landing-page",
    title: "Creative Brand Landing Page",
    category: "UI/UX",
    description:
      "A polished landing page concept focused on strong visual hierarchy, clean sections, premium motion, and conversion-friendly layout.",
    overview:
      "This landing page concept is built around a sharp visual hierarchy, focused calls to action, and refined section rhythm. It is intended for brands that need a modern web presence that feels confident, elegant, and easy to scan.",
    role: "UI Design / Frontend",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "UI Design"],
    features: [
      "Conversion-focused section structure",
      "Responsive cards and content bands",
      "Premium typography and spacing system",
      "Subtle motion for content reveals",
      "Reusable components for future landing pages",
    ],
    challenges: [
      "Creating visual interest while keeping content clear and actionable",
      "Avoiding oversized sections on smaller screens",
      "Keeping motion subtle enough to support the content instead of distracting from it",
    ],
    results: [
      "A clean landing page direction that feels modern and brand-ready",
      "Responsive sections that maintain hierarchy across breakpoints",
      "A reusable foundation for polished marketing pages",
    ],
    liveUrl: "#",
    codeUrl: "#",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
