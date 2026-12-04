import React from 'react';
import { AsteriskStar } from './AsteriskStar';

export const ImpactBand: React.FC = () => {
  return (
    <section
      aria-label="Engineering Statement"
      className="relative w-full overflow-hidden bg-[#121110] text-[#efece7] border-y border-white/[0.06] py-20 sm:py-28 lg:py-32 select-none"
    >
      {/* Large Olive Asterisk (right side, vertically centred, partly cropped) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-85px] md:right-[-100px] top-1/2 -translate-y-1/2 z-0 opacity-70 md:opacity-90"
      >
        <AsteriskStar
          size={300}
          color="var(--green-olive)"
          speed={24}
          className="w-[180px] h-[180px] md:w-[300px] md:h-[300px]"
        />
      </div>

      {/* Left-aligned Statement Headline */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <p className="font-display font-semibold tracking-[-0.035em] leading-[1.06] text-[clamp(1.85rem,4.8vw,3.75rem)] text-[#efece7] max-w-3xl pr-24 sm:pr-36 md:pr-56">
          Data is the input.{' '}
          <em className="italic" style={{ color: 'var(--green-lime)' }}>
            Impact
          </em>{' '}
          is the output.
        </p>
      </div>
    </section>
  );
};
