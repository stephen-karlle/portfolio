import { atom } from "jotai";

import { ABOUT_PANELS } from "../constants/about-panels";

export const activePanelAtom = atom(ABOUT_PANELS[0].name);
