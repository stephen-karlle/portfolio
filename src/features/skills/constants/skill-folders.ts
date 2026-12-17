import {
  Activity,
  Brackets,
  Cloud01,
  Code01,
  Database01,
  GitBranch01,
  LayersTwo01,
  Server01,
  ShieldTick,
  Stars02,
  Zap,
} from "@untitledui/icons";
import { FaAws } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiAnthropic,
  SiAxios,
  SiBun,
  SiCloudinary,
  SiCoolify,
  SiDocker,
  SiDotnet,
  SiElevenlabs,
  SiExpo,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithub,
  SiGoogle,
  SiGooglegemini,
  SiHetzner,
  SiHono,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiN8N,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPnpm,
  SiPostgresql,
  SiRailway,
  SiReact,
  SiReacthookform,
  SiRedis,
  SiRender,
  SiReplicate,
  SiShadcnui,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTraefikproxy,
  SiTypescript,
  SiVercel,
  SiVite,
  SiYarn,
  SiZod,
} from "react-icons/si";
import { VscAzure, VscAzureDevops } from "react-icons/vsc";

import { CloudFrontLogo } from "../components/logos/cloudfront-logo";
import { CohereLogo } from "../components/logos/cohere-logo";
import { Ec2Logo } from "../components/logos/ec2-logo";
import { HedraLogo } from "../components/logos/hedra-logo";
import type { Skill, SkillFolder } from "../types/skill.types";

const frontendSkills: Skill[] = [
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "React Native", icon: SiReact, color: "#61dafb" },
  { name: "Expo", icon: SiExpo },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
  { name: "Vite", icon: SiVite, color: "#a78bfa" },
  { name: "Framer Motion", icon: SiFramer, color: "#0055ff" },
  { name: "shadcn/ui", icon: SiShadcnui },
  { name: "React Hook Form", icon: SiReacthookform, color: "#ec5990" },
  { name: "Zod", icon: SiZod, color: "#408aff" },
];

const backendSkills: Skill[] = [
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Express.js", icon: SiExpress },
  { name: "Hono.js", icon: SiHono, color: "#e36002" },
  { name: "NestJS", icon: SiNestjs, color: "#e0234e" },
  { name: ".NET", icon: SiDotnet, color: "#7b5be6" },
  { name: "Razor Pages", icon: SiDotnet, color: "#7b5be6" },
  { name: "REST APIs", icon: Server01 },
  { name: "Socket.IO", icon: SiSocketdotio },
  { name: "JWT", icon: SiJsonwebtokens, color: "#d63aff" },
  { name: "Axios", icon: SiAxios, color: "#7c5cff" },
  { name: "Background Workers", icon: Activity },
  { name: "Job Queues", icon: Zap },
];

const dataSkills: Skill[] = [
  { name: "PostgreSQL", icon: SiPostgresql, color: "#699eca" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "Redis", icon: SiRedis, color: "#ff4438" },
  { name: "Cloudinary", icon: SiCloudinary, color: "#5c76ff" },
];

const cloudSkills: Skill[] = [
  { name: "Microsoft Azure", icon: VscAzure, color: "#0078d4" },
  { name: "Azure DevOps", icon: VscAzureDevops, color: "#0078d7" },
  { name: "AWS", icon: FaAws, color: "#ff9900" },
  { name: "EC2", icon: Ec2Logo, color: "#ff9900" },
  { name: "CloudFront", icon: CloudFrontLogo, color: "#a166ff" },
  { name: "Vercel", icon: SiVercel },
  { name: "Render", icon: SiRender },
  { name: "Railway", icon: SiRailway },
  { name: "Hetzner", icon: SiHetzner, color: "#d50c2d" },
  { name: "Coolify", icon: SiCoolify, color: "#8c52ff" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Traefik", icon: SiTraefikproxy, color: "#24a1c1" },
  { name: "UFW", icon: ShieldTick },
];

const aiSkills: Skill[] = [
  { name: "OpenAI", icon: RiOpenaiFill },
  { name: "Claude", icon: SiAnthropic, color: "#d97757" },
  { name: "Gemini", icon: SiGooglegemini, color: "#8e75b2" },
  { name: "Google AI", icon: SiGoogle, color: "#4285f4" },
  { name: "Cohere", icon: CohereLogo, color: "#ff7759" },
  { name: "ElevenLabs", icon: SiElevenlabs },
  { name: "Replicate", icon: SiReplicate },
  { name: "Hedra", icon: HedraLogo },
  { name: "PiAPI", icon: Stars02 },
  { name: "RunningHub", icon: Stars02 },
  { name: "n8n", icon: SiN8N, color: "#ea4b71" },
];

const engineeringSkills: Skill[] = [
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "GitHub", icon: SiGithub },
  { name: "Bun", icon: SiBun, color: "#fbf0df" },
  { name: "pnpm", icon: SiPnpm, color: "#f69220" },
  { name: "npm", icon: SiNpm, color: "#cb3837" },
  { name: "Yarn", icon: SiYarn, color: "#2c8ebb" },
  { name: "Component Systems", icon: LayersTwo01 },
  { name: "Design Systems", icon: LayersTwo01 },
  { name: "API Integration", icon: Server01 },
  { name: "Type-safe Architecture", icon: Brackets },
  { name: "Stripe", icon: SiStripe, color: "#635bff" },
];

export const SKILL_FOLDERS: SkillFolder[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Product interfaces engineered to feel immediate, expressive, and deliberate — from responsive web apps to native experiences.",
    icon: Code01,
    skills: frontendSkills,
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "APIs, workers, real-time systems, and application logic designed around reliability instead of just making requests work.",
    icon: Server01,
    skills: backendSkills,
  },
  {
    id: "data",
    title: "Data",
    description:
      "Relational, document, cache, vector, and object storage combined around the actual shape of the product.",
    icon: Database01,
    skills: dataSkills,
  },
  {
    id: "cloud",
    title: "Cloud",
    description: "From Azure and Azure DevOps to AWS, containers, edge delivery, and self-hosted infrastructure.",
    icon: Cloud01,
    skills: cloudSkills,
  },
  {
    id: "ai",
    title: "AI & Automation",
    description:
      "AI isn't a separate feature layer — I build it into products, workflows, media pipelines, and automation systems.",
    icon: Stars02,
    skills: aiSkills,
  },
  {
    id: "engineering",
    title: "Engineering",
    description:
      "The connective tissue: repositories, package systems, reusable architecture, integrations, and design systems.",
    icon: GitBranch01,
    skills: engineeringSkills,
  },
];
