import React from 'react';
import { Search, X } from 'lucide-react';
import { useZekyStore } from '../store';

export const SearchField: React.FC<{
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  onClear?: () => void;
  className?: string;
  inputDemoId?: string;
}> = ({
  value,
  onChange,
  placeholder,
  autoFocus = false,
  onClear,
  className = '',
  inputDemoId,
}) => {
  const { dict } = useZekyStore();
  return (
    <div
      className={`flex items-center gap-2.5 rounded-[12px] bg-[#F3F4F8] px-3.5 py-2.5 ${className}`}
    >
      <Search className="size-[16px] shrink-0 text-[#8B90A6] stroke-[2]" />
      <input
        type="text"
        data-demo-id={inputDemoId}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? dict.common.searchByName}
        className="w-full bg-transparent text-[14px] font-medium text-[#0C0C1A] placeholder:text-[#8B90A6] text-start focus:outline-none"
      />
      {value && (
        <button
          type="button"
          aria-label={dict.common.clearSearch}
          onClick={() => {
            onChange('');
            onClear?.();
          }}
          className="p-0.5 text-[#8B90A6] hover:text-[#0C0C1A] cursor-pointer"
        >
          <X className="size-[14px] stroke-[2.2]" />
        </button>
      )}
    </div>
  );
};
