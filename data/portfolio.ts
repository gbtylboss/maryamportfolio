export const navLinks = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Skills", href: "#skills", sectionId: "skills" },
  { label: "Projects", href: "#projects", sectionId: "projects" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

export const heroStats = [
  { label: "Projects Built", value: "12+" },
  { label: "Platforms", value: "Web + Mobile" },
  { label: "Focus", value: "Clean UI" },
] as const;

export const skills = [
  {
    name: "React.js",
    icon: "react",
    description: "Interactive interfaces with scalable component architecture.",
  },
  {
    name: "Next.js",
    icon: "nextjs",
    description: "Fast, SEO-friendly applications with modern app routing.",
  },
  {
    name: "Flutter",
    icon: "flutter",
    description: "Cross-platform mobile experiences with a native feel.",
  },
  {
    name: "Node.js",
    icon: "nodejs",
    description: "Reliable backend services, APIs, and business logic layers.",
  },
  {
    name: "Firebase",
    icon: "firebase",
    description: "Realtime features, authentication, and cloud-hosted apps.",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    description: "Flexible document databases for modern product workflows.",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwind",
    description: "Pixel-precise interfaces with fast and maintainable styling.",
  },
  {
    name: "REST APIs",
    icon: "api",
    description: "Robust integrations that connect products to external services.",
  },
] as const;

export const projects = [
  {
    title: "E-Commerce App",
    description:
      "A polished storefront experience with product discovery, secure checkout flows, and a dashboard-ready structure for growing online brands.",
  },
  {
    title: "Food Delivery Platform",
    description:
      "A responsive delivery platform designed for restaurants, featuring live order states, menu browsing, and smooth mobile-first interactions.",
  },
  {
    title: "AI Chat Application",
    description:
      "A conversational web app with an elegant chat interface, prompt history, and a clean productivity-focused layout for modern AI workflows.",
  },
] as const;

export const services = [
  {
    title: "Web Development",
    description:
      "Business-focused websites and web apps built for performance, responsiveness, and a professional user experience.",
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications with smooth interactions, scalable code, and modern UI standards.",
  },
  {
    title: "API Integration",
    description:
      "Secure integrations for payments, authentication, third-party tools, and custom backend workflows.",
  },
  {
    title: "UI/UX Frontend Development",
    description:
      "Clean, conversion-friendly interfaces with attention to visual hierarchy, usability, and motion detail.",
  },
] as const;

export const contactDetails = [
  {
    label: "Email",
    value: "gbtylboss@gmail.com",
    href: "mailto:gbtylboss@gmail.com",
    icon: "mail",
  },
] as const;

export type IconName =
  | "react"
  | "nextjs"
  | "flutter"
  | "nodejs"
  | "firebase"
  | "mongodb"
  | "tailwind"
  | "api"
  | "mail"
  | "github"
  | "linkedin";
