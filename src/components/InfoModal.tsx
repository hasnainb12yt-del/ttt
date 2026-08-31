import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  title: string;
  content: string;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  isOpen,
  title,
  content,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div 
        id="info-modal-card"
        className="bg-white w-full max-w-lg rounded-2xl shadow-level-2 border border-[#c1c6d6]/60 p-6 relative z-10 animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#ebeef4]">
          <div className="flex items-center gap-2 text-[#005bbf]">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="text-lg font-bold text-[#181c20]">{title}</h3>
          </div>
          <button
            id="close-info-modal-btn"
            onClick={onClose}
            className="p-1 rounded-full text-[#727785] hover:text-[#181c20] hover:bg-[#f1f4fa] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 text-[#414754] text-sm leading-relaxed">
          {content}
        </div>

        <div className="pt-3 border-t border-[#ebeef4] flex justify-end">
          <button
            id="confirm-info-modal-btn"
            onClick={onClose}
            className="bg-[#005bbf] text-white font-semibold text-sm px-5 py-2 rounded-lg hover:bg-[#004493] transition-colors shadow-level-1"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
