import { motion } from 'framer-motion';

import { BrandMark } from '../BrandMark';
import { Eyebrow, SceneFrame, CharacterLine } from '../SceneFrame';

export function Scene1() {
  return (
    <SceneFrame className="text-[#f7f3eb]" initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }} duration={1.1}>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,39,43,.94)_0%,rgba(24,39,43,.64)_42%,rgba(24,39,43,.06)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#18272b] to-transparent" />
      <div className="absolute left-[7vw] top-[10vh] z-10"><BrandMark /></div>
      <motion.div className="absolute right-[9vw] top-[17vh] z-10 font-mono text-[.72vw] tracking-[.15em] text-[#d8c8b5]" initial={{ opacity: 0, x: '2vw' }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .8, duration: .65 }}>
        <span className="mr-[.7vw] inline-block h-[.45vw] w-[.45vw] rounded-full bg-[#c1785a] align-middle" /> EST. 2008 · KANSAS
      </motion.div>
      <div className="scene-copy absolute bottom-[14vh] left-[7vw] z-10 max-w-[58vw]">
        <Eyebrow>Roofing built for Kansas</Eyebrow>
        <h1 className="mt-[2.2vw] font-display text-[10.2vw] leading-[.76] tracking-[-.045em]">
          <CharacterLine>A roof you can</CharacterLine>
          <br />
          <motion.em className="text-[#e7b58d]" initial={{ opacity: 0, y: '1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .95, duration: .9, ease: [0.16, 1, .3, 1] }}>count on.</motion.em>
        </h1>
        <motion.p className="mt-[2.2vw] max-w-[31vw] text-[1.18vw] leading-[1.45] text-[#dfded6]" initial={{ opacity: 0, y: '1.1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .7 }}>
          Calm, capable roofing for the homes Kansas families count on.
        </motion.p>
      </div>
      <motion.div className="absolute bottom-[5.4vh] right-[7vw] z-10 flex items-center gap-[.8vw] font-mono text-[.62vw] tracking-[.15em] text-[#d8c8b5]" animate={{ opacity: [0.5, 1, .5] }} transition={{ duration: 2.8, repeat: Infinity }}>
        <span className="h-px w-[3.2vw] bg-[#d8c8b5]/60" /> WEATHER AHEAD
      </motion.div>
    </SceneFrame>
  );
}
