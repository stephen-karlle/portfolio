import { useState } from "react";

import { CheckIcon, CopyIcon } from "@/components/icons";

const COPIED_MS = 2000;

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_MS);
  };

  return (
    <button onClick={handleCopy} type="button" className="flex flex-row items-center justify-center gap-2 cursor-copy">
      {isCopied ? (
        <CheckIcon className="w-4 h-4 stroke-[2.5] stroke-gray-400" />
      ) : (
        <CopyIcon className="w-4 h-4 stroke-[2.5] stroke-gray-400" />
      )}
      <p className="text-gray-400 text-xs sm:text-sm tracking-wide font-mono truncate max-w-[200px] sm:max-w-none">
        {email}
      </p>
    </button>
  );
}
