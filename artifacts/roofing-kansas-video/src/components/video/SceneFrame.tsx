import { motion } from 'framer-motion';
import type { TargetAndTransition } from 'framer-motion';
import type { ReactNode } from 'react';

export function SceneFrame({
  children,
  className = '',
  initial = { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  animate = { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
  exit = { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
  duration = 0.85,
}: {
  children: ReactNode;
  className?: string;
  initial?: TargetAndTransition;
  animate?: TargetAndTransition;
  exit?: TargetAndTransition;
  duration?: number;
}) {
  return (
    <motion.section
      className={`absolute inset-0 ${className}`}
      initial={initial}
      animate={animate}
      exit={exit}
      transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

export function Eyebrow({ children, light = true }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-[.8vw] font-mono text-[.72vw] tracking-caps ${light ? 'text-[#d8c8b5]' : 'text-[#a76049]'}`}>
      <span className="copper-rule" />
      {children}
    </div>
  );
}

export function CharacterLine({ children, className = '' }: { children: string; className?: string }) {
  return (
    <motion.span className={`inline-flex flex-wrap ${className}`}>
      {children.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: '1.4vw', rotateX: -55 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 26, delay: 0.18 + index * 0.035 }}
          style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
