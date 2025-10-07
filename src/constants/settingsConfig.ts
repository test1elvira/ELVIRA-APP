// Settings Configuration
// Central configuration for all settings items displayed in the Control Panel

import {
  Info,
  Images,
  BellOff,
  Wifi,
  Utensils,
  ShoppingBag,
  UtensilsCrossed,
  MapPin,
  MessageCircle,
  MessageSquare,
  AlertTriangle,
  Phone,
  Bus,
  LucideIcon,
} from "lucide-react";
import { MenuSettings } from "../contexts/MenuSettingsContext";

export interface SettingItemConfig {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  settingsKey: keyof MenuSettings;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
}

export interface SettingsSectionConfig {
  title: string;
  items: SettingItemConfig[];
}

/**
 * Central configuration for all settings sections and items
 * This makes it easy to add, remove, or modify settings without touching component code
 */
export const SETTINGS_SECTIONS_CONFIG: SettingsSectionConfig[] = [
  {
    title: "Layout & Branding",
    items: [
      {
        id: "about-section",
        icon: Info,
        title: "About Section",
        description: "Display hotel information and custom content",
        settingsKey: "aboutSection",
        actionButton: { label: "Edit", onClick: () => {} },
      },
      {
        id: "hotel-photo-gallery",
        icon: Images,
        title: "Hotel Photo Gallery",
        description: "Upload and manage up to 8 photos",
        settingsKey: "hotelPhotoGallery",
        actionButton: { label: "Manage Photos", onClick: () => {} },
      },
      {
        id: "do-not-disturb",
        icon: BellOff,
        title: "Do Not Disturb",
        description: "Allow guests to toggle do not disturb status",
        settingsKey: "doNotDisturb",
      },
    ],
  },
  {
    title: "Guest Services",
    items: [
      {
        id: "hotel-amenities",
        icon: Wifi,
        title: "Hotel Amenities",
        description: "Hotel facilities and services information",
        settingsKey: "hotelAmenities",
      },
      {
        id: "room-service-restaurant",
        icon: Utensils,
        title: "Room Service & Hotel Restaurant",
        description: "Order food from hotel restaurant or room service",
        settingsKey: "roomServiceRestaurant",
      },
      {
        id: "hotel-shop",
        icon: ShoppingBag,
        title: "Hotel Shop",
        description: "Purchase hotel merchandise and essentials",
        settingsKey: "hotelShop",
      },
      {
        id: "local-restaurants",
        icon: UtensilsCrossed,
        title: "Local Restaurants",
        description: "Discover and book local dining options",
        settingsKey: "localRestaurants",
      },
      {
        id: "tours-excursions",
        icon: MapPin,
        title: "Tours & Excursions",
        description: "Book local tours and activities",
        settingsKey: "toursExcursions",
      },
      {
        id: "live-chat-support",
        icon: MessageCircle,
        title: "Live Chat Support",
        description: "Direct communication with hotel reception",
        settingsKey: "liveChatSupport",
      },
    ],
  },
  {
    title: "Information & Communication",
    items: [
      {
        id: "hotel-announcements",
        icon: MessageSquare,
        title: "Hotel Announcements",
        description: "Display important hotel news and updates",
        settingsKey: "hotelAnnouncements",
      },
      {
        id: "emergency-contacts",
        icon: AlertTriangle,
        title: "Emergency Contacts",
        description: "Essential emergency contact information",
        settingsKey: "emergencyContacts",
      },
      {
        id: "qa-assistant",
        icon: Phone,
        title: "Q&A - Recommendations",
        description: "Frequently asked questions and Recommendations",
        settingsKey: "qaAssistant",
      },
      {
        id: "public-transport",
        icon: Bus,
        title: "Public Transport",
        description: "Show public transport information",
        settingsKey: "publicTransport",
      },
    ],
  },
];
