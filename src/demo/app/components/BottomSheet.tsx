import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useZekyStore } from '../store';

export const BottomSheet: React.FC<{
  onClose: () => void;
  children: React.ReactNode;
}> = ({ onClose, children }) => {
  const { dict } = useZekyStore();
  const [keyboardOffset, setKeyboardOffset] = useState(0);

  useEffect(() => {
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    if (!vv) return;
    const handleResize = () => {
      const diff = window.innerHeight - vv.height - vv.offsetTop;
      setKeyboardOffset(diff > 80 ? Math.min(240, diff) : 0);
    };
    vv.addEventListener('resize', handleResize);
    vv.addEventListener('scroll', handleResize);
    return () => {
      vv.removeEventListener('resize', handleResize);
      vv.removeEventListener('scroll', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <motion.button
        type="button"
        aria-label={dict.common.closeSheet}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#070720]/45 cursor-pointer"
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 360, damping: 36, mass: 0.9 }}
        style={keyboardOffset > 0 ? { paddingBottom: `${keyboardOffset + 16}px` } : undefined}
        className="relative z-10 w-full max-h-[86%] overflow-y-auto no-scrollbar rounded-t-[28px] bg-white px-5 pt-2.5 pb-6 shadow-[0_-10px_40px_rgba(7,7,32,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mx-auto mb-4 h-[4px] w-[36px] rounded-full bg-[#D1D5DB]"
          aria-hidden="true"
        />
        {children}
      </motion.div>
    </div>
  );
};
