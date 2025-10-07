// Alert Component
// Reusable alert/notification component for error messaging

import React from "react";
import { AlertCircle, CheckCircle, Info, XCircle } from "lucide-react";

type AlertType = "error" | "success" | "info" | "warning";

interface AlertProps {
  type: AlertType;
  message: string;
  className?: string;
}

const alertStyles = {
  error: "bg-red-50 border border-red-200 text-red-700",
  success: "bg-green-50 border border-green-200 text-green-700",
  info: "bg-blue-50 border border-blue-200 text-blue-700",
  warning: "bg-yellow-50 border border-yellow-200 text-yellow-700",
};

const alertIcons = {
  error: XCircle,
  success: CheckCircle,
  info: Info,
  warning: AlertCircle,
};

export const Alert: React.FC<AlertProps> = ({
  type,
  message,
  className = "",
}) => {
  const Icon = alertIcons[type];
  const baseClasses = "rounded-md p-4 flex items-center space-x-2";
  const typeClasses = alertStyles[type];

  return (
    <div className={`${baseClasses} ${typeClasses} ${className}`}>
      <Icon className="h-4 w-4 flex-shrink-0" />
      <span className="text-sm">{message}</span>
    </div>
  );
};
