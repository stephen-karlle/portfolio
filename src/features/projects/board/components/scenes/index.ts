import type { ComponentType } from "react";

import type { SceneProps } from "../../types/scene.types";

import { AstralScene } from "./astral-scene";

export const PROJECT_SCENES: Record<string, ComponentType<SceneProps>> = {
  "astral-payroll": AstralScene,
};
