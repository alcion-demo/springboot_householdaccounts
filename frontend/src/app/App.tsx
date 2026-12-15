import { useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

import AppLayout from "./AppLayout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ReceiptPage from "../features/receipts/pages/ReceiptPage";
import ReceiptCreatePage from "../features/receipts/pages/ReceiptCreatePage";
import ReceiptEditPage from "../features/receipts/pages/ReceiptEditPage";
import CalendarPage from "../features/calendar/pages/CalendarPage";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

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
    <Routes>
      {/* ログインページ */}
      <Route path="/login" element={<LoginPage />} />

      {/* 新規登録ページ */}
      <Route path="/register" element={<RegisterPage />} />

      {/* ここから下はログイン必須 */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={
            <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
              <DashboardPage />
            </AppLayout>
          }
        />

        <Route
          path="/calendar"
          element={
            <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
              <CalendarPage />
            </AppLayout>
          }
        />

        <Route
          path="/receipts"
          element={
            <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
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
            </AppLayout>
          }
        />

        <Route
          path="/receipts/new"
          element={
            <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
              {location.state?.categoryId != null ? (
                <ReceiptCreatePage
                  purchaseDate={location.state.purchaseDate}
                  initialCategoryId={location.state.categoryId}
                />
              ) : (
                <p className="p-6">カテゴリが選択されていません。</p>
              )}
            </AppLayout>
          }
        />

        <Route
          path="/receipts/:id/edit"
          element={
            <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
              {Number.isInteger(receiptId) && receiptId > 0 ? (
                <ReceiptEditPage receiptId={receiptId} />
              ) : (
                <p className="p-6">レシートIDが不正です。</p>
              )}
            </AppLayout>
          }
        />

        <Route
          path="*"
          element={
            <AppLayout isDark={isDark} onToggleTheme={handleToggleTheme}>
              <div className="p-6">
                <p>ページが見つかりません。</p>
              </div>
            </AppLayout>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
