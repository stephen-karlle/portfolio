"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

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

import { useInView } from "@hooks/useInView";
import Vignette from "@components/effects/vignette";
import { MagicCard } from "@components/effects/magic-card";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

type IconType = React.ComponentType<{
  className?: string;
  style?: React.CSSProperties;
}>;

type Skill = {
  name: string;
  icon: IconType;
  weight?: number;
};

type Domain = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  short: string;
  description: string;
  icon: IconType;
  accent: string;
  rgb: string;
  skills: Skill[];
  metrics: {
    value: string;
    label: string;
  }[];
};

/* -------------------------------------------------------------------------- */
/* TECHNOLOGY DATA                                                            */
/* -------------------------------------------------------------------------- */

const frontendSkills: Skill[] = [
  { name: "React", icon: SiReact, weight: 1 },
  { name: "Next.js", icon: SiNextdotjs, weight: 1 },
  { name: "TypeScript", icon: SiTypescript, weight: 1 },
  { name: "JavaScript", icon: SiJavascript, weight: 1 },
  { name: "React Native", icon: SiReact, weight: 1 },
  { name: "Expo", icon: SiExpo, weight: 1 },
  { name: "Tailwind CSS", icon: SiTailwindcss, weight: 1 },
  { name: "Vite", icon: SiVite, weight: 1 },
  { name: "Framer Motion", icon: SiFramer, weight: 1 },
  { name: "shadcn/ui", icon: SiShadcnui, weight: 1 },
  { name: "React Hook Form", icon: Brackets, weight: 1 },
  { name: "Zod", icon: Brackets, weight: 1 },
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

const domains: Domain[] = [
  {
    id: "frontend",
    number: "01",
    eyebrow: "INTERFACE ENGINE",
    title: "Frontend",
    short: "Interfaces",
    description:
      "Product interfaces engineered to feel immediate, expressive, and deliberate — from responsive web apps to native experiences.",
    icon: Code01,
    accent: "#8b5cf6",
    rgb: "139,92,246",
    skills: frontendSkills,
    metrics: [
      { value: "12", label: "core tools" },
      { value: "WEB", label: "native" },
      { value: "UI", label: "systems" },
    ],
  },
  {
    id: "backend",
    number: "02",
    eyebrow: "SERVICE ENGINE",
    title: "Backend",
    short: "Services",
    description:
      "APIs, workers, real-time systems, and application logic designed around reliability instead of just making requests work.",
    icon: Server01,
    accent: "#f87171",
    rgb: "248,113,113",
    skills: backendSkills,
    metrics: [
      { value: "12", label: "core tools" },
      { value: "API", label: "services" },
      { value: "RT", label: "realtime" },
    ],
  },
  {
    id: "data",
    number: "03",
    eyebrow: "DATA ENGINE",
    title: "Data",
    short: "Storage",
    description:
      "Relational, document, cache, vector, and object storage combined around the actual shape of the product.",
    icon: Database01,
    accent: "#38bdf8",
    rgb: "56,189,248",
    skills: dataSkills,
    metrics: [
      { value: "07", label: "core tools" },
      { value: "SQL", label: "relational" },
      { value: "VEC", label: "semantic" },
    ],
  },
  {
    id: "cloud",
    number: "04",
    eyebrow: "INFRASTRUCTURE ENGINE",
    title: "Cloud",
    short: "Infrastructure",
    description:
      "From Azure and Azure DevOps to AWS, containers, edge delivery, and self-hosted infrastructure.",
    icon: Cloud01,
    accent: "#34d399",
    rgb: "52,211,153",
    skills: cloudSkills,
    metrics: [
      { value: "13", label: "core tools" },
      { value: "AZ", label: "cloud" },
      { value: "OPS", label: "delivery" },
    ],
  },
  {
    id: "ai",
    number: "05",
    eyebrow: "INTELLIGENCE ENGINE",
    title: "AI & Automation",
    short: "Intelligence",
    description:
      "AI isn't a separate feature layer — I build it into products, workflows, media pipelines, and automation systems.",
    icon: Stars02,
    accent: "#fbbf24",
    rgb: "251,191,36",
    skills: aiSkills,
    metrics: [
      { value: "11", label: "core tools" },
      { value: "LLM", label: "models" },
      { value: "AUTO", label: "workflows" },
    ],
  },
  {
    id: "engineering",
    number: "06",
    eyebrow: "SYSTEM ENGINE",
    title: "Engineering",
    short: "Architecture",
    description:
      "The connective tissue: repositories, package systems, reusable architecture, integrations, and design systems.",
    icon: GitBranch01,
    accent: "#a78bfa",
    rgb: "167,139,250",
    skills: engineeringSkills,
    metrics: [
      { value: "11", label: "core tools" },
      { value: "DX", label: "developer" },
      { value: "SYS", label: "architecture" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* SKILL CHIP                                                                 */
/* -------------------------------------------------------------------------- */

function SkillChip({
  skill,
  accent,
  index,
}: {
  skill: Skill;
  accent: string;
  index: number;
}) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration: 0.35,
        delay: 0.02 * index,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -2 }}
      className="group flex items-center gap-2.5 rounded-[14px] px-3 py-2.5 transition-all duration-200"
      style={{
        background: "rgba(255,255,255,0.018)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04)",
      }}
    >
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-200"
        style={{
          background: `${accent}0c`,
          color: accent,
        }}
      >
        <Icon className="h-3.5 w-3.5" />
      </div>

      <span className="truncate text-[11px] font-medium text-gray-500 transition-colors duration-200 group-hover:text-gray-200">
        {skill.name}
      </span>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* MAIN COMPONENT                                                             */
/* -------------------------------------------------------------------------- */

const Skills = () => {
  const [activeGroup, setActiveGroup] = useState("frontend");
  const pauseRef = useRef(false);
  const pauseTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [ref, inView] = useInView<HTMLDivElement>();

  const active = useMemo(
    () =>
      domains.find((domain) => domain.id === activeGroup) ??
      domains[0],
    [activeGroup]
  );

  /* Manual selection — pause auto-rotate for 10s then resume */
  const handleManualSelect = useCallback((id: string) => {
    setActiveGroup(id);
    pauseRef.current = true;
    if (pauseTimeout.current) clearTimeout(pauseTimeout.current);
    pauseTimeout.current = setTimeout(() => {
      pauseRef.current = false;
    }, 10000);
  }, []);

  /* Auto-rotate every 5 seconds */
  useEffect(() => {
    if (!inView) return;

    const interval = setInterval(() => {
      if (pauseRef.current) return;
      setActiveGroup((prev) => {
        const idx = domains.findIndex((d) => d.id === prev);
        return domains[(idx + 1) % domains.length].id;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [inView]);

  /* Keyboard navigation */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!inView) return;

      const currentIndex = domains.findIndex(
        (domain) => domain.id === activeGroup
      );

      if (event.key === "ArrowRight") {
        const next =
          domains[(currentIndex + 1) % domains.length];
        handleManualSelect(next.id);
      }

      if (event.key === "ArrowLeft") {
        const previous =
          domains[
            (currentIndex - 1 + domains.length) %
              domains.length
          ];
        handleManualSelect(previous.id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeGroup, inView, handleManualSelect]);

  const ActiveIcon = active.icon;

  return (
    <section
      ref={ref}
      id="skills"
      className="relative isolate w-full overflow-clip bg-transparent py-28 sm:py-36"
    >
      <div className="relative w-full">
        {/* ================================================================ */}
        {/* AMBIENT BACKGROUND                                               */}
        {/* ================================================================ */}

        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            className="absolute left-[12%] top-[20%] h-72 w-72 rounded-full blur-[120px]"
            animate={{
              opacity: [0.04, 0.09, 0.04],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ background: active.accent }}
          />

          <motion.div
            className="absolute right-[8%] top-[50%] h-80 w-80 rounded-full blur-[140px]"
            animate={{
              opacity: [0.03, 0.07, 0.03],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3,
            }}
            style={{ background: active.accent }}
          />
        </div>

        {/* ================================================================ */}
        {/* HEADER                                                           */}
        {/* ================================================================ */}

        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : {}
          }
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-20 mx-auto mb-12 flex w-full flex-col items-center px-5 text-center sm:mb-16"
        >
          <div className="mb-5 flex items-center gap-2">
            <Code01 className="w-4 h-4" style={{ color: "#8b5cf6" }} />
            <p className="text-gray-200 text-sm font-medium">
              The Toolbox
            </p>
          </div>

          <h2 className="text-4xl sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-gray-100 to-gray-300 font-semibold text-center leading-tight tracking-tight">
            Built to Ship
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            I move across the entire product surface — interface,
            application logic, data, infrastructure, AI, and the
            systems connecting them.
          </p>
        </motion.div>

        {/* ================================================================ */}
        {/* DOMAIN TABS                                                      */}
        {/* ================================================================ */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={
            inView ? { opacity: 1, y: 0 } : {}
          }
          transition={{
            duration: 0.6,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-20 mx-auto mb-5 max-w-4xl px-4 sm:px-6"
        >
          <div className="flex gap-1 overflow-x-auto rounded-2xl bg-white/[0.02] p-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {domains.map((domain) => {
              const Icon = domain.icon;
              const selected = domain.id === active.id;

              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => handleManualSelect(domain.id)}
                  className="relative flex shrink-0 flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 transition-colors duration-200 sm:px-4"
                >
                  {selected && (
                    <motion.div
                      layoutId="skills-tab-bg"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: `${domain.accent}0c`,
                        boxShadow: `inset 0 0 0 1px ${domain.accent}20`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}

                  <Icon
                    className="relative h-3.5 w-3.5 shrink-0"
                    style={{
                      color: selected ? domain.accent : "#4b5563",
                    }}
                  />

                  <span
                    className={`relative hidden whitespace-nowrap text-[11px] font-medium transition-colors duration-200 sm:inline ${
                      selected ? "text-gray-200" : "text-gray-600"
                    }`}
                  >
                    {domain.title}
                  </span>

                  <span
                    className={`relative whitespace-nowrap text-[11px] font-medium transition-colors duration-200 sm:hidden ${
                      selected ? "text-gray-200" : "text-gray-600"
                    }`}
                  >
                    {domain.short}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ================================================================ */}
        {/* CONTENT CARD                                                     */}
        {/* ================================================================ */}

        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : {}
          }
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6"
        >
          <MagicCard
            mode="orb"
            glowFrom={active.accent}
            glowTo="#6d28d9"
            glowSize={420}
            glowBlur={70}
            glowOpacity={0.22}
            className="rounded-[24px]"
          >
            <div className="relative overflow-hidden rounded-[24px] bg-[#070912]/95">
              {/* Dot grid background */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.018]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Inner ambient glow */}
              <motion.div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-[100px]"
                animate={{
                  opacity: [0.08, 0.16, 0.08],
                  scale: [0.85, 1.1, 0.85],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ background: active.accent }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{
                    opacity: 0,
                    y: 14,
                    filter: "blur(6px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                    filter: "blur(4px)",
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 p-5 sm:p-8"
                >
                  {/* ---------------------------------------------------- */}
                  {/* Domain header                                         */}
                  {/* ---------------------------------------------------- */}

                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="rounded-md px-1.5 py-0.5 font-mono text-[9px] font-medium"
                          style={{
                            background: `${active.accent}12`,
                            color: active.accent,
                          }}
                        >
                          {active.number}
                        </span>

                        <span
                          className="font-mono text-[8px] uppercase tracking-[0.18em]"
                          style={{ color: `${active.accent}77` }}
                        >
                          {active.eyebrow}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {active.title}
                      </h3>

                      <p className="mt-2 max-w-lg text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                        {active.description}
                      </p>
                    </div>

                    <motion.div
                      animate={{
                        rotate: [0, 6, -6, 0],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px]"
                      style={{
                        background: `${active.accent}0c`,
                        color: active.accent,
                      }}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </motion.div>
                  </div>

                  {/* ---------------------------------------------------- */}
                  {/* Metrics                                               */}
                  {/* ---------------------------------------------------- */}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.metrics.map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.08 + i * 0.06,
                        }}
                        className="rounded-xl px-3 py-2"
                        style={{
                          background: `${active.accent}08`,
                        }}
                      >
                        <p
                          className="font-mono text-[10px] font-medium"
                          style={{ color: active.accent }}
                        >
                          {metric.value}
                        </p>

                        <p className="mt-0.5 text-[7px] uppercase tracking-[0.14em] text-gray-700">
                          {metric.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* ---------------------------------------------------- */}
                  {/* Separator                                             */}
                  {/* ---------------------------------------------------- */}

                  <div className="my-6 flex items-center gap-3 sm:my-8">
                    <div
                      className="h-px flex-1"
                      style={{
                        background: `linear-gradient(to right, ${active.accent}18, transparent)`,
                      }}
                    />

                    <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-gray-700">
                      capabilities
                    </span>

                    <div
                      className="h-px flex-1"
                      style={{
                        background: `linear-gradient(to left, ${active.accent}18, transparent)`,
                      }}
                    />
                  </div>

                  {/* ---------------------------------------------------- */}
                  {/* Skills grid                                           */}
                  {/* ---------------------------------------------------- */}

                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
                    {active.skills.map((skill, i) => (
                      <SkillChip
                        key={skill.name}
                        skill={skill}
                        accent={active.accent}
                        index={i}
                      />
                    ))}
                  </div>

                  {/* ---------------------------------------------------- */}
                  {/* Bottom bar                                            */}
                  {/* ---------------------------------------------------- */}

                  <div className="mt-6 flex items-center justify-between sm:mt-8">
                    <div className="flex items-center gap-2">
                      <motion.span
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: active.accent }}
                      />

                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-gray-600">
                        {active.skills.length} tools mapped
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {domains.map((domain) => (
                        <button
                          key={domain.id}
                          type="button"
                          aria-label={`Switch to ${domain.title}`}
                          onClick={() =>
                            setActiveGroup(domain.id)
                          }
                          className="h-1.5 rounded-full transition-all duration-300"
                          style={{
                            width:
                              domain.id === active.id
                                ? 20
                                : 6,
                            background:
                              domain.id === active.id
                                ? domain.accent
                                : "rgba(255,255,255,.06)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </MagicCard>
        </motion.div>

        {/* ================================================================ */}
        {/* BOTTOM MICRO COPY                                                */}
        {/* ================================================================ */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={
            inView ? { opacity: 1 } : {}
          }
          transition={{
            duration: 0.8,
            delay: 0.8,
          }}
          className="mt-8 flex items-center justify-center gap-3 px-5"
        >
          <div className="h-1 w-1 rounded-full bg-violet-500/60" />

          <p className="font-mono text-[7px] uppercase tracking-[0.2em] text-gray-700">
            Use arrow keys or click to explore
          </p>

          <div className="h-1 w-1 rounded-full bg-violet-500/60" />
        </motion.div>

        <Vignette
          bottom
          left
          right
          size="28"
          color="from-primary to-transparent"
          className="pointer-events-none z-10"
        />
      </div>
    </section>
  );
};

export default Skills;
