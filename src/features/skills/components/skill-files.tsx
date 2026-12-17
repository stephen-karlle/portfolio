import { useStep } from "@/hooks/useStep";

import type { SkillFolder } from "../types/skill.types";

import { SkillFile } from "./cards/skill-file";

const LIT_MS = 1400;
const ROW_LENGTH = 5;

type SkillFilesProps = {
  folder: SkillFolder;
  hasEntered: boolean;
  isActive: boolean;
};

export function SkillFiles({ folder, hasEntered, isActive }: SkillFilesProps) {
  const step = useStep(folder.skills.length, LIT_MS, isActive && hasEntered);
  const partner = (step + ROW_LENGTH + 2) % folder.skills.length;

  return (
    <ul
      id="skill-files"
      role="tabpanel"
      aria-labelledby={`skill-tab-${folder.id}`}
      className="grid grid-cols-3 gap-3 sm:grid-cols-5"
    >
      {folder.skills.map((skill, index) => (
        <SkillFile
          key={skill.name}
          skill={skill}
          accent={folder.accent}
          order={index}
          hasEntered={hasEntered}
          isLit={hasEntered && (index === step || index === partner)}
        />
      ))}
    </ul>
  );
}
