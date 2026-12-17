import { ChevronIcon, FolderIcon, PlusIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button";
import type { Project } from "@/features/projects/shared";
import { cn } from "@/lib/utils";

import { SIDEBAR_ITEMS } from "../../constants/sidebar-items";
import { ProjectStorage } from "../charts/project-storage";

type BoardSidebarProps = {
  projects: Project[];
  activeIndex: number;
};

export function BoardSidebar({ projects, activeIndex }: BoardSidebarProps) {
  return (
    <div aria-hidden className="relative hidden w-64 flex-shrink-0 flex-col border-r border-gray-900 lg:flex">
      <div className="flex flex-1 flex-col gap-4 p-4">
        <span className={cn(buttonStyles("secondary"), "h-10 w-full justify-start")}>
          <PlusIcon className="h-5 w-5 stroke-gray-200 stroke-2" />
          New Folder
        </span>
        <p className="text-xs text-gray-400">Folders</p>
        <div className="flex flex-col text-sm text-gray-500">
          {SIDEBAR_ITEMS.map(({ name, icon: Icon, branches }) => (
            <div key={name} className="p-2">
              <p className="flex items-center gap-2">
                <Icon className="h-5 w-5 stroke-gray-500 stroke-2" />
                {name}
              </p>
              {branches?.map((branch) => {
                const isActive = branch === "Projects";
                return (
                  <p
                    key={branch}
                    className={cn("relative ml-6 mt-4 flex items-center gap-2", isActive && "text-gray-200")}
                  >
                    {isActive && (
                      <ChevronIcon className="absolute -left-4 h-3 w-3 -rotate-90 stroke-gray-200 stroke-2" />
                    )}
                    <FolderIcon className={cn("h-4 w-4 stroke-2", isActive ? "stroke-gray-200" : "stroke-gray-500")} />
                    {branch}
                  </p>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <ProjectStorage projects={projects} activeIndex={activeIndex} />
    </div>
  );
}
