import { Marquee } from "@/components/ui/marquee";

import { TECHNOLOGIES } from "../../constants/technologies";

export function TechnologyStrip() {
  return (
    <div className="w-full max-w-4xl z-10 relative py-8 flex flex-col gap-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <Marquee className="[--duration:30s]">
        {TECHNOLOGIES.map((tech) => (
          <span key={tech} className="text-gray-600 text-sm font-mono whitespace-nowrap px-4">
            {tech}
          </span>
        ))}
      </Marquee>
      <Marquee reverse className="[--duration:35s]">
        {TECHNOLOGIES.map((tech) => (
          <span key={tech} className="text-gray-700 text-xs font-mono whitespace-nowrap px-4">
            {tech}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
