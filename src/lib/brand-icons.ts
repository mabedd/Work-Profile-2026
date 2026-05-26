import type { SimpleIcon } from "simple-icons";
import {
  siDocker,
  siDotnet,
  siGit,
  siGooglecloud,
  siJira,
  siKubernetes,
  siMongodb,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siTypescript,
  siGithub,
} from "simple-icons";
import {
  Award,
  Building2,
  Cloud,
  GraduationCap,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";

/** Brands removed from simple-icons — paths from the Simple Icons project (CC0). */
export const customBrandIcons = {
  linkedin: {
    title: "LinkedIn",
    hex: "0A66C2",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  microsoftoutlook: {
    title: "Microsoft Outlook",
    hex: "0078D4",
    path: "M24 7.387v10.478c0 .23-.08.424-.238.576a.793.793 0 0 1-.595.24h-8.36l-4.47 4.47v-4.47H2.84a.795.795 0 0 1-.595-.24.806.806 0 0 1-.245-.576V7.387c0-.238.082-.434.245-.589a.797.797 0 0 1 .595-.241h20.32c.238 0 .432.08.59.241s.24.351.24.589zm-9.99 5.447l-3.502-2.624a.5.5 0 0 0-.757.42v5.213h4.259v-3.009zm-5.5-2.624l-3.502 2.624v3.009h4.259V10.63a.5.5 0 0 0-.757-.42zM0 7.387v10.478c0 .23.08.424.238.576a.793.793 0 0 0 .595.24h8.36l4.47 4.47v-4.47h11.325a.795.795 0 0 0 .595-.24.806.806 0 0 0 .245-.576V7.387l-8.174 6.12a1.5 1.5 0 0 1-1.811 0L0 7.387z",
  },
} as const;

export type CustomBrandSlug = keyof typeof customBrandIcons;

export const simpleBrandIcons: Record<string, SimpleIcon> = {
  react: siReact,
  typescript: siTypescript,
  dotnet: siDotnet,
  nodedotjs: siNodedotjs,
  python: siPython,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  docker: siDocker,
  kubernetes: siKubernetes,
  googlecloud: siGooglecloud,
  git: siGit,
  nginx: siNginx,
  jira: siJira,
  github: siGithub,
};

export type LucideBrandSlug = "building" | "graduation" | "award" | "cloud" | "health";

export const lucideBrandIcons: Record<LucideBrandSlug, LucideIcon> = {
  building: Building2,
  graduation: GraduationCap,
  award: Award,
  cloud: Cloud,
  health: HeartPulse,
};

export type BrandIconSlug =
  | keyof typeof simpleBrandIcons
  | CustomBrandSlug
  | LucideBrandSlug;

export type SocialIconName = "linkedin" | "github" | "outlook";

const socialIconSlugs: Record<SocialIconName, BrandIconSlug> = {
  linkedin: "linkedin",
  github: "github",
  outlook: "microsoftoutlook",
};

export function socialIconSlug(name: SocialIconName): BrandIconSlug {
  return socialIconSlugs[name];
}

export function resolveBrandIcon(slug: string): {
  kind: "simple" | "custom" | "lucide";
  simple?: SimpleIcon;
  custom?: (typeof customBrandIcons)[CustomBrandSlug];
  lucide?: LucideIcon;
} | null {
  const brandSlug =
    slug in socialIconSlugs ? socialIconSlugs[slug as SocialIconName] : slug;

  if (brandSlug in lucideBrandIcons) {
    return {
      kind: "lucide",
      lucide: lucideBrandIcons[brandSlug as LucideBrandSlug],
    };
  }
  if (brandSlug in customBrandIcons) {
    return {
      kind: "custom",
      custom: customBrandIcons[brandSlug as CustomBrandSlug],
    };
  }
  if (brandSlug in simpleBrandIcons) {
    return {
      kind: "simple",
      simple: simpleBrandIcons[brandSlug],
    };
  }
  return null;
}
