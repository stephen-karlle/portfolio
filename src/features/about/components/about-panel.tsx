import { HighlightText } from "@/components/animations/highlight-text";
import { cn } from "@/lib/utils";

import { PANEL_COLORS } from "../constants/panel-colors";
import type { AboutPanelContent } from "../types/about.types";

import { TechnologyList } from "./shared/technology-list";
import { TextSkeleton } from "./shared/text-skeleton";
import { TimelineEntry } from "./shared/timeline-entry";

type AboutPanelProps = {
  panel: AboutPanelContent;
};

export function AboutPanel({ panel }: AboutPanelProps) {
  const { title, description, highlights, icon: Icon, color } = panel;
  const { background, stroke } = PANEL_COLORS[color];

  return (
    <div className="flex flex-col items-start justify-start w-full h-full flex-grow py-8 px-8 md:py-12 md:px-24">
      <figure className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", background)}>
        <Icon className={cn("w-6 h-6 stroke-2", stroke)} />
      </figure>
      <div className="flex flex-col items-start justify-start gap-4 w-full pb-6 pt-12 mb-6 border-b-1 border-gray-900 flex-shrink-0">
        <h1 className="text-2xl text-gray-200 font-medium tracking-tight w-full ">{title}</h1>
        <HighlightText
          color={color}
          text={description}
          highlights={highlights}
          className="text-gray-400 text-base leading-6 mb-4"
        />
      </div>
      <div className="flex flex-col gap-6">
        {panel.type === "list"
          ? panel.data.map((group) => <TechnologyList key={group.header} group={group} />)
          : panel.data.map((item) => <TimelineEntry key={`${item.organization.name}-${item.title}`} item={item} />)}
        <TextSkeleton lines={8} paragraphs={1} />
      </div>
    </div>
  );
}
