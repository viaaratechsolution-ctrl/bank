import React, { useMemo } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  label: string;
}

export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({ value, size = 112, label }) => {
  const { modulesCount, pathData } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const data = qr.modules.data;
    const parts: string[] = [];

    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (data[row * count + col]) {
          parts.push(`M${col},${row}h1v1h-1z`);
        }
      }
    }

    return { modulesCount: count, pathData: parts.join('') };
  }, [value]);

  const innerSize = Math.max(48, size - 24);

  return (
    <div
      style={{ width: size, height: size, padding: 12 }}
      className="rounded-[var(--radius-md)] bg-white border border-slate-200/80 shadow-xs shrink-0 flex items-center justify-center"
    >
      <svg
        width={innerSize}
        height={innerSize}
        viewBox={`0 0 ${modulesCount} ${modulesCount}`}
        role="img"
        aria-label={label}
        shapeRendering="crispEdges"
      >
        <rect x={0} y={0} width={modulesCount} height={modulesCount} fill="#ffffff" />
        <path d={pathData} fill="#0f172a" />
      </svg>
    </div>
  );
};
