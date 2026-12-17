import type { ReactNode } from "react";

import { BeamBorder } from "@/components/animations/beam-border";

type BeamFrameProps = {
  children: ReactNode;
};

export function BeamFrame({ children }: BeamFrameProps) {
  return (
    <div className="rounded-xl p-2 relative">
      <BeamBorder duration={12} size={50} initialOffset={20} />
      {children}
    </div>
  );
}
