import Blime from "@/public/projects/blime.jpg"
import { Education, Experience, Link, SkillGroup, Venture } from "@/types"

import { siteUrl } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries/fr"

export const dictionary = {
  profile: {
    name: "Louis Thomas",
    headline: "Product Engineer · ex-CTO Minea · Full-stack & AI",
    location: "Toulon, France",
    workMode: "Remote or hybrid",
    website: { label: "louisthomas.pro", url: siteUrl } satisfies Link,
    email: { label: "louisthomas.pro@gmail.com", url: "mailto:louisthomas.pro@gmail.com" } satisfies Link,
    linkedin: { label: "linkedin.com/in/louis-thomas", url: "https://www.linkedin.com/in/louis-thomas" } satisfies Link,
    phone: { label: "+33 6 51 49 70 56", url: "tel:+33651497056" } satisfies Link,
    pitch:
      "Product Engineer, former CTO at Minea. I bridge users, business, and tech: understand a need, pick what will have the most impact, build it fast with AI without cutting corners on quality, then look at the numbers to decide what comes next.",
    summary:
      "Product Engineer, former CTO at Minea. I bridge users, business, and tech. 9 years of experience, including two and a half years as CTO of a product at €500k+ MRR. I use user feedback and data to decide what to build, and I work with AI agents every day.",
    availability: "Open to Product Engineer or CTO roles, and freelance engagements.",
    availabilityDetails:
      "Open to Product Engineer or CTO roles, as well as freelance work. Remote anywhere in France or hybrid around Toulon, with occasional trips to Paris.",
  },
  ventures: [
    {
      company: "SeaLife",
      role: "Side project",
      start: "2026-06",
      summary:
        "iOS and Android app that identifies marine species with AI and evolves on its own: AI agents (Claude Code) read user reviews, pick improvements, and build them.",
      description:
        "iOS and Android app that identifies marine species with AI and evolves on its own: AI agents (Claude Code) read user reviews, pick improvements, and build them.",
      note: "Marine species ID app that evolves on its own: AI agents (Claude Code) read user reviews and build the improvements.",
    },
    {
      company: "Hinter",
      role: "Co-founder & CTO",
      start: "2026-02",
      end: "2026-06",
      summary: "AI-powered ad intelligence for e-commerce brands and agencies, taken to prototype stage.",
      description: "AI-powered ad intelligence for e-commerce brands and agencies, taken to prototype stage.",
      note: "A tool that uses AI to analyze competitor ads and customer reviews, to tell brands what to test next.",
      highlights: [
        "A tool that uses AI to analyze competitor ads and customer reviews, to tell brands what to test next.",
      ],
    },
    {
      company: "Blime",
      role: "Co-founder & CTO",
      start: "2025-12",
      end: "2026-01",
      logo: Blime,
      summary: "YouTube creator search and analytics for brands, across millions of videos.",
      description: "YouTube influencer search engine.",
      highlights: [
        "Data pipelines linking creators, videos, and sponsor brands across millions of YouTube videos, at low cost.",
        "Launch to early users with paid subscriptions.",
      ],
    },
  ] satisfies Venture[],
  experiences: [
    {
      company: "Minea",
      role: "CTO",
      start: "2023-04",
      end: "2025-10",
      description:
        "Technical leadership and V2 development of a SaaS at €500k+ MRR with 4,000 sign-ups per day.",
      metrics: [
        { value: "€500k", label: "MRR" },
        { value: "4,000", label: "sign-ups / day" },
      ],
      highlights: [
        "Rebuilt the architecture on Next.js in 5 months for greater flexibility and faster product iteration.",
        "Performance work to handle traffic spikes from marketing campaigns and webinars.",
        "Set up an AI support chatbot: 80% of tickets resolved.",
        "Partnered with CDO and CMO on product, UX, and marketing.",
      ],
    },
    {
      company: "DBS Bank",
      role: "Product technical lead & Project manager",
      location: "Singapore",
      start: "2020-10",
      end: "2022-04",
      description: "Built an internal CRM with a team of 10 people.",
      highlights: [
        "Front-end architecture, technical roadmap, and coordination of teams across multiple countries.",
      ],
    },
    {
      company: "Decathlon",
      role: "Developer · IT Ops",
      location: "France · Singapore",
      start: "2017-09",
      end: "2020-08",
      highlights: [
        "Training apps and reporting tools, then backend and agile delivery on a mobile e-commerce app in Singapore.",
      ],
    },
  ] satisfies Experience[],
  decathlonHome: [
    {
      company: "Decathlon Singapore",
      role: "Developer · Scrum Master",
      location: "Singapore",
      start: "2020-03",
      end: "2020-08",
    },
    {
      company: "Decathlon France",
      role: "Developer · IT Ops",
      start: "2017-09",
      end: "2020-03",
    },
  ] satisfies Experience[],
  skills: [
    { label: "Front", items: ["TypeScript", "Next.js", "React", "TanStack", "Tailwind"] },
    { label: "Back", items: ["Node.js", "PostgreSQL", "Supabase", "Stripe"] },
    { label: "Data & AI", items: ["ETL", "ClickHouse", "Elasticsearch", "LLM", "Embeddings", "MCP"] },
    { label: "Infra", items: ["Vercel", "AWS", "Docker", "CI/CD"] },
  ] satisfies SkillGroup[],
  education: [
    { school: "Polytech Tours", degree: "Master's-level engineering degree, computer science", start: 2017, end: 2020 },
  ] satisfies Education[],
  languages: [
    { label: "French", level: "Native" },
    { label: "English", level: "Fluent" },
  ],
  ui: {
    viewCv: "View my resume",
    fullCv: "Full resume",
    experience: "Experience",
    home: "Home",
    downloadPdf: "Download PDF",
    about: "About",
    available: "Available",
    contactMe: "Contact me",
    location: "Location",
    myStack: "My stack",
    loadMore: "Load more",
    filterStack: "Filter stack",
    stackLabel: "Stack",
    cvPageTitle: "Resume",
    ogSubtitle: "9 years of experience",
    sections: {
      profile: "Profile",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
    },
    dates: {
      present: "present",
      since: "Since",
      year: "year",
      years: "years",
      month: "months",
    },
  },
} satisfies Dictionary
