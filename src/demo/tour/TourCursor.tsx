import React from 'react';

interface TourCursorProps {
  visible: boolean;
  x: number;
  y: number;
  isPressed: boolean;
  isHolding: boolean;
  rippleTick: number;
}

/**
 * Simulated finger/pointer cursor rendered inside `.demo-phone` in unscaled design coordinates.
 * Uses only GPU-composited `transform` and `opacity` (zero blur filters or particles).
 */
export const TourCursor: React.FC<TourCursorProps> = React.memo(
  ({ visible, x, y, isPressed, isHolding, rippleTick }) => {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[60] overflow-hidden"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 220ms ease-out',
        }}
      >
        {/* Hotspot-anchored pointer container */}
        <div
          className="absolute left-0 top-0 will-change-transform"
          style={{
            transform: `translate3d(${x}px, ${y}px, 0)`,
            transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Tap Ripple (re-triggered cleanly per tap via rippleTick key) */}
          {rippleTick > 0 && (
            <span
              key={rippleTick}
              className="tour-cursor-ripple absolute -left-4 -top-4 size-8 rounded-full border-2 border-[#0d9488]"
            />
          )}

          {/* Continuous Hold Ring while recording voice note */}
          {isHolding && (
            <span className="tour-cursor-hold absolute -left-5 -top-5 size-10 rounded-full border-2 border-rose-500 bg-rose-500/15" />
          )}

          {/* Pointer Finger / Cursor Badge */}
          <div
            className="will-change-transform"
            style={{
              transform: isPressed ? 'scale(0.86)' : 'scale(1)',
              transition: 'transform 120ms ease-out',
            }}
          >
            {/* Touch Contact Halo */}
            <span
              className="absolute -left-2.5 -top-2.5 size-5 rounded-full bg-[#0d9488]/25 border border-[#0d9488]/50"
              style={{
                opacity: isPressed ? 0.95 : 0.45,
                transform: isPressed ? 'scale(1.15)' : 'scale(0.85)',
                transition: 'transform 140ms ease-out, opacity 140ms ease-out',
              }}
            />

            {/* Crisp Pointer Arrow (tip aligns exactly at (0,0)) */}
            <svg
              width="24"
              height="28"
              viewBox="0 0 24 28"
              fill="none"
              className="relative drop-shadow-[0_3px_6px_rgba(15,23,42,0.35)]"
            >
              <path
                d="M2.5 2.5L20.5 13.8L12.6 15.7L9.2 23.5L2.5 2.5Z"
                fill="#0f172a"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }
);

export default TourCursor;
