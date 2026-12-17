import type { ComponentType } from "react";
import {
  Activity,
  Brackets,
  Cloud01,
  Code01,
  Database01,
  GitBranch01,
  LayersTwo01,
  Server01,
  Stars02,
  Zap,
} from "@untitledui/icons";

import {
  SiAnthropic,
  SiAxios,
  SiBun,
  SiCloudinary,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithub,
  SiGoogle,
  SiGooglegemini,
  SiHono,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPnpm,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRailway,
  SiRender,
  SiReplicate,
  SiShadcnui,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiYarn,
} from "react-icons/si";

type SkillIcon = ComponentType<{ className?: string }>;

export type Skill = {
  name: string;
  icon: SkillIcon;
};

export type SkillFolder = {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  accent: string;
  skills: Skill[];
};

const frontendSkills: Skill[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React Native", icon: SiReact },
  { name: "Expo", icon: SiExpo },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Vite", icon: SiVite },
  { name: "Framer Motion", icon: SiFramer },
  { name: "shadcn/ui", icon: SiShadcnui },
  { name: "React Hook Form", icon: Brackets },
  { name: "Zod", icon: Brackets },
];

const backendSkills: Skill[] = [
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "Hono.js", icon: SiHono },
  { name: "NestJS", icon: SiNestjs },
  { name: ".NET", icon: SiDotnet },
  { name: "Razor Pages", icon: Brackets },
  { name: "REST APIs", icon: Server01 },
  { name: "Socket.IO", icon: SiSocketdotio },
  { name: "JWT", icon: Brackets },
  { name: "Axios", icon: SiAxios },
  { name: "Background Workers", icon: Activity },
  { name: "Job Queues", icon: Zap },
];

const dataSkills: Skill[] = [
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Redis", icon: SiRedis },
  { name: "Cloudinary", icon: SiCloudinary },
];

const cloudSkills: Skill[] = [
  { name: "Microsoft Azure", icon: Cloud01 },
  { name: "Azure DevOps", icon: Cloud01 },
  { name: "AWS", icon: Cloud01 },
  { name: "EC2", icon: Cloud01 },
  { name: "CloudFront", icon: Cloud01 },
  { name: "Vercel", icon: SiVercel },
  { name: "Render", icon: SiRender },
  { name: "Railway", icon: SiRailway },
  { name: "Hetzner", icon: Cloud01 },
  { name: "Coolify", icon: Cloud01 },
  { name: "Docker", icon: SiDocker },
  { name: "Traefik", icon: Cloud01 },
  { name: "UFW", icon: Cloud01 },
];

const aiSkills: Skill[] = [
  { name: "OpenAI", icon: Stars02 },
  { name: "Claude", icon: SiAnthropic },
  { name: "Gemini", icon: SiGooglegemini },
  { name: "Google AI", icon: SiGoogle },
  { name: "Cohere", icon: Stars02 },
  { name: "ElevenLabs", icon: Stars02 },
  { name: "Replicate", icon: SiReplicate },
  { name: "Hedra", icon: Stars02 },
  { name: "PiAPI", icon: Stars02 },
  { name: "RunningHub", icon: Stars02 },
  { name: "n8n", icon: Stars02 },
];

const engineeringSkills: Skill[] = [
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Bun", icon: SiBun },
  { name: "pnpm", icon: SiPnpm },
  { name: "npm", icon: SiNpm },
  { name: "Yarn", icon: SiYarn },
  { name: "Component Systems", icon: LayersTwo01 },
  { name: "Design Systems", icon: LayersTwo01 },
  { name: "API Integration", icon: Server01 },
  { name: "Type-safe Architecture", icon: Brackets },
  { name: "Stripe", icon: SiStripe },
];

export const skillFolders: SkillFolder[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Product interfaces engineered to feel immediate, expressive, and deliberate — from responsive web apps to native experiences.",
    icon: Code01,
    accent: "#8b5cf6",
    skills: frontendSkills,
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "APIs, workers, real-time systems, and application logic designed around reliability instead of just making requests work.",
    icon: Server01,
    accent: "#f87171",
    skills: backendSkills,
  },
  {
    id: "data",
    title: "Data",
    description:
      "Relational, document, cache, vector, and object storage combined around the actual shape of the product.",
    icon: Database01,
    accent: "#38bdf8",
    skills: dataSkills,
  },
  {
    id: "cloud",
    title: "Cloud",
    description:
      "From Azure and Azure DevOps to AWS, containers, edge delivery, and self-hosted infrastructure.",
    icon: Cloud01,
    accent: "#34d399",
    skills: cloudSkills,
  },
  {
    id: "ai",
    title: "AI & Automation",
    description:
      "AI isn't a separate feature layer — I build it into products, workflows, media pipelines, and automation systems.",
    icon: Stars02,
    accent: "#fbbf24",
    skills: aiSkills,
  },
  {
    id: "engineering",
    title: "Engineering",
    description:
      "The connective tissue: repositories, package systems, reusable architecture, integrations, and design systems.",
    icon: GitBranch01,
    accent: "#a78bfa",
    skills: engineeringSkills,
  },
];
