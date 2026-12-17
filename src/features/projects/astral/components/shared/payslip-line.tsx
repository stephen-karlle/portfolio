import { cn } from "@/lib/utils";

type PayslipLineProps = {
  isAdded: boolean;
};

export function PayslipLine({ isAdded }: PayslipLineProps) {
  return (
    <span className="flex justify-between">
      <span className={cn("h-1.5 w-1/2 rounded-sm", isAdded ? "bg-violet-500" : "bg-gray-700")} />
      <span className={cn("h-1.5 w-1/5 rounded-sm", isAdded ? "bg-violet-500" : "bg-gray-700")} />
    </span>
  );
}
