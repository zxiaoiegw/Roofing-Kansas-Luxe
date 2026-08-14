import { motion } from 'framer-motion';

import { Eyebrow, SceneFrame, CharacterLine } from '../SceneFrame';

function RoofDiagram() {
  return (
    <svg viewBox="0 0 620 450" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M36 337 304 77l280 260" stroke="#e7b58d" strokeWidth="3" />
      <path d="m97 337 207-197 213 197" stroke="#536d72" strokeWidth="2" />
      <path d="M36 337h548v68H36z" fill="#304449" stroke="#d8c8b5" strokeOpacity=".35" />
      <path d="M184 405v-98h98v98M372 405v-89h78v89" stroke="#d8c8b5" strokeOpacity=".6" strokeWidth="2" />
      <path d="m106 282 198-188 203 188" stroke="#c1785a" strokeDasharray="9 11" strokeWidth="2" />
      <circle cx="304" cy="94" r="8" fill="#c1785a" />
      <path d="M304 54v-20M284 64l-14-14M324 64l14-14" stroke="#e7b58d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Scene3() {
  return (
    <SceneFrame className="bg-[#26383d] text-[#f7f3eb]" initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }} duration={.92}>
      <motion.div className="absolute -right-[7vw] -top-[10vw] h-[47vw] w-[47vw] rounded-full border border-[#d8c8b5]/10" animate={{ rotate: [0, -12, 0], scale: [1, 1.04, 1] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute right-[6vw] top-[18vh] h-[35vw] w-[35vw] rounded-full border border-[#d8c8b5]/10" animate={{ rotate: [0, 18, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="absolute left-[7vw] top-[15vh]">
        <Eyebrow>Why Roofing Kansas</Eyebrow>
        <h2 className="mt-[2vw] max-w-[38vw] font-display text-[7.2vw] leading-[.8] tracking-[-.04em]">
          <CharacterLine>No pressure.</CharacterLine><br />
          <motion.em className="text-[#e7b58d]" initial={{ opacity: 0, x: '-1vw' }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .7, duration: .8 }}>Just good work.</motion.em>
        </h2>
        <motion.p className="mt-[2.5vw] max-w-[25vw] text-[1.05vw] leading-[1.5] text-[#c5cbc7]" initial={{ opacity: 0, y: '1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: .7 }}>
          Storm work can feel urgent. Our job is to bring the temperature down and give you a clear, honest path forward.
        </motion.p>
        <div className="mt-[2.5vw] flex gap-[3vw] border-t border-white/15 pt-[1.3vw]">
          <div><motion.span className="font-display text-[4.2vw] leading-none text-[#e7b58d]" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, type: 'spring', stiffness: 230, damping: 20 }}>16</motion.span><p className="mt-[.45vw] font-mono text-[.62vw] tracking-[.12em] text-[#b6c0bd]">YEARS IN KANSAS</p></div>
          <div><motion.span className="font-display text-[4.2vw] leading-none text-[#e7b58d]" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.35, type: 'spring', stiffness: 230, damping: 20 }}>4.9</motion.span><p className="mt-[.45vw] font-mono text-[.62vw] tracking-[.12em] text-[#b6c0bd]">ILLUSTRATIVE REVIEW AVG.</p></div>
        </div>
      </div>
      <motion.div className="absolute bottom-[7vh] right-[6vw] h-[43vh] w-[39vw] opacity-90" initial={{ opacity: 0, scale: .88, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .65, duration: 1.1, ease: [0.16,1,.3,1] }}><RoofDiagram /></motion.div>
      <motion.div className="absolute bottom-[8vh] right-[7vw] font-mono text-[.62vw] tracking-[.16em] text-[#d8c8b5]" animate={{ opacity: [.45, 1, .45] }} transition={{ duration: 2.5, repeat: Infinity }}>02 / 05</motion.div>
    </SceneFrame>
  );
}
