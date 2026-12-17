import type { ComponentType } from "react";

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
