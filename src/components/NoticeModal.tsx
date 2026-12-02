import React, { useRef, useEffect } from 'react';
import { X, Info, MessageSquare } from 'lucide-react';

interface NoticeModalProps {
  title: string;
  message: string;
  isOpen: boolean;
  onClose: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({
  title,
  message,
  isOpen,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen]);

  const handleCancel = (e: React.SyntheticEvent) => {
    e.preventDefault();
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const scrollToContact = () => {
    onClose();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby="notice-modal-title"
      className="fixed inset-0 m-auto w-[90vw] max-w-lg bg-transparent p-0 z-50 backdrop:bg-dark-950/80 backdrop:backdrop-blur-md outline-none"
    >
      <div className="bg-[#101625] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
        
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h3 id="notice-modal-title" className="text-lg font-bold text-white">
                {title}
              </h3>
              <p className="text-xs text-text-muted font-mono">Candidate Verification Note</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white flex items-center justify-center transition-colors"
            aria-label="Close message"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-gray-300 leading-relaxed">
          {message}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-white/5">
          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect with Bhushan</span>
          </button>
          
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white text-xs font-medium transition-colors"
          >
            Understood
          </button>
        </div>

      </div>
    </dialog>
  );
};
