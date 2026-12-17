import { cn } from "@/lib/utils";

import type { SkillFolder } from "../../types/skill.types";

type LayerDetailsProps = {
  folder: SkillFolder;
  litIndex: number;
  onHover: (index: number | null) => void;
};

export function LayerDetails({ folder, litIndex, onHover }: LayerDetailsProps) {
  return (
    <ul
      key={folder.id}
      id="skill-layer"
      role="tabpanel"
      aria-labelledby={`skill-tab-${folder.id}`}
      onMouseLeave={() => onHover(null)}
      className="flex min-h-52 w-full max-w-md animate-rise flex-wrap content-start justify-center gap-x-5 text-xl font-medium leading-10 tracking-tight motion-reduce:animate-none lg:min-h-0 lg:justify-start lg:text-2xl lg:leading-[3rem]"
    >
      {folder.skills.map(({ name }, index) => (
        <li
          key={name}
          onMouseEnter={() => onHover(index)}
          className={cn("transition-colors duration-500", index === litIndex ? "text-white" : "text-gray-500")}
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
