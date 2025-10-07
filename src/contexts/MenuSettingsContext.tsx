// Menu Settings Context
// Manages visibility of navigation items based on Control Panel toggles

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

export interface MenuSettings {
  // Layout & Branding
  aboutSection: boolean;
  hotelPhotoGallery: boolean;
  doNotDisturb: boolean;

  // Guest Services
  hotelAmenities: boolean;
  roomServiceRestaurant: boolean;
  hotelShop: boolean;
  localRestaurants: boolean;
  toursExcursions: boolean;
  liveChatSupport: boolean;

  // Information & Communication
  hotelAnnouncements: boolean;
  emergencyContacts: boolean;
  qaAssistant: boolean;
  publicTransport: boolean;
}

interface MenuSettingsContextType {
  settings: MenuSettings;
  updateSetting: (key: keyof MenuSettings, value: boolean) => void;
  resetSettings: () => void;
}

const defaultSettings: MenuSettings = {
  // Layout & Branding
  aboutSection: true,
  hotelPhotoGallery: true,
  doNotDisturb: true,

  // Guest Services
  hotelAmenities: true,
  roomServiceRestaurant: true,
  hotelShop: true,
  localRestaurants: true,
  toursExcursions: true,
  liveChatSupport: true,

  // Information & Communication
  hotelAnnouncements: true,
  emergencyContacts: true,
  qaAssistant: true,
  publicTransport: true,
};

const MenuSettingsContext = createContext<MenuSettingsContextType | undefined>(
  undefined
);

interface MenuSettingsProviderProps {
  children: ReactNode;
}

export const MenuSettingsProvider: React.FC<MenuSettingsProviderProps> = ({
  children,
}) => {
  const [settings, setSettings] = useState<MenuSettings>(defaultSettings);

  const updateSetting = useCallback(
    (key: keyof MenuSettings, value: boolean) => {
      setSettings((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  const value = {
    settings,
    updateSetting,
    resetSettings,
  };

  return (
    <MenuSettingsContext.Provider value={value}>
      {children}
    </MenuSettingsContext.Provider>
  );
};

export const useMenuSettings = (): MenuSettingsContextType => {
  const context = useContext(MenuSettingsContext);
  if (context === undefined) {
    throw new Error(
      "useMenuSettings must be used within a MenuSettingsProvider"
    );
  }
  return context;
};
