// Form Field Component
// Reusable form field with label, input, and error handling

import React from "react";
import { Input } from "./Input";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  className?: string;
  autoComplete?: string;
  children?: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  value,
  error,
  onChange,
  onBlur,
  className = "",
  autoComplete,
  children,
}) => {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-medium text-gray-700 uppercase tracking-wide mb-2"
      >
        {label} {required && "*"}
      </label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`${error ? "border-red-500" : ""} ${className}`}
        />
        {children}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
