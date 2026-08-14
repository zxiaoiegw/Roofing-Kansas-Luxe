import { motion } from 'framer-motion';

import { Eyebrow, SceneFrame, CharacterLine } from '../SceneFrame';

const services = [
  { no: '01', title: 'Roof replacement', detail: 'Architectural shingles · 25–50 year systems' },
  { no: '02', title: 'Storm response', detail: 'Hail · wind · emergency tarping' },
  { no: '03', title: 'Repairs & maintenance', detail: 'Leak tracing · flashing · annual care' },
];

export function Scene2() {
  return (
    <SceneFrame className="bg-[#f2ede4] text-[#26383d]" initial={{ opacity: 0, clipPath: 'circle(0% at 88% 15%)' }} animate={{ opacity: 1, clipPath: 'circle(150% at 88% 15%)' }} exit={{ opacity: 0, clipPath: 'circle(0% at 88% 15%)' }} duration={1.05}>
      <motion.div className="absolute -right-[12vw] -top-[26vw] h-[67vw] w-[67vw] rounded-full border border-[#b8a995]/55" animate={{ rotate: [0, 8, 0], scale: [1, 1.03, 1] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute right-[8vw] top-[14vh] h-[19vw] w-[19vw] rounded-full bg-[#d8c8b5]/55 blur-[1px]" animate={{ y: ['0vw', '1.5vw', '0vw'] }} transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="absolute left-[7vw] top-[14vh]">
        <Eyebrow light={false}>What we do</Eyebrow>
        <h2 className="mt-[1.8vw] max-w-[34vw] font-display text-[6.4vw] leading-[.83] tracking-[-.035em]">
          <CharacterLine>More than a roof</CharacterLine>
          <br /><span className="text-[#a76049]">over your head.</span>
        </h2>
        <motion.p className="mt-[2vw] max-w-[22vw] text-[1.05vw] leading-[1.5] text-[#596667]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9, duration: .7 }}>
          Your roof is a system, a first impression, and the quiet line between your family and the weather.
        </motion.p>
      </div>
      <div className="absolute bottom-[10vh] left-[42vw] right-[7vw] border-y border-[#d3c8b9]">
        {services.map((service, index) => (
          <motion.div key={service.no} className="grid grid-cols-[4vw_1fr_auto] items-start gap-[1vw] border-b border-[#d3c8b9] py-[1.1vw] last:border-0" initial={{ opacity: 0, x: '2vw' }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .35 + index * .16, duration: .55 }}>
            <span className="font-mono text-[.72vw] text-[#a76049]">{service.no}</span>
            <div><div className="font-display text-[2.25vw] leading-none">{service.title}</div><div className="mt-[.55vw] font-mono text-[.58vw] tracking-[.08em] uppercase text-[#a76049]">{service.detail}</div></div>
            <motion.span className="mt-[.25vw] h-[.65vw] w-[.65vw] rounded-full bg-[#c1785a]" animate={{ scale: [1, 1.5, 1], opacity: [.55, 1, .55] }} transition={{ delay: .8 + index * .2, duration: 1.6, repeat: Infinity }} />
          </motion.div>
        ))}
      </div>
      <motion.div className="absolute bottom-[8vh] right-[7vw] font-mono text-[.62vw] tracking-[.16em] text-[#a76049]" animate={{ rotate: [0, 2, 0] }} transition={{ duration: 4, repeat: Infinity }}>01 / 05</motion.div>
    </SceneFrame>
  );
}
