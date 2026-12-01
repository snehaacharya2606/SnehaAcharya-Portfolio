// Centralized content and navigation links for the portfolio.
// Keeping copy in one data module makes components clean and easy to maintain.

import snehaPortrait from "../../public/images/sneha-portrait.jpg";

export const NAV_LINKS = [
  { label: "Work", emoji: "🍬", href: "#selected-works", hasPing: true },
  { label: "Philosophy", emoji: "🧠", href: "#vision" },
  { label: "Experience", emoji: "⚡", href: "#resume" },
  { label: "Contact", emoji: "💌", href: "#contact" },
];

export const HERO_DATA = {
  badges: [
    { text: "Bubblegum Logic", emoji: "💖", variant: "pink" },
    { text: "ZERO BUGS VIBES", emoji: "🫧", variant: "mint" },
    { text: "BREAK & BUILD", emoji: "⚡", variant: "neutral" },
  ],
  statText: "✨ 100% Analytical Mindset · Tested over 500+ CI/CD Runs",
  portrait: {
    src: snehaPortrait,
    alt: "Sneha Acharya Portrait",
    topSticker: {
      emoji: "🍬",
      text: "Crafting & Testing with Care",
    },
    bottomSticker: {
      emoji: "🫧",
      text: "Bug-Resistant Guarantee",
    },
    location: "Mumbai, India · Open for QA & Dev roles",
  },
};

export const PHILOSOPHY_DATA = {
  badge: {
    emoji: "🌸",
    text: "01 / PHILOSOPHY & MINDSET",
  },
  title: "The QA-to-Developer Evolution",
  subtitle:
    "Analytical thinker in tech & life. Having rigorously broken systems to prevent failure, now building clean, resilient software.",
  quote: {
    emoji: "💡",
    text: "“Great software isn’t just code that runs—it’s software rigorously validated, gracefully architected, and built with empathy for the human using it.”",
  },
  pillars: [
    {
      id: "qa-discipline",
      emoji: "✨",
      tone: "pink",
      title: "Analytical QA Discipline",
      description:
        "My engineering mindset was forged in QA: uncovering brittle failure states, measuring p95 latency under stress, and crafting resilient end-to-end suites. I don’t just build happy paths; I design systems prepared for the chaos of real user input.",
    },
    {
      id: "product-craft",
      emoji: "🎀",
      tone: "mint",
      title: "Product Craft & Engineering",
      description:
        "Transitioning to full-stack development lets me solve defects at the root cause. From type-safe APIs in NestJS to fluid, accessible user interfaces in Next.js and Tailwind, I bring an organized, detail-focused craft to modern software delivery.",
    },
  ],
};

export const SELECTED_WORKS_DATA = {
  badge: {
    emoji: "🍭",
    text: "02 / SELECTED PROJECTS & IMPACT",
  },
  title: "Featured Engineering & QA Work",
  periodBadge: {
    emoji: "✨",
    text: "2023 — 2025 Portfolio",
  },
  projects: [
    {
      id: "icr-playwright",
      category: "01 / AUTOMATED QA SYSTEM",
      emoji: "🫧",
      tone: "pink",
      delayMs: 0,
      title: "India Crypto Research — Playwright QA Suite",
      description:
        "Engineered an end-to-end test automation architecture using Playwright and JavaScript for a high-traffic research platform. Features CI/CD regression pipelines, cross-browser snapshots, and automated flaky-test triage.",
      tags: ["Playwright", "JavaScript", "Allure Reports"],
    },
    {
      id: "icr-k6-load",
      category: "02 / LOAD & PERFORMANCE",
      emoji: "⚡",
      tone: "mint",
      delayMs: 100,
      title: "ICR Performance Dashboard & k6 Load Suite",
      description:
        "Designed rigorous stress and soak testing protocols using k6, paired with a custom HTML report dashboard to measure API throughput, server stress thresholds, and latency bottlenecks under load.",
      tags: ["k6", "Custom HTML Report", "Load Testing", "Performance Profiling"],
    },
    {
      id: "fullstack-commerce",
      category: "03 / FULL-STACK APPLICATION",
      emoji: "🛍️",
      tone: "pink",
      delayMs: 150,
      title: "Full-Stack Commerce & Web Platform",
      description:
        "Production-ready web application built with React, NestJS modular backend, PostgreSQL, and Tailwind CSS. Includes JWT authentication, Stripe checkout orchestration, and clean relational schema modeling.",
      tags: ["React", "NestJS", "PostgreSQL", "Tailwind CSS"],
    },
    {
      id: "custom-utm-tracker",
      category: "04 / INTERNAL TOOLING & ROI",
      emoji: "💰",
      tone: "mint",
      delayMs: 200,
      title: "Custom UTM Analytics & Link Tracker",
      description:
        "Developed a lightweight in-house UTM attribution and link generator with React, NestJS, PostgreSQL, and Tailwind CSS to replace paid SaaS tools, saving $25/month in recurring costs.",
      highlight: "$25/month",
      tags: ["React", "NestJS", "PostgreSQL", "Tailwind CSS"],
    },
  ],
  otherTools: [
    {
      id: "reporting",
      label: "Reporting Tool",
      emoji: "📊",
      tools: ["Azure DevOps"],
    },
    {
      id: "deployment",
      label: "Deployment",
      emoji: "🚀",
      tools: ["Jenkins", "Docker"],
    },
  ],
};

export const FOOTER_LINKS = [
  { label: "Work", href: "#selected-works" },
  { label: "Experience", href: "#resume" },
  { label: "Inquiries", href: "#contact" },
];
