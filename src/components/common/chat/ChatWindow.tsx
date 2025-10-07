// Chat Window Component
// Main chat interface matching the design

import React from "react";
import { MessageSquare } from "lucide-react";
import { cn } from "../../../utils";

interface ChatWindowProps {
  selectedConversation?: {
    id: string;
    name: string;
    status: "online" | "offline" | "away";
  };
  className?: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  selectedConversation,
  className,
}) => {
  if (!selectedConversation) {
    return (
      <div
        className={cn(
          "flex-1 flex items-center justify-center bg-gray-50",
          className
        )}
      >
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-200 rounded-full mb-4">
            <MessageSquare size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Select a conversation
          </h3>
          <p className="text-gray-500">
            Choose a conversation from the sidebar to start messaging
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex-1 flex flex-col bg-white", className)}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-gray-900">
            {selectedConversation.name}
          </h3>
          <div
            className={cn(
              "w-2 h-2 rounded-full",
              selectedConversation.status === "online"
                ? "bg-green-500"
                : selectedConversation.status === "away"
                ? "bg-yellow-500"
                : "bg-gray-400"
            )}
          />
        </div>
      </div>

      {/* Messages Area - Empty for now */}
      <div className="flex-1 p-4 bg-gray-50">
        <p className="text-gray-500 text-center">Messages will appear here</p>
      </div>

      {/* Input Area - Empty for now */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};
