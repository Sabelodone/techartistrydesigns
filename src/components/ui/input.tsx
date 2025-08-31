import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Input: React.FC<InputProps> = ({ className = "", ...rest }) => {
  return <input className={`px-3 py-2 rounded-lg border focus:ring-2 focus:ring-offset-0 ${className}`} {...rest} />;
};
