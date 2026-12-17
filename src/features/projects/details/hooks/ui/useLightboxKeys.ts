import { useEffect } from "react";

type LightboxKeysOptions = {
  onNext: () => void;
  onPrevious: () => void;
  onClose: () => void;
};

export function useLightboxKeys({ onNext, onPrevious, onClose }: LightboxKeysOptions) {
  useEffect(() => {
    const handleKeyDown = ({ key }: KeyboardEvent) => {
      if (key === "ArrowLeft") onPrevious();
      if (key === "ArrowRight") onNext();
      if (key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onNext, onPrevious, onClose]);
}
