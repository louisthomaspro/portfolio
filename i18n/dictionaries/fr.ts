import Blime from "@/public/projects/blime.jpg"
import { Education, Experience, Link, SkillGroup, Venture } from "@/types"

import { siteUrl } from "@/i18n/config"

export const dictionary = {
  profile: {
    name: "Louis Thomas",
    headline: "Product Engineer · ex-CTO Minea · Fullstack & IA",
    location: "Toulon, France",
    workMode: "Remote ou hybride",
    website: { label: "louisthomas.pro", url: siteUrl } satisfies Link,
    email: { label: "louisthomas.pro@gmail.com", url: "mailto:louisthomas.pro@gmail.com" } satisfies Link,
    linkedin: { label: "linkedin.com/in/louis-thomas", url: "https://www.linkedin.com/in/louis-thomas" } satisfies Link,
    phone: { label: "06 51 49 70 56", url: "tel:+33651497056" } satisfies Link,
    pitch:
      "Product Engineer, ex-CTO de Minea. Je fais le lien entre les utilisateurs, le business et la tech : comprendre un besoin, choisir ce qui a le plus d’impact, le construire vite avec l’IA sans négliger la qualité, puis regarder les chiffres pour décider de la suite.",
    summary:
      "Product Engineer, ex-CTO de Minea. Je fais le lien entre les utilisateurs, le business et la tech. 9 ans d’expérience, dont 2 ans et demi comme CTO d’un produit à plus de 500 k€ de MRR. Je pars des retours utilisateurs et des chiffres pour décider quoi construire, et je travaille au quotidien avec des agents IA.",
    availability: "Ouvert à un poste de Product Engineer ou de CTO, et aux missions freelance.",
    availabilityDetails:
      "Ouvert à un poste de Product Engineer ou de CTO, ainsi qu’à des missions freelance. Remote partout en France ou hybride autour de Toulon, déplacements ponctuels à Paris.",
  },
  ventures: [
    {
      company: "SeaLife",
      role: "Projet perso",
      start: "2026-06",
      summary:
        "App iOS et Android d’identification des espèces marines par IA, qui évolue en autonomie : des agents IA (Claude Code) lisent les avis, choisissent les améliorations et les développent.",
      description:
        "App iOS et Android d’identification des espèces marines par IA, qui évolue en autonomie : des agents IA (Claude Code) lisent les avis, choisissent les améliorations et les développent.",
      note: "App d’identification marine qui évolue en autonomie : des agents IA (Claude Code) lisent les avis et développent les améliorations.",
    },
    {
      company: "Hinter",
      role: "Cofondateur & CTO",
      start: "2026-02",
      end: "2026-06",
      summary: "Analyse publicitaire par IA pour les marques e-commerce et les agences, menée jusqu’au stade prototype.",
      description:
        "Analyse publicitaire par IA pour les marques e-commerce et les agences, menée jusqu’au stade prototype.",
      note: "Un outil qui analyse par IA les pubs des concurrents et les avis clients, pour dire aux marques quoi tester ensuite.",
      highlights: [
        "Un outil qui analyse par IA les pubs des concurrents et les avis clients, pour dire aux marques quoi tester ensuite.",
      ],
    },
    {
      company: "Blime",
      role: "Cofondateur & CTO",
      start: "2025-12",
      end: "2026-01",
      logo: Blime,
      summary: "Recherche et analyse de créateurs YouTube pour les marques, sur des millions de vidéos.",
      description: "Moteur de recherche d’influenceurs YouTube.",
      highlights: [
        "Pipelines data qui relient créateurs, vidéos et marques sponsors, sur des millions de vidéos YouTube, à petit coût.",
        "Lancement auprès des premiers utilisateurs avec abonnements payants.",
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
        "Pilotage technique et développement de la V2 d’un SaaS à plus de 500 k€ de MRR et 4 000 inscriptions par jour.",
      metrics: [
        { value: "500 k€", label: "de MRR" },
        { value: "4 000", label: "inscriptions / jour" },
      ],
      highlights: [
        "Refonte de l’architecture en Next.js en 5 mois pour gagner en flexibilité et accélérer l’itération produit.",
        "Optimisation des performances pour absorber les pics de trafic liés aux campagnes marketing et aux webinaires.",
        "Chatbot IA de support mis en place : 80 % des tickets résolus.",
        "Collaboration CDO/CMO sur produit, UX et marketing.",
      ],
    },
    {
      company: "DBS Bank",
      role: "Lead technique produit & Chef de projet",
      location: "Singapour",
      start: "2020-10",
      end: "2022-04",
      description: "Construction d’un CRM interne avec une équipe de 10 personnes.",
      highlights: [
        "Architecture front-end, roadmap technique et coordination d’équipes réparties dans plusieurs pays.",
      ],
    },
    {
      company: "Decathlon",
      role: "Développeur · IT Ops",
      location: "France · Singapour",
      start: "2017-09",
      end: "2020-08",
      highlights: [
        "Applications de formation et outils de reporting, puis backend et agilité sur une app mobile e-commerce à Singapour.",
      ],
    },
  ] satisfies Experience[],
  decathlonHome: [
    {
      company: "Decathlon Singapore",
      role: "Développeur · Scrum Master",
      location: "Singapour",
      start: "2020-03",
      end: "2020-08",
    },
    {
      company: "Decathlon France",
      role: "Développeur · IT Ops",
      start: "2017-09",
      end: "2020-03",
    },
  ] satisfies Experience[],
  skills: [
    { label: "Front", items: ["TypeScript", "Next.js", "React", "TanStack", "Tailwind"] },
    { label: "Back", items: ["Node.js", "PostgreSQL", "Supabase", "Stripe"] },
    { label: "Data & IA", items: ["ETL", "ClickHouse", "Elasticsearch", "LLM", "Embeddings", "MCP"] },
    { label: "Infra", items: ["Vercel", "AWS", "Docker", "CI/CD"] },
  ] satisfies SkillGroup[],
  education: [
    { school: "Polytech Tours", degree: "Diplôme d’ingénieur, informatique", start: 2017, end: 2020 },
  ] satisfies Education[],
  languages: [
    { label: "Français", level: "Langue maternelle" },
    { label: "Anglais", level: "Courant" },
  ],
  ui: {
    viewCv: "Voir mon CV",
    fullCv: "CV complet",
    experience: "Expérience",
    home: "Accueil",
    downloadPdf: "Télécharger en PDF",
    about: "À propos",
    available: "Disponible",
    contactMe: "Me contacter",
    location: "Localisation",
    myStack: "Ma stack",
    loadMore: "Voir plus",
    filterStack: "Filtrer la stack",
    stackLabel: "Stack",
    cvPageTitle: "CV",
    ogSubtitle: "9 ans d’expérience",
    sections: {
      profile: "Profil",
      experience: "Expérience",
      skills: "Compétences",
      education: "Formation",
      languages: "Langues",
    },
    dates: {
      present: "aujourd’hui",
      since: "Depuis",
      year: "an",
      years: "ans",
      month: "mois",
    },
  },
}

export type Dictionary = typeof dictionary
