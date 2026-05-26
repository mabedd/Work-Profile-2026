import {
  Award,
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  ShieldCheck,
  Target,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type SkillIconName =
  | "zap"
  | "code"
  | "brain"
  | "cloud"
  | "wrench"
  | "target"
  | "award"
  | "compass"
  | "users"
  | "shield";

export const skillIcons: Record<SkillIconName, LucideIcon> = {
  zap: Zap,
  code: Code2,
  brain: BrainCircuit,
  cloud: Cloud,
  wrench: Wrench,
  target: Target,
  award: Award,
  compass: Compass,
  users: Users,
  shield: ShieldCheck,
};
