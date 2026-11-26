import { Icon } from '@iconify/react'
import dashboardIcon from '@iconify-icons/lucide/layout-dashboard'
import receiptIcon from '@iconify-icons/lucide/receipt'
import calendarIcon from '@iconify-icons/lucide/calendar-days'

type Page = 'dashboard' | 'receipts' | 'calendar'

type AppSidebarProps = {
  currentPage: Page
  onNavigate: (page: Page) => void
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: dashboardIcon },
  { id: 'receipts', label: 'レシート', icon: receiptIcon },
  { id: 'calendar', label: 'カレンダー', icon: calendarIcon },
] as const

function AppSidebar({ currentPage, onNavigate }: AppSidebarProps) {
  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-8 px-2">
        <h2 className="text-lg font-bold">家計簿アプリ</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Personal Finance
        </p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = currentPage === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
              }`}
            >
              <Icon icon={item.icon} width="20" height="20" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default AppSidebar
