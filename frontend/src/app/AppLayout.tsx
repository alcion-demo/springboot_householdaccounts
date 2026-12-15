import type { ReactNode } from "react";
import AppHeader from "../components/layout/AppHeader";
import AppSidebar from "../components/layout/AppSidebar";

type AppLayoutProps = {
  isDark: boolean;
  onToggleTheme: () => void;
  children: ReactNode;
};

function AppLayout({ isDark, onToggleTheme, children }: AppLayoutProps) {
  return (
    <div
      className={`min-h-screen ${
        isDark
          ? "dark bg-gray-950 text-white [color-scheme:dark]"
          : "bg-gray-100 text-gray-900 [color-scheme:light]"
      }`}
    >
      <AppHeader isDark={isDark} onToggleTheme={onToggleTheme} />

      <div className="flex min-h-[calc(100vh-73px)]">
        <div className="hidden md:block">
          <AppSidebar />
        </div>

        <main className="min-w-0 flex-1 pb-20 md:pb-0">{children}</main>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <AppSidebar />
      </div>
    </div>
  );
}

export default AppLayout;
