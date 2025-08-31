"use client";

import { CheckCircle } from "lucide-react";
import { Button } from "./ui/button";

interface SuccessMessageProps {
  modalType: string;
  closeModal: () => void;
}

export function SuccessMessage({ modalType, closeModal }: SuccessMessageProps) {
  return (
    <div className="p-6 text-center">
      <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="h-8 w-8 text-green-500" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">Thank You!</h3>
      <p className="text-slate-300 mb-6">
        {modalType === "quote" 
          ? "We've received your quote request and will contact you within 24 hours." 
          : "We've received your meeting request and will contact you shortly to confirm the details."}
      </p>
      <Button 
        onClick={closeModal}
        className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700"
      >
        Close
      </Button>
    </div>
  );
}