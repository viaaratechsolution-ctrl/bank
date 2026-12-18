import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Star,
  Wrench,
} from 'lucide-react';
import { WaveformBars } from '../../components/Icons';
import { SearchField } from '../../components/SearchField';
import { useZekyStore } from '../../store';

export const HelpScreen: React.FC = () => {
  const { nav, dict, openSupportWithQuestion } = useZekyStore();
  const [query, setQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dict.account.faqs;
    return dict.account.faqs.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [dict.account.faqs, query]);

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3.5">
        {dict.account.helpTitle}
      </h1>

      <SearchField
        value={query}
        onChange={setQuery}
        placeholder={dict.account.searchQuestion}
        className="mb-4"
      />

      {/* Side-by-side action cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <button
          type="button"
          onClick={() => nav.push('listening')}
          className="rounded-[18px] bg-[#070720] p-4 text-start text-white active:scale-[0.98] transition-transform cursor-pointer"
        >
          <div dir="ltr" className="inline-block">
            <WaveformBars
              bars={[8, 16, 22, 12, 18]}
              color="#FFFFFF"
              height={22}
              gap={2}
              barWidth={2}
            />
          </div>
          <p className="text-[14.5px] font-bold mt-4 leading-snug">{dict.account.askZeky}</p>
          <p className="text-[11px] font-medium text-[#A1A6C7] mt-1 leading-snug">
            {dict.account.askZekySub}
          </p>
        </button>

        <button
          type="button"
          onClick={() => nav.push('support')}
          className="rounded-[18px] bg-[#F3F4F8] p-4 text-start text-[#0C0C1A] active:scale-[0.98] transition-transform cursor-pointer"
        >
          <MessageSquare className="size-[20px] text-[#232CE6] stroke-[2]" />
          <p className="text-[14.5px] font-bold mt-4 leading-snug">{dict.account.talkToUs}</p>
          <p className="text-[11px] font-medium text-[#767B93] mt-1 leading-snug">
            {dict.account.talkToUsSub}
          </p>
        </button>
      </div>

      <p className="text-[12px] font-semibold text-[#8B90A6] mb-1">
        {dict.account.faqHeading}
      </p>
      <div className="divide-y divide-[#ECEEF5] mb-5">
        {filteredFaqs.length === 0 ? (
          <p className="text-[13px] font-medium text-[#8B90A6] py-5 text-center">
            {dict.common.nothingHere}
          </p>
        ) : (
          filteredFaqs.map((faq) => (
            <button
              key={faq.id}
              type="button"
              onClick={() => openSupportWithQuestion(faq.question, faq.answer)}
              className="w-full flex items-center justify-between gap-2 py-3.5 text-start active:bg-[#F9FAFD] cursor-pointer"
            >
              <span className="text-[13.5px] font-semibold text-[#0C0C1A] leading-snug">
                {faq.question}
              </span>
              <ChevronRight className="size-4 text-[#B5B9CC] shrink-0 rtl:rotate-180" />
            </button>
          ))
        )}
      </div>

      <div className="divide-y divide-[#ECEEF5] border-t border-[#ECEEF5]">
        <button
          type="button"
          onClick={() => nav.push('support')}
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Star className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.sendSuggestion}</span>
          </span>
          <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
        </button>

        <button
          type="button"
          onClick={() => nav.push('support')}
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Wrench className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.reportProblem}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#8B90A6]">
            <span>{dict.account.versionLabel}</span>
            <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
          </span>
        </button>
      </div>
    </div>
  );
};
