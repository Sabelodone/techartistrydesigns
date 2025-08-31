"use client";

import { X } from "lucide-react";
import { SuccessMessage } from "./success-message";
import { QuoteForm } from "./quote-form";
import { ScheduleForm } from "./schedule-form";

interface ModalProps {
  modalType: string;
  closeModal: () => void;
  submitted: boolean;
  setSubmitted: (submitted: boolean) => void;
}

export function Modal({ modalType, closeModal, submitted, setSubmitted }: ModalProps) {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 animate-fadeIn"
      onClick={closeModal}
    >
      <div 
        className="bg-slate-800 rounded-lg p-6 max-w-2xl w-full border border-purple-500 shadow-lg relative animate-scaleIn max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={closeModal}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>
        
        {submitted ? (
          <SuccessMessage modalType={modalType} closeModal={closeModal} />
        ) : (
          modalType === "quote" 
            ? <QuoteForm /> 
            : <ScheduleForm setSubmitted={setSubmitted} />
        )}
      </div>
    </div>
  );
}
