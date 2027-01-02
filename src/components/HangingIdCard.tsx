import React, { useEffect, useRef, useState } from 'react';

interface HangingIdCardProps {
  heroRef: React.RefObject<HTMLElement>;
}

const MAX_ANGLE_RAD = (40 * Math.PI) / 180;
const REST_TILT_DEG = -1.4;
const MOTIF_OFFSETS = [76, 236, 396];
const SLOT_Y = 15; // px from top edge of card to slot center

const quadBezier = (
  p0x: number,
  p0y: number,
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  t: number
) => {
  const mt = 1 - t;
  const x = mt * mt * p0x + 2 * mt * t * cx + t * t * p1x;
  const y = mt * mt * p0y + 2 * mt * t * cy + t * t * p1y;
  const dx = 2 * mt * (cx - p0x) + 2 * t * (p1x - cx);
  const dy = 2 * mt * (cy - p0y) + 2 * t * (p1y - cy);
  return { x, y, dx, dy };
};

export const HangingIdCard: React.FC<HangingIdCardProps> = ({ heroRef }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ensureLoopRef = useRef<() => void>(() => {});
  const strapRimRef = useRef<SVGPathElement>(null);
  const strapBodyRef = useRef<SVGPathElement>(null);
  const strapSheenRef = useRef<SVGPathElement>(null);
  const hardwareRef = useRef<SVGGElement>(null);
  const motifRefs = useRef<(SVGGElement | null)[]>([]);

  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const physRef = useRef({
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
    angle: REST_TILT_DEG,
    omega: 0,
    targetPx: 0,
    targetPy: 0,
    targetAngle: REST_TILT_DEG,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    startPx: 0,
    startPy: 0,
    grabOffsetY: 0,
    anchorY: -260,
    isMobile: false,
    isVisible: true,
    rafId: 0 as number,
    running: false,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const phys = physRef.current;

    const applyVisuals = () => {
      const card = cardRef.current;
      const strapRim = strapRimRef.current;
      const strapBody = strapBodyRef.current;
      const strapSheen = strapSheenRef.current;
      const hardware = hardwareRef.current;

      const { px, py, vx, angle, anchorY, isMobile } = phys;

      if (card) {
        card.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${angle.toFixed(3)}deg)`;
      }

      const strapDx = px;
      const strapDy = Math.max(40, py - anchorY);
      const strapAngleDeg = (Math.atan2(strapDx, strapDy) * 180) / Math.PI;
      const strapDegClockwise = -strapAngleDeg;
      const clipDeg = angle * 0.55 + strapDegClockwise * 0.45;
      const clipRad = (clipDeg * Math.PI) / 180;

      if (hardware) {
        hardware.setAttribute(
          'transform',
          `translate(${px.toFixed(2)}, ${py.toFixed(2)}) rotate(${clipDeg.toFixed(2)})`
        );
      }

      // Top of split-ring collar relative to slot center (0, 0)
      const endX = px + Math.sin(clipRad) * 28;
      const endY = py - Math.cos(clipRad) * 28;

      const cx = endX * 0.42 - vx * 0.014;
      const cy = anchorY + (endY - anchorY) * 0.52;
      const pathD = `M 0 ${anchorY.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;

      if (strapRim) strapRim.setAttribute('d', pathD);
      if (strapBody) strapBody.setAttribute('d', pathD);
      if (strapSheen) strapSheen.setAttribute('d', pathD);

      if (strapBody && strapRim && strapSheen) {
        const strokeFade = isMobile ? 'url(#lanyard-fade-mobile)' : undefined;
        strapBody.setAttribute('stroke', strokeFade || '#15171b');
        strapRim.setAttribute('stroke', isMobile ? 'url(#lanyard-rim-mobile)' : 'rgba(205,212,220,0.24)');
        strapSheen.setAttribute('stroke', isMobile ? 'url(#lanyard-sheen-mobile)' : 'url(#lanyard-sheen)');
      }

      const len = Math.hypot(endX, endY - anchorY);
      MOTIF_OFFSETS.forEach((distFromEnd, idx) => {
        const el = motifRefs.current[idx];
        if (!el) return;
        const t = 1 - distFromEnd / Math.max(len, 1);
        if (t <= (isMobile ? 0.25 : 0.04) || t >= 0.94) {
          el.setAttribute('opacity', '0');
          return;
        }
        const pt = quadBezier(0, anchorY, cx, cy, endX, endY, t);
        const tangentDeg = (Math.atan2(pt.dy, pt.dx) * 180) / Math.PI - 90;
        el.setAttribute('opacity', '0.52');
        el.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${tangentDeg.toFixed(2)})`
        );
      });
    };

    const measureAnchor = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const stageRect = stage.getBoundingClientRect();
      const desktop = window.innerWidth >= 1100;
      phys.isMobile = !desktop;

      if (desktop && heroRef.current) {
        const heroRect = heroRef.current.getBoundingClientRect();
        const slotTopInHero = stageRect.top + SLOT_Y - heroRect.top;
        phys.anchorY = -Math.max(200, slotTopInHero + 42);
      } else {
        phys.anchorY = -108;
      }
      applyVisuals();
    };

    const stopLoop = () => {
      if (phys.rafId) {
        cancelAnimationFrame(phys.rafId);
        phys.rafId = 0;
      }
      phys.running = false;
    };

    let lastTs = 0;

    const tick = (ts: number) => {
      if (!phys.running) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.032, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;

      if (phys.dragging) {
        const follow = prefersReducedMotion ? 1 : 1 - Math.exp(-26 * dt);
        const nextPx = phys.px + (phys.targetPx - phys.px) * follow;
        const nextPy = phys.py + (phys.targetPy - phys.py) * follow;
        phys.vx = (nextPx - phys.px) / dt;
        phys.vy = (nextPy - phys.py) / dt;
        phys.px = nextPx;
        phys.py = nextPy;

        const nextAngle = phys.angle + (phys.targetAngle - phys.angle) * follow;
        phys.omega = (nextAngle - phys.angle) / dt;
        phys.angle = nextAngle;
      } else {
        // Spring-damper pendulum settle
        const stiffness = 42;
        const damping = 3.1;
        const ax = -stiffness * phys.px - damping * phys.vx;
        const ay = -stiffness * 1.45 * phys.py - damping * 1.2 * phys.vy;

        phys.vx += ax * dt;
        phys.vy += ay * dt;
        phys.px += phys.vx * dt;
        phys.py += phys.vy * dt;

        // Coupled rotational torque: restoring gravity + horizontal acceleration lag
        const angStiffness = 34;
        const angDamping = 2.8;
        const coupledTorque = ax * 0.05;
        const alpha =
          -angStiffness * (phys.angle - REST_TILT_DEG) -
          angDamping * phys.omega +
          coupledTorque;

        phys.omega += alpha * dt;
        phys.angle += phys.omega * dt;

        const settled =
          Math.abs(phys.px) < 0.05 &&
          Math.abs(phys.py) < 0.05 &&
          Math.abs(phys.vx) < 0.25 &&
          Math.abs(phys.vy) < 0.25 &&
          Math.abs(phys.angle - REST_TILT_DEG) < 0.02 &&
          Math.abs(phys.omega) < 0.08;

        if (settled) {
          phys.px = 0;
          phys.py = 0;
          phys.vx = 0;
          phys.vy = 0;
          phys.angle = REST_TILT_DEG;
          phys.omega = 0;
          applyVisuals();
          stopLoop();
          return;
        }
      }

      applyVisuals();
      phys.rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!phys.isVisible) return;
      if (!phys.running) {
        phys.running = true;
        lastTs = 0;
        phys.rafId = requestAnimationFrame(tick);
      }
    };

    ensureLoopRef.current = ensureLoop;

    measureAnchor();
    window.addEventListener('resize', measureAnchor);

    // Pause physics when hero is off-screen
    let io: IntersectionObserver | null = null;
    if (heroRef.current && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          phys.isVisible = entry.isIntersecting;
          if (!entry.isIntersecting) {
            stopLoop();
          } else if (
            Math.abs(phys.px) > 0.1 ||
            Math.abs(phys.vx) > 0.3 ||
            Math.abs(phys.angle - REST_TILT_DEG) > 0.05
          ) {
            ensureLoop();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(heroRef.current);
    }

    // Gentle pendulum swing-in right as hero reveals (skipped under prefers-reduced-motion)
    let swingTimer: number | undefined;
    if (!prefersReducedMotion) {
      const startSwing = () => {
        if (phys.dragging || !phys.isVisible) return;
        phys.px = 38;
        phys.py = 3;
        phys.vx = -24;
        phys.angle = -12.5;
        phys.omega = 14;
        ensureLoop();
      };

      const waitForReveal = (attempts: number) => {
        const loaderVisible = Boolean(document.querySelector('[class*="z-[9998]"]'));
        if (!loaderVisible || attempts >= 26) {
          swingTimer = window.setTimeout(startSwing, 120);
          return;
        }
        swingTimer = window.setTimeout(() => waitForReveal(attempts + 1), 100);
      };

      swingTimer = window.setTimeout(() => waitForReveal(0), 120);
    } else {
      phys.px = 0;
      phys.py = 0;
      phys.angle = REST_TILT_DEG;
      applyVisuals();
    }

    return () => {
      if (swingTimer) window.clearTimeout(swingTimer);
      stopLoop();
      window.removeEventListener('resize', measureAnchor);
      if (io) io.disconnect();
    };
  }, [heroRef, prefersReducedMotion]);

  const wakeLoop = () => {
    ensureLoopRef.current();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Do not trap touch scroll on mobile
    if (e.pointerType === 'touch') return;
    if (e.button !== 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    const phys = physRef.current;
    phys.dragging = true;
    phys.dragStartX = e.clientX;
    phys.dragStartY = e.clientY;
    phys.startPx = phys.px;
    phys.startPy = phys.py;
    phys.targetPx = phys.px;
    phys.targetPy = phys.py;
    phys.targetAngle = phys.angle;
    phys.grabOffsetY = relY;

    setIsDragging(true);
    wakeLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const phys = physRef.current;
    if (!phys.dragging) return;

    const rawX = phys.startPx + (e.clientX - phys.dragStartX);
    const rawY = phys.startPy + (e.clientY - phys.dragStartY);
    const L = Math.abs(phys.anchorY);

    // Constrain attachment on pendulum arc with smooth angle saturation & small elastic vertical give
    const dyFromAnchor = Math.max(60, rawY - phys.anchorY);
    const rawTheta = Math.atan2(rawX, dyFromAnchor);
    const clampedTheta = MAX_ANGLE_RAD * Math.tanh(rawTheta / MAX_ANGLE_RAD);

    const rawDist = Math.hypot(rawX, dyFromAnchor);
    const stretch = Math.max(-10, Math.min(16, (rawDist - L) * 0.22));
    const effectiveL = L + stretch;

    const nextTargetPx = Math.sin(clampedTheta) * effectiveL;
    const nextTargetPy = phys.anchorY + Math.cos(clampedTheta) * effectiveL;

    const thetaDegClockwise = (-clampedTheta * 180) / Math.PI;
    const leverage = 0.6 + phys.grabOffsetY * 0.65;
    const targetTilt = Math.max(-42, Math.min(42, thetaDegClockwise * leverage * 1.15));

    phys.targetPx = nextTargetPx;
    phys.targetPy = nextTargetPy;
    phys.targetAngle = targetTilt;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const phys = physRef.current;
    if (!phys.dragging) return;

    const moved = Math.hypot(e.clientX - phys.dragStartX, e.clientY - phys.dragStartY);
    phys.dragging = false;
    setIsDragging(false);

    if (moved < 6) {
      // Natural gentle physics nudge on click alone
      const rect = e.currentTarget.getBoundingClientRect();
      const clickedRight = e.clientX >= rect.left + rect.width / 2;
      phys.vx += clickedRight ? -75 : 75;
      phys.omega += clickedRight ? 55 : -55;
    } else {
      // Clamp release momentum so oscillation stays graceful
      phys.vx = Math.max(-520, Math.min(520, phys.vx * 0.75));
      phys.vy = Math.max(-280, Math.min(280, phys.vy * 0.6));
      phys.omega = Math.max(-240, Math.min(240, phys.omega * 0.55 - phys.vx * 0.22));
    }

    wakeLoop();
  };

  return (
    <div
      ref={stageRef}
      className="relative flex flex-col items-center justify-center pt-[84px] min-[1100px]:pt-0 select-none"
    >
      {/* Card Anchor Container */}
      <div className="relative w-[min(82vw,320px)] sm:w-[300px] min-[1100px]:w-[320px] min-[1280px]:w-[340px] aspect-[340/470]">
        {/* Lanyard Strap & Metal Clip SVG Layer (origin (0,0) = card slot at 50% width, 15px from top) */}
        <svg
          data-testid="lanyard-svg"
          aria-hidden="true"
          width="500"
          height="800"
          viewBox="-250 -600 500 800"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-20"
          style={{
            top: `${SLOT_Y - 600}px`,
            width: '500px',
            height: '800px',
            overflow: 'visible',
          }}
        >
          <defs>
            <linearGradient id="lanyard-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.03)" />
              <stop offset="35%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="65%" stopColor="rgba(255,255,255,0.02)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
            </linearGradient>

            <linearGradient id="lanyard-fade-mobile" x1="0" y1="-112" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#15171b" stopOpacity="0" />
              <stop offset="38%" stopColor="#15171b" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#15171b" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="lanyard-rim-mobile" x1="0" y1="-112" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#cdd4dc" stopOpacity="0" />
              <stop offset="40%" stopColor="#cdd4dc" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#cdd4dc" stopOpacity="0.24" />
            </linearGradient>

            <linearGradient id="lanyard-sheen-mobile" x1="0" y1="-112" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.09" />
            </linearGradient>

            <linearGradient id="metal-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#525861" />
              <stop offset="50%" stopColor="#262a30" />
              <stop offset="100%" stopColor="#121417" />
            </linearGradient>

            <filter id="clip-shadow" x="-50%" y="-40%" width="200%" height="200%">
              <feDropShadow dx="1" dy="3" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.7" />
            </filter>
          </defs>

          {/* Strap layers: subtle lighter outer edges + flat dark weave + soft surface sheen */}
          <path
            ref={strapRimRef}
            d="M 0 -260 Q 0 -144 0 -28"
            fill="none"
            stroke="rgba(205,212,220,0.24)"
            strokeWidth="29.5"
            strokeLinecap="butt"
          />
          <path
            ref={strapBodyRef}
            d="M 0 -260 Q 0 -144 0 -28"
            fill="none"
            stroke="#15171b"
            strokeWidth="27.5"
            strokeLinecap="butt"
          />
          <path
            ref={strapSheenRef}
            d="M 0 -260 Q 0 -144 0 -28"
            fill="none"
            stroke="url(#lanyard-sheen)"
            strokeWidth="26"
            strokeLinecap="butt"
            opacity="0.7"
          />

          {/* Sparse decorative off-white spark/asterisk motifs along strap */}
          {MOTIF_OFFSETS.map((_, idx) => (
            <g
              key={idx}
              ref={(el) => {
                motifRefs.current[idx] = el;
              }}
              opacity="0"
            >
              <g stroke="#e6e8eb" strokeWidth="1.35" strokeLinecap="round">
                <line x1="0" y1="-5.5" x2="0" y2="5.5" />
                <line x1="-5.5" y1="0" x2="5.5" y2="0" />
                <line x1="-3.8" y1="-3.8" x2="3.8" y2="3.8" />
                <line x1="-3.8" y1="3.8" x2="3.8" y2="-3.8" />
              </g>
            </g>
          ))}

          {/* Bottom hardware: strap fold clamp + dark metallic split-ring + black swivel clip entering slot */}
          <g ref={hardwareRef} filter="url(#clip-shadow)" transform="translate(0,0)">
            {/* Woven fold collar */}
            <rect
              x="-15"
              y="-34"
              width="30"
              height="9"
              rx="2.5"
              fill="#191c21"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.9"
            />
            <line x1="-10" y1="-29.5" x2="10" y2="-29.5" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />

            {/* Dark metallic split-ring */}
            <ellipse
              cx="0"
              cy="-21"
              rx="9"
              ry="5.5"
              fill="none"
              stroke="url(#metal-ring)"
              strokeWidth="2.8"
            />
            <ellipse
              cx="0"
              cy="-21"
              rx="9"
              ry="5.5"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.7"
              strokeDasharray="10 18"
            />

            {/* Swivel barrel & matte-black clasp hook reaching card top slot */}
            <rect
              x="-4.5"
              y="-17"
              width="9"
              height="6.5"
              rx="2"
              fill="#1d2026"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.8"
            />
            <path
              d="M -3.5 -10.5 L 3.5 -10.5 L 5.5 -2 C 5.5 1.5 -5.5 1.5 -5.5 -2 Z"
              fill="#15171c"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.9"
            />
            {/* Lower hook tip seated into horizontal slot */}
            <rect
              x="-11"
              y="-2.2"
              width="22"
              height="4.4"
              rx="2.2"
              fill="#1c1f25"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.8"
            />
          </g>
        </svg>

        {/* Draggable Developer Credential Card */}
        <div
          ref={cardRef}
          data-testid="hanging-id-card"
          aria-label="Draggable developer ID card for Shaikh Adnan"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative z-10 w-full h-full rounded-[20px] overflow-hidden flex flex-col p-6 sm:p-[30px] select-none"
          style={{
            backgroundColor: '#111315',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.15), 14px 26px 52px rgba(0, 0, 0, 0.56), 0 10px 24px rgba(0, 0, 0, 0.36)',
            transformOrigin: `50% ${SLOT_Y}px`,
            transform: `translate3d(0px, 0px, 0) rotate(${REST_TILT_DEG}deg)`,
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'pan-y',
            willChange: 'transform',
          }}
        >
          {/* Dotted Micro-Matrix & Scanline Surface Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255, 255, 255, 0.065) 1px, transparent 1px), repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.018) 0px, rgba(255, 255, 255, 0.018) 1px, transparent 1px, transparent 3px)',
              backgroundSize: '14px 14px, 100% 3px',
            }}
          />

          {/* Faint Diagonal Gloss / Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(128deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.025) 30%, rgba(255, 255, 255, 0) 56%, rgba(255, 255, 255, 0.02) 100%)',
            }}
          />

          {/* Recessed Top-Center Lanyard Slot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[11px] w-12 h-[8px] rounded-full bg-[#060708] border border-white/[0.16] shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]"
          />

          {/* Top Row: Credential Label + Glowing Green Status Dot */}
          <div className="relative z-10 flex items-center justify-between pt-2">
            <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#2EE66B]">
              ◆ DEV ID#SA-ML-01
            </span>
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-[#22C55E]"
              style={{
                boxShadow: '0 0 8px rgba(34, 197, 94, 0.9), 0 0 18px rgba(46, 230, 107, 0.45)',
              }}
            />
          </div>

          {/* Generous Open Upper-Middle Space */}
          <div className="flex-1 min-h-[115px] sm:min-h-[135px]" />

          {/* Lower-Middle Identity Block (just below vertical midpoint) */}
          <div className="relative z-10 text-left mb-7 sm:mb-8">
            <div
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] select-none"
              style={{ fontSize: 'clamp(2.05rem, 3.05vw, 2.7rem)' }}
            >
              <div className="text-[#F2F2F2]">SHAIKH</div>
              <div className="text-[#7A7F85]">ADNAN</div>
            </div>
            <p className="mt-3 font-mono text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#2EE66B]">
              &gt; AI/ML ENGINEER
            </p>
          </div>

          {/* Bottom Footer Row: Location/Edition Left + 56px SA Monogram Badge Right */}
          <div className="relative z-10 flex items-end justify-between gap-3 mt-auto">
            <div className="text-left min-w-0">
              <div className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#F2F2F2]">
                HYDERABAD, IN
              </div>
              <div className="mt-1 font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.12em] text-[#7A7F85] whitespace-nowrap">
                PORTFOLIO · EDITION 2027
              </div>
            </div>

            <div
              aria-hidden="true"
              className="w-14 h-14 rounded-full border border-[#22C55E]/50 bg-[#22C55E]/[0.06] flex items-center justify-center flex-shrink-0"
              style={{
                boxShadow: 'inset 0 0 12px rgba(34, 197, 94, 0.12)',
              }}
            >
              <span className="font-display font-bold text-base tracking-tight text-[#2EE66B]">
                SA
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
