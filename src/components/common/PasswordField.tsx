// Password Field Component
// Reusable password input with visibility toggle

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormField } from "./FormField";

interface PasswordFieldProps {
  label?: string;
  name: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}

export const PasswordField: React.FC<PasswordFieldProps> = ({
  label = "Password",
  name,
  value,
  error,
  onChange,
  onBlur,
  placeholder = "••••••••••",
  required = false,
  autoComplete = "current-password",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <FormField
      label={label}
      name={name}
      type={showPassword ? "text" : "password"}
      required={required}
      placeholder={placeholder}
      value={value}
      error={error}
      onChange={onChange}
      onBlur={onBlur}
      autoComplete={autoComplete}
      className="pr-10"
    >
      <button
        type="button"
        className="absolute inset-y-0 right-0 pr-3 flex items-center"
        onClick={togglePasswordVisibility}
      >
        {showPassword ? (
          <EyeOff className="h-4 w-4 text-gray-400" />
        ) : (
          <Eye className="h-4 w-4 text-gray-400" />
        )}
      </button>
    </FormField>
  );
};
