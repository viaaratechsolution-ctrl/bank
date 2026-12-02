import React from 'react';
import { QrCodeSvg } from './QrCodeSvg';
import { useLanguage } from '../i18n/LanguageContext';

interface QrCodeCardProps {
  androidUrl: string;
  iosUrl: string;
}

const QrCodeCard: React.FC<QrCodeCardProps> = ({ androidUrl, iosUrl }) => {
  const { lang, t } = useLanguage();
  const qr = t.getApp.qr;

  return (
    <div className="viaara-card mx-auto inline-flex max-w-[640px] items-center gap-6 p-5 text-start">
      <div className="flex items-start gap-4 shrink-0">
        <div className="flex flex-col items-center gap-1.5">
          <QrCodeSvg value={androidUrl} size={112} label={qr.androidAria} />
          <span className="text-[12px] font-semibold text-muted-foreground">
            {qr.androidCaption}
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <QrCodeSvg value={iosUrl} size={112} label={qr.iosAria} />
          <span className="text-[12px] font-semibold text-muted-foreground">
            <bdi dir="ltr">{qr.iosCaption}</bdi>
          </span>
        </div>
      </div>

      <div className="max-w-[240px] space-y-1.5">
        <p className="text-[14px] font-bold text-foreground leading-snug">{qr.heading}</p>
        <p className="text-[13px] text-muted-foreground leading-relaxed">
          {lang === 'ar' ? (
            <>
              وجّه كاميرا هاتفك لفتح <bdi dir="ltr">Google Play</bdi> أو{' '}
              <bdi dir="ltr">App Store</bdi>.
            </>
          ) : (
            qr.desc
          )}
        </p>
      </div>
    </div>
  );
};

export default QrCodeCard;
