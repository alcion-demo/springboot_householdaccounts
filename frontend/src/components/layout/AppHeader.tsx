import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/context/AuthContext";

type AppHeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

function AppHeader({ isDark, onToggleTheme }: AppHeaderProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex items-center justify-between border-b border-gray-300 px-3 py-3 sm:px-6 sm:py-4 dark:border-gray-700">
      <h1 className="text-base font-bold sm:text-xl">家計簿アプリ</h1>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-lg border border-gray-400 px-3 py-2 text-xs transition hover:bg-gray-200 sm:px-4 sm:text-sm dark:border-gray-600 dark:hover:bg-gray-800"
        >
          {isDark ? "ライトモード" : "ダークモード"}
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-gray-400 px-3 py-2 text-xs transition hover:bg-gray-200 sm:px-4 sm:text-sm dark:border-gray-600 dark:hover:bg-gray-800"
        >
          ログアウト
        </button>
      </div>
    </header>
  );
}

export default AppHeader;
