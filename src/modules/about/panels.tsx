import { AnimatePresence, motion } from 'framer-motion';
import { informationsData } from '@data/informations';
import { activeTabAtom } from '@stores/atom';
import { useAtomValue } from 'jotai';
import Panel from './panel';

export const colors = {
  Experience: "[--glow:var(--color-violet-500)]",
  Education: "[--glow:var(--color-indigo-500)]",
  Technologies: "[--glow:var(--color-red-500)]",
  Interests: "[--glow:var(--color-amber-500)]",
}

const Panels = () => {
  
  const activeTab = useAtomValue(activeTabAtom);
  const prevTab = useAtomValue(activeTabAtom);

  return (
    <div className="flex flex-col items-start justify-start w-full h-full relative z-10 bg-secondary overflow-x-hidden overflow-y-auto">
      <div className={`pointer-events-none glow absolute -left-16 -top-16 w-72 h-72 opacity-10 z-10 ${colors[activeTab as keyof typeof colors]}`} />
      <AnimatePresence mode="wait">
        {informationsData.map((info, index) => {

          const isActive = info.name === activeTab;
          if (!isActive) return null;

          const activeIndex = informationsData.findIndex(item => item.name === activeTab);
          const prevIndex = informationsData.findIndex(item => item.name === prevTab); // You'll need to track this one line below.
          const direction = activeIndex > prevIndex ? -1 : 1;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 200 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 200 * direction }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-full"
            >
              <Panel {...info} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  )
}

export default Panels