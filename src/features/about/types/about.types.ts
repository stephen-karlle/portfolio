import type { ComponentType } from "react";

import type { IconProps } from "@/components/icons/icon";

import type { PANEL_COLORS } from "../constants/panel-colors";

export type TimelineDates = {
  start: string;
  end: string;
};

export type Organization = {
  name: string;
  logo: string | null;
  url: string | null;
};

export type TimelineItem = {
  date: TimelineDates;
  title: string;
  organization: Organization;
  location: string;
  responsibilities: string[];
};

export type TechnologyGroup = {
  header: string;
  description: string;
  items: string[];
};

export type PanelColor = keyof typeof PANEL_COLORS;

type PanelSummary = {
  name: string;
  title: string;
  description: string;
  highlights: string[];
  icon: ComponentType<IconProps>;
  color: PanelColor;
};

export type TimelinePanel = PanelSummary & {
  type: "timeline";
  data: TimelineItem[];
};

export type ListPanel = PanelSummary & {
  type: "list";
  data: TechnologyGroup[];
};

export type AboutPanelContent = TimelinePanel | ListPanel;
