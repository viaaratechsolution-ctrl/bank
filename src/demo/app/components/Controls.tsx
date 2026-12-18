import React from 'react';
import { Check } from 'lucide-react';
import { useZekyStore } from '../store';

export const Toggle: React.FC<{
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  dataDemoId?: string;
}> = ({ checked, onChange, ariaLabel, dataDemoId }) => {
  const { isRtl } = useZekyStore();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      data-demo-id={dataDemoId}
      onClick={onChange}
      className={`relative inline-flex h-[26px] w-[46px] shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
        checked ? 'bg-[#232CE6]' : 'bg-[#0C0C1A]'
      }`}
    >
      <span
        className={`inline-block size-[20px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
          isRtl
            ? checked
              ? '-translate-x-[23px]'
              : '-translate-x-[3px]'
            : checked
              ? 'translate-x-[23px]'
              : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
};

export const Checkbox: React.FC<{
  checked: boolean;
  onChange: (e: React.MouseEvent) => void;
  ariaLabel: string;
  dataDemoId?: string;
}> = ({ checked, onChange, ariaLabel, dataDemoId }) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    aria-label={ariaLabel}
    data-demo-id={dataDemoId}
    onClick={onChange}
    className={`inline-flex size-[22px] shrink-0 items-center justify-center rounded-[6px] border-[1.75px] transition-colors duration-150 cursor-pointer ${
      checked
        ? 'bg-[#232CE6] border-[#232CE6] text-white'
        : 'bg-white border-[#0C0C1A] text-transparent'
    }`}
  >
    <Check className="size-3.5 stroke-[3]" />
  </button>
);

export const ChipsRow: React.FC<{
  items: string[];
  active: string;
  onSelect: (item: string) => void;
  className?: string;
  dataDemoIdMap?: Record<string, string>;
}> = ({ items, active, onSelect, className = '', dataDemoIdMap }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    {items.map((item) => {
      const isActive = item === active;
      return (
        <button
          key={item}
          type="button"
          data-demo-id={dataDemoIdMap?.[item]}
          onClick={() => onSelect(item)}
          className={`px-3.5 py-[6px] rounded-[8px] text-[13px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
            isActive
              ? 'bg-[#232CE6] text-white'
              : 'bg-[#F3F4F8] text-[#0C0C1A] hover:bg-[#E7E9F2]'
          }`}
        >
          {item}
        </button>
      );
    })}
  </div>
);
