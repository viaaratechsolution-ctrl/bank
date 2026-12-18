import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Lock,
  Shield,
  Trash2,
} from 'lucide-react';
import { Toggle } from '../../components/Controls';
import { useZekyStore } from '../../store';

export const PrivacyScreen: React.FC = () => {
  const { data, nav, dict, togglePrivacy } = useZekyStore();
  const p = data.privacy;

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

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-4">
        {dict.account.privacyTitle}
      </h1>

      <div className="rounded-[16px] bg-[#ECEEFF] px-4 py-3.5 mb-5 flex items-start gap-3">
        <Lock className="size-[17px] text-[#232CE6] shrink-0 mt-0.5 stroke-[2]" />
        <div>
          <p className="text-[13.5px] font-bold text-[#232CE6] leading-snug">
            {dict.account.privacyBannerTitle}
          </p>
          <p className="text-[12px] font-medium text-[#5A62D6] mt-1 leading-relaxed">
            {dict.account.privacyBannerBody}
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#ECEEF5] border-b border-[#ECEEF5] mb-3">
        <div className="flex items-center justify-between py-3.5 gap-3">
          <div>
            <p className="text-[14px] font-semibold text-[#0C0C1A]">
              {dict.account.keepRecordings}
            </p>
            <p className="text-[11.5px] font-medium text-[#8B90A6]">
              {dict.account.keepRecordings30}
            </p>
          </div>
          <Toggle
            checked={p.keepRecordings}
            onChange={() => togglePrivacy('keepRecordings')}
            ariaLabel={dict.account.keepRecordings}
          />
        </div>

        <div className="flex items-center justify-between py-3.5 gap-3">
          <div>
            <p className="text-[14px] font-semibold text-[#0C0C1A]">
              {dict.account.helpImprove}
            </p>
            <p className="text-[11.5px] font-medium text-[#8B90A6]">
              {dict.account.helpImproveAnon}
            </p>
          </div>
          <Toggle
            checked={p.helpImprove}
            onChange={() => togglePrivacy('helpImprove')}
            ariaLabel={dict.account.helpImprove}
          />
        </div>
      </div>

      <div className="divide-y divide-[#ECEEF5]">
        <button
          type="button"
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-default"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Download className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.downloadMyData}</span>
          </span>
          <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-default"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <Shield className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.privacyPolicy}</span>
          </span>
          <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-between py-3.5 active:bg-[#F9FAFD] cursor-default"
        >
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#0C0C1A]">
            <FileText className="size-[17px] text-[#232CE6] stroke-[2]" />
            <span>{dict.account.termsOfUse}</span>
          </span>
          <ChevronRight className="size-4 text-[#B5B9CC] rtl:rotate-180" />
        </button>
      </div>

      <button
        type="button"
        className="mt-4 inline-flex items-center gap-2.5 py-2 text-[14px] font-semibold text-[#C83E37] active:opacity-75 cursor-default"
      >
        <Trash2 className="size-[17px] stroke-[2]" />
        <span>{dict.account.deleteAllRecordings}</span>
      </button>
    </div>
  );
};
