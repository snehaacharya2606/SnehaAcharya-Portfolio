/**
 * Structured representation of the portfolio data served by NestJS modules.
 * Currently stored as an in-memory data source so we can focus on NestJS
 * Modules, Controllers, Services, and REST routes before connecting PostgreSQL.
 */
export const PORTFOLIO_DATA = {
  navigation: {
    brandName: "Sneha Tekbahadur Acharya",
    cta: { label: "Let's Talk!", href: "#contact" },
    links: [
      { label: "Philosophy", href: "#vision" },
      { label: "Work", href: "#selected-works" },
      { label: "Experience", href: "#resume" },
    ],
    footerLinks: [
      { label: "Work", href: "#selected-works" },
      { label: "Experience", href: "#resume" },
      { label: "Inquiries", href: "#contact" },
    ],
  },

  hero: {
    badges: [
      { text: "Bubblegum Logic", variant: "pink" },
      { text: "CLEAN CODE VIBES", variant: "mint" },
      { text: "BUILD & SHIP", variant: "neutral" },
    ],
    headline: {
      prefix: "Building",
      highlight: "resilient",
      suffix: "web apps & thoughtful software.",
    },
    bio: "I’m a full-stack developer building modern web applications with React, Next.js, NestJS, PostgreSQL, and Tailwind CSS. Grounded in an analytical QA background and transitioning into full-time development, I handle edge-cases thoroughly and craft interfaces that feel effortless to use.",
    statText: "Full-Stack Engineering · Analytical Mindset",
    portrait: {
      imageUrl: "/images/sneha-portrait.jpg",
      alt: "Sneha Acharya Portrait",
      topSticker: { text: "Building & Shipping with Care" },
      bottomSticker: { text: "Edge-Case Ready" },
      location: "Mumbai, India · Open for Full-Stack & Frontend Dev roles",
    },
  },

  philosophy: {
    badge: { text: "01 / PHILOSOPHY & MINDSET" },
    title: "Engineering With Quality Built In",
    subtitle:
      "Analytical thinker in tech & life. Having learned how production systems break under real traffic, I now build clean, resilient full-stack software.",
    quote: {
      text: "“Great software isn’t just code that runs—it’s software gracefully architected, resilient to edge-cases, and built with empathy for the human using it.”",
    },
    pillars: [
      {
        id: "quality-architecture",
        tone: "pink",
        title: "Quality-First Architecture",
        description:
          "Starting in engineering QA taught me how real applications fail—slow queries, brittle states, and unexpected user input. As a developer, I build resilient systems and clean APIs designed to prevent those failures from day one.",
      },
      {
        id: "product-craft",
        tone: "mint",
        title: "Full-Stack Product Craft",
        description:
          "From modular backend services in NestJS and PostgreSQL to responsive, accessible interfaces in React, Next.js, and Tailwind CSS, I focus on solving root causes and delivering polished user experiences.",
      },
    ],
  },

  selectedWorks: {
    badge: { text: "02 / SELECTED PROJECTS & IMPACT" },
    title: "Featured Engineering Work",
    periodBadge: { text: "2023 — 2025 Portfolio" },
    projects: [
      {
        id: "fullstack-commerce",
        category: "01 / FULL-STACK APPLICATION",
        tone: "pink",
        delayMs: 0,
        title: "Full-Stack Commerce & Web Platform",
        description:
          "Production-ready web application built with React, NestJS modular backend, PostgreSQL, and Tailwind CSS. Includes JWT authentication, Stripe checkout orchestration, and clean relational schema modeling.",
        tags: ["React", "NestJS", "PostgreSQL", "Tailwind CSS"],
      },
      {
        id: "custom-utm-tracker",
        category: "02 / FULL-STACK INTERNAL TOOLING",
        tone: "mint",
        delayMs: 100,
        title: "Custom UTM Analytics & Link Tracker",
        description:
          "Developed a lightweight in-house UTM attribution and link generator with React, NestJS, PostgreSQL, and Tailwind CSS to replace paid SaaS tools, saving $25/month in recurring costs.",
        highlight: "$25/month",
        tags: ["React", "NestJS", "PostgreSQL", "Tailwind CSS"],
      },
      {
        id: "icr-k6-load",
        category: "03 / PERFORMANCE & ANALYTICS",
        tone: "pink",
        delayMs: 150,
        title: "ICR Performance Dashboard & k6 Load Suite",
        description:
          "Built load and stress benchmarks using k6 paired with a custom HTML report dashboard to profile API throughput, server thresholds, and latency bottlenecks under traffic.",
        tags: ["k6", "Custom HTML Report", "Performance Profiling"],
      },
      {
        id: "icr-playwright",
        category: "04 / ENGINEERING AUTOMATION",
        tone: "mint",
        delayMs: 200,
        title: "India Crypto Research — Regression Automation",
        description:
          "Engineered an end-to-end regression suite using Playwright and JavaScript for a high-traffic web platform, supporting CI/CD release confidence and cross-browser stability.",
        tags: ["Playwright", "JavaScript", "Allure Reports"],
      },
    ],
    otherTools: [
      {
        id: "reporting",
        label: "Reporting Tool",
        tools: ["Azure DevOps"],
      },
      {
        id: "deployment",
        label: "Deployment",
        tools: ["Jenkins", "Docker"],
      },
    ],
  },

  experience: {
    badge: { text: "03 / RESUME & JOURNEY" },
    title: "Experience Timeline",
    subtitle:
      "1.5+ years as a Jr. QA Engineer — including 8 months of hands-on full-stack production development (features, SEO, bug fixes, and internal tools) while transitioning into full-time Developer roles.",
    highlightPill: "QA to Dev Transition",
    roles: [
      {
        id: "icr-qa-dev",
        title: "Jr. QA Engineer (with Active Dev Contributions)",
        status: "CURRENT",
        organization: "India Crypto Research",
        summary:
          "1.5+ years of experience starting in QA and expanding into 8 months of direct React, NestJS, and PostgreSQL production development — shipping UI & backend features, SEO implementations, critical bug fixes, and internal tooling (such as the custom UTM tracker saving $25/mo), alongside Playwright and k6 automation.",
        period: "1.5+ Years · 2025 – Present",
      },
    ],
    skillPillars: [
      {
        id: "fullstack-dev",
        title: "Full-Stack Development",
        skills:
          "React, Next.js, NestJS, JavaScript, Node.js, Express, PostgreSQL, REST APIs, Tailwind CSS.",
      },
      {
        id: "engineering-delivery",
        title: "Engineering & Delivery",
        skills:
          "Git / GitHub, Azure DevOps (Reporting tool), Jenkins, Docker, SEO Implementation, Internal Tooling.",
      },
      {
        id: "testing-performance",
        title: "Testing & Performance",
        skills:
          "Playwright (JavaScript), k6 Load Testing, Custom HTML Reports, Postman API Testing.",
      },
    ],
  },

  contact: {
    badge: { text: "04 / GET IN TOUCH" },
    headline: "Let’s build reliable, beautiful things together.",
    description:
      "Looking for a full-stack developer who builds clean React, Next.js, and NestJS applications and treats every edge-case with care? I’d love to connect and collaborate on your team.",
    email: "snehaacharya2606@gmail.com",
    phoneDisplay: "+91 8828074754",
    phoneHref: "tel:+918828074754",
    socials: [
      {
        id: "github",
        label: "GitHub",
        href: "https://github.com/snehaacharya2606",
        icon: "code",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com",
        icon: "external",
      },
    ],
  },
};
