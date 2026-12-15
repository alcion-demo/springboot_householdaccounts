import { useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

import AppLayout from "./AppLayout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ReceiptPage from "../features/receipts/pages/ReceiptPage";
import ReceiptCreatePage from "../features/receipts/pages/ReceiptCreatePage";
import ReceiptEditPage from "../features/receipts/pages/ReceiptEditPage";
import CalendarPage from "../features/calendar/pages/CalendarPage";

function App() {
  const [isDark, setIsDark] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const receiptId = Number(
    location.pathname.match(/^\/receipts\/(\d+)\/edit$/)?.[1],
  );

  return (
    <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />

        <Route path="/calendar" element={<CalendarPage />} />

        <Route
          path="/receipts"
          element={
            <ReceiptPage
              onCreate={(date, categoryId) =>
                navigate("/receipts/new", {
                  state: {
                    purchaseDate: date,
                    categoryId,
                  },
                })
              }
              onEdit={(id) => navigate(`/receipts/${id}/edit`)}
            />
          }
        />

        <Route
          path="/receipts/new"
          element={
            location.state?.categoryId != null ? (
              <ReceiptCreatePage
                purchaseDate={location.state.purchaseDate}
                initialCategoryId={location.state.categoryId}
              />
            ) : (
              <p className="p-6">カテゴリが選択されていません。</p>
            )
          }
        />

        <Route
          path="/receipts/:id/edit"
          element={
            Number.isInteger(receiptId) && receiptId > 0 ? (
              <ReceiptEditPage receiptId={receiptId} />
            ) : (
              <p className="p-6">レシートIDが不正です。</p>
            )
          }
        />

        <Route
          path="*"
          element={
            <div className="p-6">
              <p>ページが見つかりません。</p>
            </div>
          }
        />
      </Routes>
    </AppLayout>
  );
}

export default App;
