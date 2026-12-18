import React from 'react';

export interface BanksCursorState {
  visible: boolean;
  x: number;
  y: number;
  moveDurationMs: number;
  isPressed: boolean;
  isHolding: boolean;
  rippleKey: number;
}

interface BanksCursorOverlayProps {
  state: BanksCursorState;
}

/**
 * Automated virtual cursor overlay rendered strictly inside the 393x852
 * DeviceFrame interior for the Banks demo. Always pointer-events-none so real
 * user taps pass straight through to the app and immediately interrupt playback.
 */
export const BanksCursorOverlay: React.FC<BanksCursorOverlayProps> = React.memo(
  ({ state }) => {
    const { visible, x, y, moveDurationMs, isPressed, isHolding, rippleKey } = state;

    return (
      <div
        aria-hidden="true"
        data-tour-cursor="true"
        className="pointer-events-none absolute inset-0 z-50 overflow-hidden select-none"
      >
        <div
          style={{
            transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
            transitionProperty: 'transform, opacity',
            transitionDuration: `${Math.max(0, Math.round(moveDurationMs))}ms, 180ms`,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1), ease-out',
            opacity: visible ? 1 : 0,
            willChange: 'transform, opacity',
          }}
          className="absolute left-0 top-0"
        >
          {/* Centered tap ripple (uses existing .tour-cursor-ripple keyframe) */}
          {rippleKey > 0 && (
            <span
              key={rippleKey}
              className="tour-cursor-ripple absolute -left-[22px] -top-[22px] size-[44px] rounded-full border-2 border-[#232CE6] bg-[#232CE6]/20"
            />
          )}

          {/* Long-press / hold ring (uses existing .tour-cursor-hold keyframe) */}
          {isHolding && (
            <span className="tour-cursor-hold absolute -left-[24px] -top-[24px] size-[48px] rounded-full border-[2.5px] border-[#6F7AFF] bg-[#232CE6]/18" />
          )}

          {/* Soft contact halo */}
          <span
            className="absolute -left-[12px] -top-[12px] size-[24px] rounded-full bg-[#232CE6]/20 ring-1 ring-white/80 transition-transform duration-150"
            style={{
              transform: isPressed || isHolding ? 'scale(0.8)' : 'scale(1)',
            }}
          />

          {/* Pointer SVG (high contrast on both light and dark screens) */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="relative -left-[3px] -top-[2px] drop-shadow-[0_4px_10px_rgba(7,7,32,0.38)] transition-transform duration-120"
            style={{
              transform: isPressed || isHolding ? 'scale(0.86)' : 'scale(1)',
              transformOrigin: '4px 3px',
            }}
          >
            <path
              d="M4.5 3.5L22.5 11.4L14.2 14.1L11.5 22.5L4.5 3.5Z"
              fill="#232CE6"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    );
  }
);

BanksCursorOverlay.displayName = 'BanksCursorOverlay';
