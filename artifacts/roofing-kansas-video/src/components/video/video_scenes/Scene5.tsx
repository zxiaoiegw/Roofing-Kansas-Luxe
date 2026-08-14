import { motion } from 'framer-motion';

import { BrandMark } from '../BrandMark';
import { Eyebrow, SceneFrame, CharacterLine } from '../SceneFrame';

export function Scene5() {
  return (
    <SceneFrame className="bg-[#18272b] text-[#f7f3eb]" initial={{ opacity: 0, clipPath: 'circle(0% at 10% 90%)' }} animate={{ opacity: 1, clipPath: 'circle(150% at 10% 90%)' }} exit={{ opacity: 0, clipPath: 'circle(0% at 10% 90%)' }} duration={1.1}>
      <motion.div className="absolute bottom-[-19vw] left-[-5vw] h-[53vw] w-[53vw] rounded-full border border-[#d8c8b5]/15" animate={{ rotate: [0, 13, 0], scale: [1, 1.03, 1] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute right-[6vw] top-[11vh] h-[31vw] w-[31vw] rounded-full border border-[#d8c8b5]/12" animate={{ rotate: [0, -18, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="absolute left-[7vw] top-[10vh]"><BrandMark /></div>
      <div className="absolute left-[7vw] top-[29vh]">
        <Eyebrow>Roofing Kansas</Eyebrow>
        <h2 className="scene-copy mt-[2vw] max-w-[52vw] font-display text-[8.3vw] leading-[.79] tracking-[-.045em]">
          <CharacterLine>Leave every home</CharacterLine><br /><span className="text-[#e7b58d]">better than we found it.</span>
        </h2>
        <motion.p className="mt-[2.7vw] max-w-[27vw] text-[1.1vw] leading-[1.5] text-[#c5cbc7]" initial={{ opacity: 0, y: '1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: .75 }}>A promise measured in clean job sites, clear communication, and roofs that hold through the next season.</motion.p>
      </div>
      <div className="absolute bottom-[10vh] left-[7vw] right-[7vw] flex items-end justify-between border-t border-white/15 pt-[1.2vw]">
        <div className="flex items-center gap-[1vw]"><span className="h-[.55vw] w-[.55vw] rounded-full bg-[#c1785a]" /><span className="font-mono text-[.65vw] tracking-[.14em] text-[#d8c8b5]">SERVING HOMEOWNERS ACROSS KANSAS</span></div>
        <div className="font-mono text-[.7vw] tracking-[.12em] text-[#e7b58d]">(785) 555-0184</div>
      </div>
      <motion.div className="absolute bottom-[8vh] right-[7vw] font-mono text-[.62vw] tracking-[.16em] text-[#d8c8b5]" animate={{ opacity: [.45, 1, .45] }} transition={{ duration: 2.5, repeat: Infinity }}>04 / 05</motion.div>
    </SceneFrame>
  );
}
