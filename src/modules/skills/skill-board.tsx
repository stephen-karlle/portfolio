"use client"

import { useCallback, useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { skillFolders } from "@data/skills"
import { useAutoAdvance } from "@hooks/useAutoAdvance"
import { useIsDesktop, usePrefersReducedMotion } from "@hooks/useMediaQuery"
import { useTabKeys } from "@hooks/useTabKeys"
import BoardHeader from "./board-header"
import BoardLight from "./board-light"
import BoardRail from "./board-rail"
import BoardSidebar from "./board-sidebar"
import SkillFile from "./skill-file"
import SkillFolder from "./skill-folder"

const ADVANCE_MS = 5000

const SkillBoard = () => {
  const boardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(boardRef, { amount: 0.3 })
  const isDesktop = useIsDesktop()
  const prefersReducedMotion = usePrefersReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [hasChosen, setHasChosen] = useState(false)
  const folder = skillFolders[selectedIndex]

  const advance = useCallback(
    () => setSelectedIndex((current) => (current + 1) % skillFolders.length),
    []
  )

  useAutoAdvance({
    isRunning: isInView && isDesktop && !isHovered && !hasChosen && !prefersReducedMotion,
    intervalMs: ADVANCE_MS,
    onAdvance: advance,
  })

  const selectFolder = (index: number) => {
    setHasChosen(true)
    setSelectedIndex(index)
  }

  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(skillFolders.length, selectedIndex, selectFolder)

  return (
    <div className="pointer-events-none relative mt-10 flex w-full max-w-4xl items-center justify-center px-4 sm:px-6 lg:mt-0 lg:h-[36rem] lg:max-w-none lg:px-0 xl:h-[44rem] 2xl:h-[49rem]">
      <BoardLight key={folder.id} accent={folder.accent} />
      <div
        ref={boardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="skill-board pointer-events-auto relative flex w-full shrink-0 overflow-hidden rounded-xl bg-gradient-to-r from-secondary to-primary ring-1 ring-gray-900 lg:h-[50rem] lg:w-[80rem] lg:scale-68 lg:p-2 xl:scale-86 2xl:scale-95"
      >
        <div
          key={`glow-${folder.id}`}
          className="glow pointer-events-none absolute -right-24 -top-40 h-[44rem] w-[52rem] animate-[fade-in_0.8s_ease-out] opacity-15"
          style={{ "--glow": folder.accent } as React.CSSProperties}
        />
        <BoardRail />
        <BoardSidebar selectedIndex={selectedIndex} />

        <motion.div
          className="relative flex min-w-0 flex-1 flex-col"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 60, y: -60 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <BoardHeader fileCount={folder.skills.length} />

          <p className="px-4 text-xs text-gray-400 lg:px-6">Folders</p>
          <div
            ref={listRef}
            role="tablist"
            aria-label="Skill folders"
            onKeyDown={handleKeyDown}
            className="grid grid-cols-2 gap-3 px-4 pb-5 pt-3 sm:grid-cols-3 lg:gap-4 lg:px-6"
          >
            {skillFolders.map((item, index) => (
              <SkillFolder
                key={item.id}
                folder={item}
                isSelected={index === selectedIndex}
                onSelect={() => selectFolder(index)}
              />
            ))}
          </div>

          <p className="px-4 text-xs text-gray-400 lg:px-6">{folder.title} files</p>
          <ul
            key={folder.id}
            id="skill-files"
            role="tabpanel"
            aria-labelledby={`skill-folder-${folder.id}`}
            className="grid grid-cols-3 gap-3 px-4 pb-5 pt-3 sm:grid-cols-4 lg:grid-cols-5 lg:gap-4 lg:px-6"
          >
            {folder.skills.map((skill, index) => (
              <SkillFile key={skill.name} skill={skill} accent={folder.accent} order={index} />
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

export default SkillBoard
