import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const HIDE_AFTER_PX = 50;

export function ScrollHint() {
  const [isShown, setIsShown] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsShown(window.scrollY < HIDE_AFTER_PX);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isShown && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-6 z-30 flex flex-col items-center gap-2"
        >
          <div className="w-5 h-8 rounded-full border border-gray-600 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1 rounded-full bg-gray-400"
            />
          </div>
          <span className="text-gray-600 text-[9px] font-mono uppercase tracking-widest">scroll</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
