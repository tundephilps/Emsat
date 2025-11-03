// src/layout/DashboardLayout.tsx
import type { ReactNode } from "react";
import Navbar from "../header/Navbar";
import Sidebar from "../sidebar/Sidebar";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router-dom";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}

function LayoutContent({ children }: { children: ReactNode }) {
  const { isSidebarOpen, closeSidebar } = useSidebar();

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Sidebar Panel */}
          <div className="w-64 bg-white shadow-lg h-full z-50">
            <Sidebar />
          </div>

          {/* Clickable Backdrop to Close Sidebar */}
          <div
            className="flex-1 bg-black/20 bg-opacity-40 backdrop-blur-sm"
            onClick={closeSidebar}
          ></div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex min-h-screen">
        {/* Persistent Sidebar for md+ */}
        <div className="hidden md:flex h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-[#f9fafb] min-h-screen">
          <Navbar />
          <main className="p-6 flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
