import type { ComponentType } from "react";

type SkillIcon = ComponentType<{ className?: string }>;

export type Skill = {
  name: string;
  icon: SkillIcon;
  color?: string;
};

export type SkillFolder = {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  skills: Skill[];
};

export type GlobeLogo = {
  key: string;
  skill: Skill;
  folderIndex: number;
  index: number;
  count: number;
};

export type GlobePlace = {
  latitude: number;
  longitude: number;
};
