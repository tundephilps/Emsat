// src/context/SidebarContext.tsx
import { createContext, useContext, useState, type ReactNode, useEffect } from "react";

interface SidebarContextType {
  isSidebarOpen: boolean;      // for mobile sidebar toggle
  toggleSidebar: () => void;
  closeSidebar: () => void;

  isCollapsed: boolean;        // for desktop collapse
  toggleCollapse: () => void;
  setCollapsed: (value: boolean) => void;
}

// Create Context
const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// Provider
export const SidebarProvider = ({ children }: { children: ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // mobile
  const [isCollapsed, setIsCollapsed] = useState(false);     // desktop

  // 🔹 Optional: Persist collapse state across reloads
  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) {
      setIsCollapsed(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", JSON.stringify(isCollapsed));
  }, [isCollapsed]);

  // Mobile
  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  // Desktop
  const toggleCollapse = () => setIsCollapsed(prev => !prev);
  const setCollapsed = (value: boolean) => setIsCollapsed(value);

  return (
    <SidebarContext.Provider
      value={{
        isSidebarOpen,
        toggleSidebar,
        closeSidebar,
        isCollapsed,
        toggleCollapse,
        setCollapsed,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};

// Hook
export const useSidebar = (): SidebarContextType => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};
