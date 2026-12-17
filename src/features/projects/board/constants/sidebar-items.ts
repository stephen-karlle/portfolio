import { ClockIcon, DriveIcon, HomeIcon, LaptopIcon, StarIcon, TrashIcon } from "@/components/icons";

export const SIDEBAR_ITEMS = [
  { name: "Home", icon: HomeIcon },
  { name: "My Drive", icon: DriveIcon, branches: ["Graphics", "Designs", "Projects"] },
  { name: "Computers", icon: LaptopIcon },
  { name: "Recent", icon: ClockIcon },
  { name: "Starred", icon: StarIcon },
  { name: "Trash", icon: TrashIcon },
];
