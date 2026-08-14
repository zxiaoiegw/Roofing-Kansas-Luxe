import { useVideoPlayer } from '@/lib/video';
import { AnimatePresence, motion } from 'framer-motion';

import heroImage from '../../../../roofing-kansas/src/assets/kansas-roof-hero.jpg';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';

const SCENE_DURATIONS = {
  opening: 4200,
  services: 3800,
  standard: 4200,
  process: 3900,
  close: 4700,
};

export default function VideoTemplate() {
  const { currentScene } = useVideoPlayer({ durations: SCENE_DURATIONS });

  return (
    <div className="video-stage">
      {/* Persistent atmosphere: the same storm photograph, copper sun and orbital
          rings keep moving while the foreground cuts through the story. */}
      <motion.img
        src={heroImage}
        alt=""
        className="hero-photo"
        aria-hidden="true"
        animate={{
          scale: currentScene === 0 ? 1.02 : currentScene === 1 ? 1.08 : currentScene === 2 ? 1.12 : currentScene === 3 ? 1.17 : 1.22,
          x: currentScene === 0 ? '0%' : currentScene === 1 ? '-3%' : currentScene === 2 ? '-5%' : currentScene === 3 ? '-7%' : '-9%',
          y: currentScene === 0 ? '0%' : currentScene === 1 ? '-2%' : currentScene === 2 ? '-3%' : currentScene === 3 ? '-5%' : '-7%',
          opacity: currentScene === 0 ? 0.78 : currentScene === 1 ? 0.09 : currentScene === 2 ? 0.06 : currentScene === 3 ? 0.025 : 0.08,
        }}
        transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_72%_22%,rgba(231,181,141,.25),transparent_22%),linear-gradient(135deg,#18272b_0%,#26383d_72%,#3a4e50_100%)]"
        animate={{
          opacity: currentScene === 0 ? 0.12 : currentScene === 1 ? 0.92 : currentScene === 2 ? 0.98 : currentScene === 3 ? 0.94 : 0.97,
          backgroundColor: currentScene === 3 ? '#d8c8b5' : currentScene === 1 ? '#f2ede4' : '#26383d',
        }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute left-[-12vw] top-[-23vw] z-[2] h-[58vw] w-[58vw] rounded-full border border-[#e7b58d]/20"
        animate={{
          x: currentScene === 0 ? '3vw' : currentScene === 1 ? '42vw' : currentScene === 2 ? '46vw' : currentScene === 3 ? '4vw' : '-6vw',
          y: currentScene === 0 ? '3vw' : currentScene === 1 ? '6vw' : currentScene === 2 ? '2vw' : currentScene === 3 ? '39vw' : '43vw',
          scale: currentScene === 2 ? 1.12 : 0.9,
          rotate: currentScene * 12,
          opacity: currentScene === 1 || currentScene === 3 ? 0.3 : 0.65,
        }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute right-[8vw] top-[11vh] z-[2] h-[1px] w-[34vw] origin-right bg-[#c1785a]"
        animate={{ scaleX: currentScene === 0 ? 0.4 : currentScene === 1 ? 1 : currentScene === 2 ? 0.55 : currentScene === 3 ? 1.1 : 0.65, rotate: currentScene === 3 ? -13 : 0 }}
        transition={{ duration: .9, ease: [0.16, 1, .3, 1] }}
      />
      <AnimatePresence mode="sync" initial={false}>
        {currentScene === 0 && <Scene1 key="scene-opening" />}
        {currentScene === 1 && <Scene2 key="scene-services" />}
        {currentScene === 2 && <Scene3 key="scene-standard" />}
        {currentScene === 3 && <Scene4 key="scene-process" />}
        {currentScene === 4 && <Scene5 key="scene-close" />}
      </AnimatePresence>
      <div className="pointer-events-none absolute bottom-[2.2vh] left-[7vw] z-20 flex items-center gap-[.75vw] font-mono text-[.55vw] tracking-[.15em] text-[#d8c8b5]/70">
        <span className="h-[.3vw] w-[.3vw] rounded-full bg-[#c1785a]" /> ROOFING KANSAS / BRAND FILM
      </div>
    </div>
  );
}