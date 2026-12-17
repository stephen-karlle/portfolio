import type { ComponentType } from "react"
import AstralScene from "./astral-scene"
import type { SceneProps } from "./scene.types"

export const projectScenes: Record<string, ComponentType<SceneProps>> = {
  "astral-payroll": AstralScene,
}
