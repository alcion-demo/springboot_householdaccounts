import { useEffect, useState } from "react";

import MonthlySummary from "../components/MonthlySummary";
import CategoryCards from "../components/CategoryCards";
import DailyExpenseChart from "../components/DailyExpenseChart";

import { fetchDashboard } from "../../../services/dashboardApi";
import type { DashboardResponse } from "../../../services/dashboardApi";

import { fetchCategories } from "../../../services/categoriesApi";
import type { Category } from "../../../services/categoriesApi";

import { fetchReceipts } from "../../../services/receiptsApi";
import type { ReceiptResponse } from "../../../services/receiptsApi";

import { exportMonthlyExpenses } from "../../../utils/exportMonthlyExpenses";
import { useAuth } from "../../auth/context/AuthContext";

import SixMonthComparisonChart from "../components/SixMonthComparisonChart";
import SixMonthCategoryTrendChart from "../components/SixMonthCategoryTrendChart";

function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [receipts, setReceipts] = useState<ReceiptResponse[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { authHeader } = useAuth();

  // 初期表示は当月
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  const [showCategoryTrend, setShowCategoryTrend] = useState(false);

  useEffect(() => {
    if (!authHeader) return;

    let ignore = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError(null);

        const [dashboardData, receiptData, categoryData] = await Promise.all([
          fetchDashboard(authHeader, selectedMonth),
          fetchReceipts(authHeader),
          fetchCategories(authHeader),
        ]);

        if (!ignore) {
          setDashboard(dashboardData);
          setReceipts(receiptData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (!ignore) {
          console.error("ダッシュボード取得失敗", err);
          setError("データの取得に失敗しました。");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    void loadDashboard();

    return () => {
      ignore = true;
    };
  }, [authHeader, selectedMonth]);

  const monthlyReceipts = receipts.filter((receipt) =>
    receipt.purchaseDate.startsWith(selectedMonth),
  );

  const dailyExpenseMap = new Map<string, number>();

  monthlyReceipts.forEach((receipt) => {
    const current = dailyExpenseMap.get(receipt.purchaseDate) ?? 0;
    dailyExpenseMap.set(receipt.purchaseDate, current + receipt.totalAmount);
  });

  const sortedDailyExpenses = Array.from(dailyExpenseMap.entries()).sort(
    ([a], [b]) => a.localeCompare(b),
  );

  const dailyLabels = sortedDailyExpenses.map(
    ([date]) => `${Number(date.substring(8, 10))}日`,
  );

  const dailyExpenses = sortedDailyExpenses.map(([, amount]) => amount);

  if (loading) {
    return <div className="p-6">ダッシュボードを読み込み中...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">{error}</div>;
  }

  if (!dashboard) {
    return <div className="p-6">表示できるデータがありません。</div>;
  }

  return (
    <div className="w-full min-w-0 space-y-4 p-3 sm:space-y-6 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold sm:text-2xl">家計ダッシュボード</h1>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white p-2 text-sm dark:border-gray-700 dark:bg-gray-900"
            aria-label="表示する年月"
          />

          <button
            type="button"
            onClick={() =>
              exportMonthlyExpenses({
                receipts,
                categories,
                selectedMonth,
              })
            }
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            Excel出力
          </button>
        </div>
      </div>

      <MonthlySummary
        totalExpense={dashboard.total}
        receiptCount={dashboard.receiptCount}
      />

      <CategoryCards
        categoryTotals={dashboard.categoryTotals.map((item) => ({
          category: item.category,
          amount: item.amount,
        }))}
      />

      <DailyExpenseChart labels={dailyLabels} dailyExpenses={dailyExpenses} />
      <SixMonthComparisonChart monthlyTrends={dashboard.monthlyTrends} />

      <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-gray-800">
        <button
          type="button"
          onClick={() => setShowCategoryTrend((prev) => !prev)}
          className="flex w-full items-center justify-between text-left text-base font-semibold text-gray-800 dark:text-gray-100"
          aria-expanded={showCategoryTrend}
        >
          <span>カテゴリ別の支出推移</span>
          <span>{showCategoryTrend ? "▲ 閉じる" : "▼ グラフを表示"}</span>
        </button>

        {showCategoryTrend && (
          <div className="mt-5">
            <SixMonthCategoryTrendChart
              monthlyTrends={dashboard.monthlyTrends}
            />
          </div>
        )}
      </section>
    </div>
  );
}

export default DashboardPage;
