import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { AppProvider } from "./contexts/AppContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { MenuSettingsProvider } from "./contexts/MenuSettingsContext";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <MenuSettingsProvider>
          <AppProvider>
            <App />
          </AppProvider>
        </MenuSettingsProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);
