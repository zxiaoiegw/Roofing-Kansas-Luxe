import { motion } from 'framer-motion';

import { Eyebrow, SceneFrame, CharacterLine } from '../SceneFrame';

const steps = [
  { number: '01', title: 'Tell us what happened', copy: 'Call, text, or use the form.' },
  { number: '02', title: 'Get a clear read', copy: 'We inspect, photograph, and explain.' },
  { number: '03', title: 'Feel good about the work', copy: 'A tidy crew. A roof that holds.' },
];

export function Scene4() {
  return (
    <SceneFrame className="bg-[#d8c8b5] text-[#26383d]" initial={{ opacity: 0, clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }} animate={{ opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }} exit={{ opacity: 0, clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }} duration={.9}>
      <motion.div className="absolute left-[55vw] top-[-18vw] h-[54vw] w-[54vw] rounded-full border border-[#b8a995]" animate={{ rotate: [0, -8, 0] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="absolute left-[7vw] top-[14vh]">
        <Eyebrow light={false}>The clear path</Eyebrow>
        <h2 className="mt-[2vw] max-w-[53vw] font-display text-[7.5vw] leading-[.78] tracking-[-.04em]">
          <CharacterLine>From first call</CharacterLine><br /><span className="text-[#a76049]">to final sweep.</span>
        </h2>
        <motion.p className="mt-[2.3vw] max-w-[23vw] text-[1.05vw] leading-[1.5] text-[#596667]" initial={{ opacity: 0, y: '1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .95, duration: .7 }}>One thoughtful conversation can take a lot of uncertainty off your plate.</motion.p>
      </div>
      <div className="absolute bottom-[13vh] left-[7vw] right-[7vw]">
        <div className="relative mb-[1.1vw] h-[2px] bg-[#b8a995]">
          <motion.div className="absolute left-0 top-0 h-[2px] bg-[#c1785a]" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ delay: .55, duration: 2.3, ease: [0.16,1,.3,1] }} />
        </div>
        <div className="grid grid-cols-3 gap-[2vw]">
          {steps.map((step, index) => (
            <motion.div key={step.number} initial={{ opacity: 0, y: '1.3vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 + index * .2, duration: .55 }}>
              <div className="mb-[1.25vw] flex items-center gap-[.8vw]"><span className="flex h-[1.5vw] w-[1.5vw] min-h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#c1785a] text-[.58vw] text-[#f7f3eb]">{index + 1}</span><span className="font-mono text-[.68vw] text-[#a76049]">{step.number}</span></div>
              <h3 className="max-w-[16vw] font-display text-[2.35vw] leading-[.9]">{step.title}</h3>
              <p className="mt-[.75vw] text-[.9vw] text-[#596667]">{step.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div className="absolute bottom-[7vh] right-[7vw] font-mono text-[.62vw] tracking-[.16em] text-[#a76049]" animate={{ opacity: [.45, 1, .45] }} transition={{ duration: 2.5, repeat: Infinity }}>03 / 05</motion.div>
    </SceneFrame>
  );
}
