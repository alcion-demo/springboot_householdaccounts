
type AppHeaderProps = {
  isDark: boolean
  onToggleTheme: () => void
}

function AppHeader({ isDark, onToggleTheme }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-gray-300 px-6 py-4 dark:border-gray-700">
      <h1 className="text-xl font-bold">家計簿アプリ</h1>

      <button
        type="button"
        onClick={onToggleTheme}
        className="rounded-lg border border-gray-400 px-4 py-2 text-sm hover:bg-gray-200 dark:border-gray-600 dark:hover:bg-gray-800"
      >
        {isDark ? 'ライトモード' : 'ダークモード'}
      </button>
    </header>
  )
}

export default AppHeader
