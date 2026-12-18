import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Wifi, Signal, BatteryMedium } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

export interface DemoToastData {
  id?: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface DeviceFrameProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  bottomNav?: React.ReactNode;
  overlay?: React.ReactNode;
  toast?: DemoToastData | null;
  currentTime?: string;
  onSwipeNext?: () => void;
  onSwipePrev?: () => void;
  onInteract?: () => void;
  onUserInteract?: (target: EventTarget | null) => void;
  phoneContainerRef?: React.RefObject<HTMLDivElement | null>;
  isFocusMode?: boolean;
  isDarkScreen?: boolean;
  hideHomeIndicator?: boolean;
  hideStatusBar?: boolean;
  forceLtr?: boolean;
  forceScaleOne?: boolean;
}

// Inner screen grid is exact 393 x 852 CSS px (matching iPhone / Zeky screenshots)
// Outer shell includes 2px titanium rim + 8px bezel = +20px total on each axis
const SCREEN_WIDTH = 393;
const SCREEN_HEIGHT = 852;
const BEZEL_TOTAL = 20;
const FRAME_WIDTH = SCREEN_WIDTH + BEZEL_TOTAL;
const FRAME_HEIGHT = SCREEN_HEIGHT + BEZEL_TOTAL;

export const DeviceFrame: React.FC<DeviceFrameProps> = React.memo(
  ({
    children,
    header,
    bottomNav,
    overlay,
    toast,
    currentTime = '9:41',
    onSwipeNext,
    onSwipePrev,
    onInteract,
    onUserInteract,
    phoneContainerRef,
    isFocusMode = false,
    isDarkScreen = false,
    hideHomeIndicator = false,
    hideStatusBar = false,
    forceLtr = false,
    forceScaleOne = false,
  }) => {
    const { dir, isRtl } = useLanguage();
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();
    const minimalMotion = isLiteMode || prefersReducedMotion;

    const touchStartX = useRef<number | null>(null);
    const measureRef = useRef<HTMLDivElement | null>(null);

    const [scale, setScale] = useState<number>(1);
    const [isInView, setIsInView] = useState<boolean>(true);
    const [isInteracting, setIsInteracting] = useState<boolean>(false);
    const idleTimerRef = useRef<number | null>(null);

    useEffect(() => {
      if (minimalMotion) {
        setIsInView(true);
        return;
      }
      const el = measureRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        ([entry]) => setIsInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [minimalMotion]);

    useEffect(() => {
      return () => {
        if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      };
    }, []);

    const markInteractive = useCallback(() => {
      if (!minimalMotion) {
        setIsInteracting(true);
        if (idleTimerRef.current) {
          window.clearTimeout(idleTimerRef.current);
        }
        idleTimerRef.current = window.setTimeout(() => {
          setIsInteracting(false);
        }, 4500);
      }
      onInteract?.();
    }, [minimalMotion, onInteract]);

    useEffect(() => {
      if (forceScaleOne) {
        setScale(1);
        return;
      }
      const el = measureRef.current;
      if (!el) return;

      let rafId = 0;

      const updateScale = () => {
        const availableWidth = el.getBoundingClientRect().width;
        const viewportH = typeof window !== 'undefined' ? window.innerHeight : 900;
        const reservedHeight = isFocusMode ? 88 : viewportH < 720 ? 110 : 155;
        const availableHeight = Math.max(520, viewportH - reservedHeight);

        const widthScale = availableWidth > 0 ? availableWidth / FRAME_WIDTH : 1;
        const heightScale = availableHeight / FRAME_HEIGHT;
        const nextScale = Math.max(0.62, Math.min(1, widthScale, heightScale));
        setScale((prev) => (Math.abs(prev - nextScale) < 0.002 ? prev : nextScale));
      };

      const scheduleScaleUpdate = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(updateScale);
      };

      updateScale();
      window.addEventListener('resize', scheduleScaleUpdate, { passive: true });

      if (typeof ResizeObserver === 'undefined') {
        return () => {
          if (rafId) window.cancelAnimationFrame(rafId);
          window.removeEventListener('resize', scheduleScaleUpdate);
        };
      }

      const observer = new ResizeObserver(scheduleScaleUpdate);
      observer.observe(el);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener('resize', scheduleScaleUpdate);
      };
    }, [isFocusMode, forceScaleOne]);

    const handleTouchStart = useCallback(
      (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        markInteractive();
      },
      [markInteractive]
    );

    const handleTouchEnd = useCallback(
      (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;

        if (Math.abs(deltaX) > 56) {
          const isForwardSwipe = isRtl ? deltaX > 0 : deltaX < 0;
          if (isForwardSwipe) {
            onSwipeNext?.();
          } else {
            onSwipePrev?.();
          }
        }
      },
      [isRtl, onSwipeNext, onSwipePrev]
    );

    const scaledWidth = Math.round(FRAME_WIDTH * scale);
    const scaledHeight = Math.round(FRAME_HEIGHT * scale);
    const pauseFloat = !isInView || isInteracting || forceScaleOne;

    const screenBgClass = isDarkScreen ? 'bg-[#070720] text-white' : 'bg-white text-[#070720]';
    const statusTextClass = isDarkScreen ? 'text-white' : 'text-[#070720]';
    const indicatorClass = isDarkScreen ? 'bg-white/95' : 'bg-[#070720]';

    return (
      <div
        ref={measureRef}
        data-ambient-paused={pauseFloat ? 'true' : 'false'}
        style={{ width: forceScaleOne ? `${FRAME_WIDTH}px` : `min(100%, ${FRAME_WIDTH}px)` }}
        className="mx-auto max-w-full min-w-0 flex justify-center touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerDown={markInteractive}
        onFocusCapture={markInteractive}
      >
        <div
          className="relative shrink-0"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
        >
          {/* Glow behind phone */}
          {!forceScaleOne &&
            (minimalMotion ? (
              <div
                className="pointer-events-none absolute -inset-6 rounded-[4rem]"
                style={{
                  background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 70%)',
                  opacity: 'var(--glow-opacity-phone)',
                }}
                aria-hidden="true"
              />
            ) : (
              <div
                className="phone-glow-breathe pointer-events-none absolute -inset-6 sm:-inset-8 rounded-[4rem] blur-3xl"
                style={{
                  background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
                }}
                aria-hidden="true"
              />
            ))}

          <div
            className="absolute left-0 top-0 origin-top-left transition-transform duration-200 motion-reduce:transition-none"
            style={{
              width: `${FRAME_WIDTH}px`,
              height: `${FRAME_HEIGHT}px`,
              transform: scale < 1 ? `scale(${scale})` : undefined,
            }}
          >
            <div
              className={`relative h-full w-full ${
                minimalMotion || forceScaleOne
                  ? ''
                  : `phone-float ${pauseFloat ? 'phone-float-paused' : ''}`
              }`}
            >
              {/* Side physical buttons */}
              <span
                className="hidden sm:block absolute -left-[2px] top-28 h-8 w-[2px] rounded-l"
                style={{ backgroundColor: 'var(--bezel-button)' }}
                aria-hidden="true"
              />
              <span
                className="hidden sm:block absolute -left-[2px] top-40 h-14 w-[2px] rounded-l"
                style={{ backgroundColor: 'var(--bezel-button)' }}
                aria-hidden="true"
              />
              <span
                className="hidden sm:block absolute -left-[2px] top-56 h-14 w-[2px] rounded-l"
                style={{ backgroundColor: 'var(--bezel-button)' }}
                aria-hidden="true"
              />
              <span
                className="hidden sm:block absolute -right-[2px] top-44 h-20 w-[2px] rounded-r"
                style={{ backgroundColor: 'var(--bezel-button)' }}
                aria-hidden="true"
              />

              {/* Outer Bezel + Inner App Canvas (exact 393 x 852 interior) */}
              <div
                className="relative h-full w-full rounded-[3.25rem] p-[2px] shadow-[var(--shadow-device)]"
                style={{ background: 'var(--bezel-outer)' }}
              >
                <div
                  className="h-full w-full rounded-[3.12rem] p-[8px]"
                  style={{ backgroundColor: 'var(--bezel-inner)' }}
                >
                  <div
                    ref={phoneContainerRef}
                    dir={forceLtr ? 'ltr' : dir}
                    onPointerDownCapture={(e) => {
                      if (e.isTrusted) onUserInteract?.(e.target);
                    }}
                    onWheelCapture={(e) => {
                      if (e.isTrusted) onUserInteract?.(e.target);
                    }}
                    onKeyDownCapture={(e) => {
                      if (e.isTrusted) onUserInteract?.(e.target);
                    }}
                    className={`demo-phone relative flex h-full w-full flex-col overflow-hidden rounded-[2.65rem] ${screenBgClass} shadow-inner [transform:translateZ(0)]`}
                  >
                    {/* Status Bar (9:41 + Dynamic Island + Signal/Wifi/Battery) */}
                    {!hideStatusBar && (
                      <div
                        dir="ltr"
                        className={`relative z-30 flex h-[48px] shrink-0 items-center justify-between px-7 pt-1 text-[14px] font-bold tracking-[-0.02em] select-none ${statusTextClass}`}
                      >
                        <span className="tabular-nums">{currentTime}</span>

                        <span
                          className="absolute left-1/2 top-[11px] h-[30px] w-[112px] -translate-x-1/2 rounded-full bg-black"
                          aria-hidden="true"
                        />

                        <span className={`flex items-center gap-1.5 ${statusTextClass}`} aria-hidden="true">
                          <Signal className="size-3.5" />
                          <Wifi className="size-3.5" />
                          <BatteryMedium className="size-[18px]" />
                        </span>
                      </div>
                    )}

                    {header}

                    <div
                      dir={forceLtr ? 'ltr' : dir}
                      className="relative min-h-0 flex-1 flex flex-col overflow-hidden select-text"
                    >
                      {children}
                    </div>

                    {/* Toast positioned cleanly inside phone container */}
                    <AnimatePresence>
                      {toast && (
                        <motion.div
                          key={toast.id ?? toast.message}
                          role="status"
                          aria-live="polite"
                          initial={minimalMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={minimalMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                          transition={{ duration: minimalMotion ? 0.15 : 0.18 }}
                          className={`absolute inset-x-4 bottom-[74px] z-40 rounded-2xl border border-[#2B2FE3]/40 text-white px-3.5 py-2.5 text-[12px] font-semibold flex items-center justify-between gap-2 ${
                            isLiteMode
                              ? 'bg-[#070720] shadow-lg'
                              : 'bg-[#070720]/95 shadow-xl backdrop-blur-md'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span
                              className="size-2.5 rounded-full bg-[#2B2FE3] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{toast.message}</span>
                          </span>
                          {toast.actionLabel && toast.onAction && (
                            <button
                              type="button"
                              data-tour-id="toast.action-btn"
                              onClick={toast.onAction}
                              className="shrink-0 rounded-lg bg-[#2B2FE3] px-2.5 py-1 text-[12px] font-bold text-white transition cursor-pointer"
                            >
                              {toast.actionLabel}
                            </button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {bottomNav}

                    {/* Bottom Home Indicator Pill */}
                    {!hideHomeIndicator && (
                      <div
                        className={`z-30 flex h-[22px] shrink-0 items-center justify-center ${
                          isDarkScreen ? 'bg-[#070720]' : 'bg-white'
                        } select-none`}
                        aria-hidden="true"
                      >
                        <span className={`h-[4.5px] w-[128px] rounded-full ${indicatorClass}`} />
                      </div>
                    )}

                    {overlay}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
