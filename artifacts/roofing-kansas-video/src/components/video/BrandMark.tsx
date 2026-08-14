import { motion } from 'framer-motion';

export function BrandMark({ light = true }: { light?: boolean }) {
  const stroke = light ? '#e7b58d' : '#a76049';
  const text = light ? '#f7f3eb' : '#26383d';
  return (
    <div className="flex items-center gap-[1.1vw]" aria-label="Roofing Kansas">
      <motion.div
        className="flex h-[4.3vw] w-[4.3vw] min-h-[34px] min-w-[34px] items-center justify-center border"
        style={{ borderColor: `${stroke}99` }}
        animate={{ rotate: [0, 0, 3, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 32 32" className="h-[2.1vw] w-[2.1vw] min-h-[18px] min-w-[18px]" fill="none">
          <path d="M5 22.5 16 7l11 15.5" stroke={stroke} strokeWidth="1.4" />
          <path d="M9 21.5h14M12 17.2h8M16 7v15.5" stroke={stroke} strokeWidth="1.15" />
        </svg>
      </motion.div>
      <div className="leading-none" style={{ color: text }}>
        <div className="font-body text-[1.25vw] font-bold tracking-[.22em]">ROOFING</div>
        <div className="mt-[.45vw] font-mono text-[.68vw] tracking-[.42em]" style={{ color: light ? '#d8c8b5' : '#a76049' }}>KANSAS</div>
      </div>
    </div>
  );
}
