import React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ className = "", ...rest }) => {
  return <textarea className={`px-3 py-2 rounded-lg border focus:ring-2 ${className}`} {...rest} />;
};
