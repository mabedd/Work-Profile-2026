import type { SocialIconName } from "@/lib/brand-icons";
import type { SkillIconName } from "@/lib/skill-icons";

export interface SocialLink {
  name: string;
  url: string;
  icon: SocialIconName;
}

export interface ExperienceRole {
  title: string;
  period: string;
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  logo?: string;
  roles: ExperienceRole[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  logo?: string;
}

export interface SkillCategory {
  title: string;
  icon: SkillIconName;
  skills: string[];
}

export interface TechStackItem {
  name: string;
  logo: string;
  category: string;
}

export interface CertificateItem {
  name: string;
  issuer: string;
  logo: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  image: string;
  subtitle: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  bio: string;
  closing: {
    title: string;
    message: string;
  };
  social: SocialLink[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  techStack: TechStackItem[];
  certificates: CertificateItem[];
}

export const profile: ProfileData = {
  name: "Mohammed Abed",
  initials: "MA",
  image:
    "/Abed_PersonalImg.jpeg",
  subtitle: "Full-Stack Software & AI Engineer · Technical Lead",
  tagline:
    "Building reliable, large-scale platforms where cloud, architecture, and engineering meet thoughtful, modern engineering.",
  location: "Riyadh, Saudi Arabia",
  phone: "+966 500 098128",
  email: "mohammed.o.abed@outlook.com",
  bio: `I'm a software engineer and technical lead who enjoys building reliable software at scale — from traditional platforms to AI-powered products. I combine hands-on development with architecture and team leadership, turning complex requirements into systems that are clear, maintainable, and built to last.
A meaningful part of my work is in AI and Gen AI: integrating LLMs, shipping agent-based workflows, and taking intelligent features from prototype to production. I also lead across full-stack engineering, solution design, and delivery, with a steady focus on quality, collaboration, and thoughtful trade-offs. I hold an MBA in IT Strategy & Governance alongside a B.Sc. in Software Engineering, and I'm certified in PMP, ITIL v4, Google Gen AI, and Azure Fundamentals.`,
  closing: {
    title: "Let's build something meaningful.",
    message:
      "Whether you're exploring a collaboration, hiring for a challenging role, or just want to talk systems and architecture — I'd love to hear from you.",
  },
  social: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mohammed-abed-itil",
      icon: "linkedin",
    },
    {
      name: "GitHub",
      url: "https://github.com/mabedd",
      icon: "github",
    },
  ],
  experience: [
    {
      company: "McKinsey & Company | Quantum Black, AI by McKinsey",
      location: "Riyadh, Saudi Arabia",
      period: "April 2026 – Present",
      logo: "/logoMcKinsey.png",
      roles: [
        {
          title: "Software Engineer II",
          period: "April 2026 – Present",
          highlights: [
            "Engineering enterprise-grade software solutions for global clients across industries.",
            "Contributing to scalable platform development, integration patterns, and delivery excellence.",
            "Collaborating with cross-functional teams to translate complex business needs into robust technical outcomes.",
            "Building AI and Gen AI capabilities, from LLM integration to production-ready intelligent features.",
            "Designing and shipping agent-based workflows that automate complex tasks and augment team delivery.",
          ],
        },
      ],
    },
    {
      company: "National Health Information Center (NHIC)",
      location: "Riyadh, Saudi Arabia",
      period: "2021 – April 2026",
      logo: "/logoNHIC.png",
      roles: [
        {
          title: "Lead Software Engineer",
          period: "Oct 2024 – April 2026",
          highlights: [
            "Lead a cross-functional software engineering team, ensuring technical excellence and high reliability.",
            "Spearhead key enhancements to the National Unified Health Record (nphies), standardizing modalities data exchange.",
            "Direct end-to-end technical delivery for the National Health Core Registry, integrating national data sources.",
            "Technical Project Manager overseeing national health projects, ensuring successful delivery.",
          ],
        },
        {
          title: "Software Engineer",
          period: "Jan 2023 – Oct 2024",
          highlights: [
            "Supported nationwide onboarding of 2,500+ healthcare facilities to nphies.",
            "Built the national eServices Portal, a service catalog, structured service offerings, and lifecycle management for health digital services.",
            "Delivered API integration, access management, and secure provisioning so partners can discover, subscribe to, and consume platform capabilities.",
            "Built the Object Identifier (OID) Registry for interoperability alignment with nphies.",
          ],
        },
      ],
    },
    {
      company: "National Health Information Center (NHIC)",
      location: "Riyadh, Saudi Arabia",
      period: "August 2021 – March 2022",
      logo: "/logoNHIC.png",
      roles: [
        {
          title: "Coop Trainee",
          period: "Aug 2021 – Mar 2022",
          highlights: [
            "Built the National Health Accounts system for Revenue Cycle Management among healthcare providers.",
            "Conducted a pilot study on AI in radiology for early breast cancer diagnosis.",
          ],
        },
      ],
    },
    {
      company: "Research & Initiatives Center, Prince Sultan University",
      location: "Riyadh, Saudi Arabia",
      period: "Sep 2020 – Jul 2021",
      logo: "/logoPSU.png",
      roles: [
        {
          title: "Undergraduate Research Assistant",
          period: "Sep 2020 – Jul 2021",
          highlights: [
            "Worked on research projects in Computer Vision and Machine Learning at the Robotics & IoT Lab.",
            "Designed and developed an AI surveillance system for construction sites using object detection for real-time safety monitoring.",
            "Won 1st place in the KAUST challenge: Ideas and Solutions for Hajj and Umrah.",
          ],
        },
      ],
    },
    {
      company: "Smart Methods",
      location: "Riyadh, Saudi Arabia",
      period: "Jun 2020 – Aug 2020",
      logo: "/logoSmartmethods.png",
      roles: [
        {
          title: "IoT and AI Intern",
          period: "Jun 2020 – Aug 2020",
          highlights: [
           ' Developed and maintained robotics integration control panel applications using HTML, CSS, and PHP.',
'Integrated backend logic with robotics hardware for seamless communication and automation.',
          ],
        },
      ],
    },
  ],
  education: [
    {
      degree: "MBA — IT Strategy & Governance",
      institution: "Edinburgh Napier University",
      location: "Edinburgh, United Kingdom",
      period: "2023 – 2025",
      logo: "/napierUni.png",
    },
    {
      degree: "B.Sc. Software Engineering",
      institution: "Prince Sultan University",
      location: "Riyadh, Saudi Arabia",
      period: "2017 – 2022",
      logo: "/psuUni.png",
    },
  ],
  skills: [
    {
      title: "Engineering",
      icon: "zap",
      skills: [
        "Software Engineering",
        "Full-Stack Development",
        "Solution Architecture",
        "Microservices",
        "Distributed Systems",
        "API Design",
        "SQL / NoSQL Databases",
      ],
    },
    {
      title: "Development",
      icon: "code",
      skills: [
        "React & TypeScript",
        ".NET",
        "FastAPI",
        "REST & GraphQL APIs",
        "Domain-Driven Design",
        "System Integration",
        "API Management",
        "API Gateway",
      ],
    },
    {
      title: "Data & AI",
      icon: "brain",
      skills: [
        "Large Language Models (LLMs)",
        "Generative AI",
        "Agentic AI",
        "Model Context Protocol (MCP)",
        "Machine Learning",
        "Deep Learning",
        "Data Engineering",
        "Data Analysis",
        "Data Visualization"
      ],
    },
    {
      title: "DevOps & Cloud",
      icon: "cloud",
      skills: [
        "CI/CD Pipelines",
        "Docker & Containerization",
        "AWS · GCP · Azure",
        "NGINX",
        "APM & Observability",
      ],
    },
    {
      title: "Tools",
      icon: "wrench",
      skills: [
        "Git",
        "Azure DevOps",
        "GitHub",
        "GitLab",
        "Apigee API Management",
        "Jira",
        "Postman",
      ],
    },
    {
      title: "Project & Leadership",
      icon: "target",
      skills: [
        "Technical Leadership",
        "Agile Delivery",
        "IT Governance",
        "Stakeholder Coordination",
        "Risk Management",
        "Strategic Planning",
      ],
    },
  ],
  techStack: [
    { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB", category: "Frontend" },

    { name: ".NET", logo: "https://cdn.simpleicons.org/dotnet/512BD4", category: "Backend" },
    { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/339933", category: "Backend" },
    { name: "FastAPI", logo: "https://cdn.simpleicons.org/fastapi/009688", category: "Backend" },

    { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript/3178C6", category: "Language" },
    { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB", category: "Language" },
    {
      name: "C#",
      logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/csharp.svg",
      category: "Language",
    },

    { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1", category: "Database" },
    { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248", category: "Database" },
    {
      name: "SQL Server",
      logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftsqlserver.svg",
      category: "Database",
    },

    { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED", category: "DevOps" },
    { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5", category: "DevOps" },
    { name: "NGINX", logo: "https://cdn.simpleicons.org/nginx/009639", category: "DevOps" },

    {
      name: "AWS",
      logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg",
      category: "Cloud",
    },
    { name: "Google Cloud", logo: "https://cdn.simpleicons.org/googlecloud/4285F4", category: "Cloud" },
    {
      name: "Azure",
      logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg",
      category: "Cloud",
    },

    { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032", category: "Tools" },
    { name: "Apigee", logo: "/apigee.svg", category: "Integration" },
    { name: "Jira", logo: "https://cdn.simpleicons.org/jira/0052CC", category: "Tools" },
  ],
  certificates: [
    {
      name: "Project Management Professional (PMP)",
      issuer: "Project Management Institute",
      logo: "/cert-pmp.png",
    },
    {
      name: "Information Technology Infrastructure Library (ITIL) v4 Foundation",
      issuer: "Axelos / PeopleCert",
      logo: "/cert-itil.png",
    },
    {
      name: "Google Cloud Certified Gen AI Leader",
      issuer: "Google Cloud",
      logo: "/cert-google-genai.png",
    },
    {
      name: "Microsoft Azure Certified: Azure Fundamentals",
      issuer: "Microsoft Azure",
      logo: "/cert-azure.png",
    },
  ],
};
