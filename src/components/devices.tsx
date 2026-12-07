'use client';

import { motion, type MotionStyle } from 'motion/react';

/**
 * Laptop dengan layar yang bisa "dibuka" (rotateX dari engsel bawah).
 * Isi layar memakai satuan cqw supaya ikut mengecil di HP.
 */
export function Laptop({
  children,
  className = '',
  lidStyle,
  shadow = true,
}: {
  children: React.ReactNode;
  className?: string;
  lidStyle?: MotionStyle;
  shadow?: boolean;
}) {
  return (
    <div className={`[container-type:inline-size] ${className.includes('absolute') ? '' : 'relative'} ${className}`} style={{ perspective: '2200px' }}>
      <motion.div
        style={{ transformOrigin: '50% 100%', transformStyle: 'preserve-3d', ...lidStyle }}
        className="relative mx-auto w-[84cqw] rounded-t-[2.6cqw] rounded-b-[0.6cqw] bg-[#0b0d0a] p-[1.5cqw] pb-[2.4cqw] ring-1 ring-white/10"
      >
        <span className="absolute left-1/2 top-[0.55cqw] h-[0.5cqw] w-[0.5cqw] -translate-x-1/2 rounded-full bg-[#2b3029]" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.7cqw] bg-white [container-type:inline-size]">
          {children}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.10)_0%,rgba(255,255,255,0)_38%)]" />
        </div>
      </motion.div>
      {/* alas */}
      <div className="relative mx-auto h-[2.1cqw] w-[100cqw] rounded-b-[2.4cqw] rounded-t-[0.4cqw] bg-[linear-gradient(180deg,#e6e9e2_0%,#b9beb4_45%,#8b9187_100%)]">
        <span className="absolute left-1/2 top-0 h-[0.75cqw] w-[14cqw] -translate-x-1/2 rounded-b-[1cqw] bg-[#9ca196]" />
      </div>
      {shadow && (
        <div className="pointer-events-none absolute -bottom-[3.4cqw] left-1/2 h-[4cqw] w-[92cqw] -translate-x-1/2 rounded-[50%] bg-black/35 blur-[2.2cqw]" />
      )}
    </div>
  );
}

export function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`[container-type:inline-size] ${className.includes('absolute') ? '' : 'relative'} ${className}`}>
      <div className="relative rounded-[15cqw] bg-[#0b0d0a] p-[3.4cqw] shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)] ring-1 ring-white/10">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[12cqw] bg-white [container-type:inline-size]">
          {children}
          <span className="absolute left-1/2 top-[2.6cqw] z-10 h-[7cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.12)_0%,rgba(255,255,255,0)_40%)]" />
        </div>
      </div>
    </div>
  );
}
