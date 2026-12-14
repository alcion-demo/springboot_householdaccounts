import type { ReactNode } from "react";
import AppHeader from "../components/layout/AppHeader";
import AppSidebar from "../components/layout/AppSidebar";

type Page =
  | "dashboard"
  | "receipts"
  | "calendar"
  | "receipt-create"
  | "receipt-edit";

type AppLayoutProps = {
  isDark: boolean;
  onToggleTheme: () => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
};

function AppLayout({
  isDark,
  onToggleTheme,
  currentPage,
  onNavigate,
  children,
}: AppLayoutProps) {
  return (
    <div
      className={`min-h-screen ${
        isDark ? "dark bg-gray-950 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <AppHeader isDark={isDark} onToggleTheme={onToggleTheme} />

      <div className="flex min-h-[calc(100vh-73px)]">
        {/* PC用サイドバー */}
        <div className="hidden md:block">
          <AppSidebar currentPage={currentPage} onNavigate={onNavigate} />
        </div>

        {/* メインコンテンツ */}
        <main className="min-w-0 flex-1 pb-20 md:pb-0">{children}</main>
      </div>

      {/* スマホ用下部ナビ */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <AppSidebar currentPage={currentPage} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export default AppLayout;
