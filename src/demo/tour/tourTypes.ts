import { DemoScreenId, LocalizedText } from '../demoTypes';

export type TourActionKind =
  | 'tap'
  | 'type'
  | 'select'
  | 'scroll'
  | 'hold'
  | 'wait';

export type TourSpeed = 0.75 | 1 | 1.5 | 2 | 4;

export type TourPlaybackStatus =
  | 'idle'
  | 'playing'
  | 'paused'
  | 'paused-by-user'
  | 'completed';

export type TourInventoryScreen =
  | DemoScreenId
  | 'header'
  | 'bottom-nav'
  | 'toast';

export interface TourInventoryItem {
  id: string;
  screen: TourInventoryScreen;
  label: {
    ar: string;
    en: string;
  };
  notes?: string;
}

export interface TourStepConfig {
  /** 1-based chapter / left card index (01..07) */
  card: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /** 1-based action index within that card */
  action: number;
  /** Canonical step ID, e.g. "1.1" */
  id: string;
  kind: TourActionKind;
  /** data-tour-id of target element inside .demo-phone */
  target: string;
  /** Optional data-tour-scroll container id to scroll before/during step */
  scrollContainer?: string;
  /** Scroll target when kind === 'scroll' */
  scrollTo?: 'top' | 'bottom' | 'middle';
  /** Duration of smooth scroll in ms (at 1x) */
  scrollDurationMs?: number;
  /** Narration appears ~300ms before action executes */
  leadMs?: number;
  /** Pause after action completes (at 1x) for reading/observation */
  delay: number;
  /** Hold duration in ms for press-and-hold actions (at 1x) */
  holdMs?: number;
  /** Value to type or select */
  value?: LocalizedText | string;
  /** Number of characters to briefly mistype & backspace for natural human typing */
  typoChars?: number;
  /** Inventory item IDs from TOUR_INVENTORY exercised by this step */
  covers: string[];
  /** Single-sentence narration per action */
  text: {
    ar: string;
    en: string;
    fr: string;
    es: string;
  };
}

export interface TourUrlOptions {
  chapter: number | null;
  step: { card: number; action: number } | null;
  speed: TourSpeed | null;
  recording: boolean;
  verticalLayout: boolean;
  coverage: boolean;
  autoplay: boolean;
}

export interface CoverageRow {
  item: TourInventoryItem;
  exercised: boolean;
  coveredBy: string[];
}
