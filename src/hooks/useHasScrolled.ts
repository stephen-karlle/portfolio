import { RefObject, useEffect, useState } from "react";

export const useHasScrolled = (scrollRef: RefObject<HTMLElement | null>, offset: number) => {

  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      setHasScrolled(container.scrollTop > offset);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [scrollRef, offset]);
 
  return hasScrolled;
}

