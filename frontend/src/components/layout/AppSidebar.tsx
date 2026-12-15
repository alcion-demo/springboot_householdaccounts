import { NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";
import dashboardIcon from "@iconify-icons/lucide/layout-dashboard";
import calendarIcon from "@iconify-icons/lucide/calendar-days";

const menuItems = [
  { to: "/", label: "Dashboard", icon: dashboardIcon, end: true },
  { to: "/calendar", label: "カレンダー", icon: calendarIcon },
];

function AppSidebar() {
  return (
    <aside className="w-full border-t border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-gray-900 md:w-64 md:shrink-0 md:border-t-0 md:border-r md:p-4">
      <div className="mb-8 hidden px-2 md:block">
        <h2 className="text-lg font-bold">家計簿アプリ</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Personal Finance
        </p>
      </div>

      <nav className="flex justify-around gap-1 md:flex-col md:space-y-2 md:gap-0">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium transition md:flex-none md:flex-row md:justify-start md:gap-3 md:px-4 md:py-3 md:text-sm ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              }`
            }
          >
            <Icon icon={item.icon} width="22" height="22" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AppSidebar;
