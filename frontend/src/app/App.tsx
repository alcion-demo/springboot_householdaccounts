import { useState } from "react";
import AppLayout from "./AppLayout";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ReceiptPage from "../features/receipts/pages/ReceiptPage";
import ReceiptCreatePage from "../features/receipts/pages/ReceiptCreatePage";
import ReceiptEditPage from "../features/receipts/pages/ReceiptEditPage";

type Page =
  | "dashboard"
  | "receipts"
  | "calendar"
  | "receipt-create"
  | "receipt-edit";

function App() {
  const [isDark, setIsDark] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );
  const [selectedReceiptId, setSelectedReceiptId] = useState<number | null>(
    null,
  );

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;

      case "receipts":
        return (
          <ReceiptPage
            onNavigate={setCurrentPage}
            onCreate={(date, categoryId) => {
              setSelectedDate(date);
              setSelectedCategoryId(categoryId);
              setCurrentPage("receipt-create");
            }}
            onEdit={(id) => {
              setSelectedReceiptId(id);
              setCurrentPage("receipt-edit");
            }}
          />
        );

      case "receipt-create":
        if (selectedCategoryId === null) {
          return <p>カテゴリが選択されていません。</p>;
        }

        return (
          <ReceiptCreatePage
            purchaseDate={selectedDate}
            initialCategoryId={selectedCategoryId}
            onNavigate={setCurrentPage}
          />
        );

      case "receipt-edit":
        if (selectedReceiptId === null) {
          return <p>レシートが選択されていません。</p>;
        }

        return (
          <ReceiptEditPage
            receiptId={selectedReceiptId}
            onNavigate={setCurrentPage}
          />
        );

      case "calendar":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">カレンダー</h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              カレンダー画面は今後作成予定です。
            </p>
          </div>
        );
    }
  };

  return (
    <AppLayout
      isDark={isDark}
      onToggleTheme={handleToggleTheme}
      currentPage={currentPage}
      onNavigate={setCurrentPage}
    >
      {renderPage()}
    </AppLayout>
  );
}

export default App;
