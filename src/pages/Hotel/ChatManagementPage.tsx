import { useState } from "react";
import { MessageCircle, Users2 } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  type Tab,
  ConversationList,
  ChatWindow,
  type Conversation,
} from "../../components/common";

export const ChatManagementPage = () => {
  const [activeTab, setActiveTab] = useState("guest-communication");
  const [selectedGuestConversation, setSelectedGuestConversation] =
    useState<string>();
  const [selectedStaffConversation, setSelectedStaffConversation] =
    useState<string>();
  const [guestSearchQuery, setGuestSearchQuery] = useState("");
  const [staffSearchQuery, setStaffSearchQuery] = useState("");

  // Mock data for guest conversations
  const guestConversations: Conversation[] = [
    {
      id: "guest-1",
      name: "John Smith",
      lastMessage: "Thank you for the room service",
      timestamp: "2m",
      unreadCount: 2,
      status: "online",
      type: "guest",
    },
    {
      id: "guest-2",
      name: "Maria Garcia",
      lastMessage: "Is the pool open?",
      timestamp: "15m",
      status: "online",
      type: "guest",
    },
    {
      id: "guest-3",
      name: "Robert Johnson",
      lastMessage: "I need extra towels please",
      timestamp: "1h",
      unreadCount: 1,
      status: "away",
      type: "guest",
    },
    {
      id: "guest-4",
      name: "Emily Davis",
      lastMessage: "What time is checkout?",
      timestamp: "3h",
      status: "offline",
      type: "guest",
    },
  ];

  // Mock data for staff conversations
  const staffConversations: Conversation[] = [
    {
      id: "staff-1",
      name: "Sarah Wilson",
      lastMessage: "Room 205 is ready for inspection",
      timestamp: "5m",
      unreadCount: 3,
      status: "online",
      type: "staff",
    },
    {
      id: "staff-2",
      name: "Mike Rodriguez",
      lastMessage: "Kitchen inventory updated",
      timestamp: "20m",
      status: "online",
      type: "staff",
    },
    {
      id: "staff-3",
      name: "Lisa Chen",
      lastMessage: "Guest complaint resolved",
      timestamp: "45m",
      unreadCount: 1,
      status: "away",
      type: "staff",
    },
    {
      id: "staff-4",
      name: "David Brown",
      lastMessage: "Maintenance report completed",
      timestamp: "2h",
      status: "offline",
      type: "staff",
    },
  ];

  // Filter conversations based on search
  const filteredGuestConversations = guestConversations.filter((conv) =>
    conv.name.toLowerCase().includes(guestSearchQuery.toLowerCase())
  );

  const filteredStaffConversations = staffConversations.filter((conv) =>
    conv.name.toLowerCase().includes(staffSearchQuery.toLowerCase())
  );

  // Get selected conversation details
  const selectedGuest = selectedGuestConversation
    ? guestConversations.find((conv) => conv.id === selectedGuestConversation)
    : undefined;

  const selectedStaff = selectedStaffConversation
    ? staffConversations.find((conv) => conv.id === selectedStaffConversation)
    : undefined;

  // Create the chat layout content for each tab
  const guestCommunicationContent = (
    <div className="flex h-[calc(100vh-280px)] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Left Panel - Conversations List */}
      <div className="w-80 flex-shrink-0">
        <ConversationList
          conversations={filteredGuestConversations}
          selectedConversationId={selectedGuestConversation}
          onSelectConversation={setSelectedGuestConversation}
          searchQuery={guestSearchQuery}
          onSearchChange={setGuestSearchQuery}
        />
      </div>

      {/* Right Panel - Chat Window */}
      <ChatWindow
        selectedConversation={
          selectedGuest
            ? {
                id: selectedGuest.id,
                name: selectedGuest.name,
                status: selectedGuest.status,
              }
            : undefined
        }
      />
    </div>
  );

  const staffCommunicationContent = (
    <div className="flex h-[calc(100vh-280px)] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Left Panel - Conversations List */}
      <div className="w-80 flex-shrink-0">
        <ConversationList
          conversations={filteredStaffConversations}
          selectedConversationId={selectedStaffConversation}
          onSelectConversation={setSelectedStaffConversation}
          searchQuery={staffSearchQuery}
          onSearchChange={setStaffSearchQuery}
        />
      </div>

      {/* Right Panel - Chat Window */}
      <ChatWindow
        selectedConversation={
          selectedStaff
            ? {
                id: selectedStaff.id,
                name: selectedStaff.name,
                status: selectedStaff.status,
              }
            : undefined
        }
      />
    </div>
  );

  const tabs: Tab[] = [
    {
      id: "guest-communication",
      label: "GUEST COMMUNICATION",
      icon: MessageCircle,
      content: guestCommunicationContent,
    },
    {
      id: "staff-communication",
      label: "STAFF COMMUNICATION",
      icon: Users2,
      content: staffCommunicationContent,
    },
  ];

  return (
    <PageContainer>
      <PageHeader title="CHAT MANAGEMENT" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
