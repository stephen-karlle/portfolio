"use client"

import Hero from "@modules/hero";
import Skills from "@modules/skills";
import Projects from "@modules/projects";
import About from "@modules/about";
import Contact from "@modules/contact";

import Testimonials from "@modules/testimonials";
import { Marquee } from "@components/ui/marquee";

const techs = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "Tailwind CSS", "Docker", "AWS", "Redis", "MongoDB",
  "Express.js", "NestJS", "Framer Motion", "React Native",
  "Vercel", "Git", "Azure", "GraphQL", "Prisma", "Stripe",
];

const Divider = () => (
  <div className="w-full flex justify-center">
    <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-gray-800/50 to-transparent my-2" />
  </div>
);

export default function Home() {
  return (
    <>
      <Hero />

      {/* Tech Marquee Strip */}
      <div className="w-full max-w-4xl z-10 relative py-8 flex flex-col gap-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee className="[--duration:30s]">
          {techs.map((tech) => (
            <span
              key={tech}
              className="text-gray-600 text-sm font-mono whitespace-nowrap px-4"
            >
              {tech}
            </span>
          ))}
        </Marquee>
        <Marquee reverse className="[--duration:35s]">
          {techs.map((tech) => (
            <span
              key={tech}
              className="text-gray-700 text-xs font-mono whitespace-nowrap px-4"
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </div>

      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <About />
      <Divider />
      <Testimonials />
      <Divider />
      <Contact />
    </>
  );
}
