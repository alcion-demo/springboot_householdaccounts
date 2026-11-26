import type { ReactNode } from 'react'
import AppHeader from '../components/layout/AppHeader'
import AppSidebar from '../components/layout/AppSidebar'

type Page = 'dashboard' | 'receipts' | 'calendar'

type AppLayoutProps = {
  isDark: boolean
  onToggleTheme: () => void
  currentPage: Page
  onNavigate: (page: Page) => void
  //<DashboardPage /> の部分が children としてLayoutに渡される
  children: ReactNode
}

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
        isDark
          ? 'dark bg-gray-950 text-white'
          : 'bg-gray-100 text-gray-900'
      }`}
    >
      <AppHeader
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <div className="flex min-h-[calc(100vh-73px)]">
        <AppSidebar
          currentPage={currentPage}
          onNavigate={onNavigate}
        />

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
