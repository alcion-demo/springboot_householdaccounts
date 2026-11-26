import { useState } from 'react'
import AppLayout from './AppLayout'
import DashboardPage from '../features/dashboard/pages/DashboardPage'

type Page = 'dashboard' | 'receipts' | 'calendar'

function App() {
  const [isDark, setIsDark] = useState(false)
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />

      case 'receipts':
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">レシート管理</h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              レシート管理画面は今後作成予定です。
            </p>
          </div>
        )

      case 'calendar':
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">カレンダー</h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              カレンダー画面は今後作成予定です。
            </p>
          </div>
        )
    }
  }

  return (
    <AppLayout
      isDark={isDark}
      onToggleTheme={handleToggleTheme}
      currentPage={currentPage}
      onNavigate={setCurrentPage}
    >
      {renderPage()}
    </AppLayout>
  )
}

export default App
