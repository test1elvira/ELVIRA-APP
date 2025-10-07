// SettingItem Component
// Reusable component for settings with toggle, icon, label and description

import React from "react";
import { LucideIcon } from "lucide-react";
import { Toggle } from "./Toggle";
import { cn } from "../../utils";

interface SettingItemProps {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
}

export const SettingItem: React.FC<SettingItemProps> = ({
  id,
  icon: Icon,
  title,
  description,
  checked,
  onChange,
  disabled = false,
  className,
  actionButton,
}) => {
  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200",
        className
      )}
    >
      {/* Icon */}
      <div className="flex-shrink-0 mt-1">
        <Icon size={20} className="text-gray-600" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h4 className="text-sm font-medium text-gray-900">{title}</h4>
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {actionButton && (
              <button
                onClick={actionButton.onClick}
                className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                {actionButton.label}
              </button>
            )}
            <Toggle
              id={id}
              checked={checked}
              onChange={onChange}
              disabled={disabled}
              size="md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
