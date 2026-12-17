import { AnimatePresence, motion } from "motion/react";
import { useAtomValue } from "jotai";

import { cn } from "@/lib/utils";

import { ABOUT_PANELS } from "../constants/about-panels";
import { PANEL_COLORS } from "../constants/panel-colors";
import { activePanelAtom } from "../stores/active-panel";

import { AboutPanel } from "./about-panel";

const SLIDE_DISTANCE = 200;

export function AboutPanels() {
  const activeName = useAtomValue(activePanelAtom);
  const activePanel = ABOUT_PANELS.find(({ name }) => name === activeName) ?? ABOUT_PANELS[0];

  return (
    <div className="flex flex-col items-start justify-start w-full h-full relative z-10 bg-secondary overflow-x-hidden overflow-y-auto">
      <div
        className={cn(
          "pointer-events-none glow absolute -left-16 -top-16 w-72 h-72 opacity-10 z-10",
          PANEL_COLORS[activePanel.color].glow,
        )}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={activePanel.name}
          initial={{ opacity: 0, x: SLIDE_DISTANCE }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: SLIDE_DISTANCE }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-full h-full"
        >
          <AboutPanel panel={activePanel} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
