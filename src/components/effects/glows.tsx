import { cn } from "@/lib/utils";

type GlowsProps = {
  glows: string[];
};

export function Glows({ glows }: GlowsProps) {
  return (
    <>
      {glows.map((className, index) => (
        <div key={index} className={cn("pointer-events-none", className)} />
      ))}
    </>
  );
}
