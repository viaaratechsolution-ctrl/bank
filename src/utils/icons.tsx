import React from 'react';
import {
  Building2,
  ClipboardCheck,
  Coffee,
  FileCheck2,
  FilePlus2,
  GraduationCap,
  Hotel,
  Landmark,
  LayoutGrid,
  ListChecks,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Utensils,
  Wrench,
} from 'lucide-react';
import { IndustryIconKey, TabIconKey } from '../demo/demoTypes';

export const INDUSTRY_ICONS: Record<IndustryIconKey, React.FC<{ className?: string }>> = {
  building2: Building2,
  coffee: Coffee,
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  utensils: Utensils,
  graduationCap: GraduationCap,
  hotel: Hotel,
  wrench: Wrench,
  shieldCheck: ShieldCheck,
  landmark: Landmark,
};

export const TAB_ICONS: Record<TabIconKey, React.FC<{ className?: string }>> = {
  layoutGrid: LayoutGrid,
  listChecks: ListChecks,
  fileCheck2: FileCheck2,
  filePlus2: FilePlus2,
  clipboardCheck: ClipboardCheck,
  messagesSquare: MessagesSquare,
  trendingUp: TrendingUp,
};
