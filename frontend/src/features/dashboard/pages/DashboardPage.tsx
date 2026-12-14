import { useEffect, useState } from "react";

import MonthlySummary from "../components/MonthlySummary";
import CategoryCards from "../components/CategoryCards";
import DailyExpenseChart from "../components/DailyExpenseChart";

import { fetchCategories } from "../../../services/categoriesApi";
import type { Category } from "../../../services/categoriesApi";

import { fetchReceipts } from "../../../services/receiptsApi";
import type { ReceiptResponse } from "../../../services/receiptsApi";

import { exportMonthlyExpenses } from "../../../utils/exportMonthlyExpenses";

type DashboardExpense = {
  id: number;
  date: string;
  store: string;
  category: string;
  amount: number;
};

type CategoryTotal = {
  category: string;
  amount: number;
};

function DashboardPage() {
  const [receipts, setReceipts] = useState<ReceiptResponse[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 初期表示は当月
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");

    return `${year}-${month}`;
  });

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError(null);

        const [receiptData, categoryData] = await Promise.all([
          fetchReceipts(),
          fetchCategories(),
        ]);

        setReceipts(receiptData);
        setCategories(categoryData);
      } catch (err) {
        console.error("ダッシュボードのデータ取得に失敗しました", err);
        setError("データの取得に失敗しました。");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // 選択した月のレシート
  const monthlyReceipts = receipts.filter((receipt) =>
    receipt.purchaseDate.startsWith(selectedMonth),
  );

  // 月間支出合計
  const totalExpense = monthlyReceipts.reduce(
    (total, receipt) => total + receipt.totalAmount,
    0,
  );

  // 選択月のレシート件数
  const receiptCount = monthlyReceipts.length;

  // レシートをDashboard表示用データに変換
  const dashboardExpenses: DashboardExpense[] = monthlyReceipts.map(
    (receipt) => {
      const category = categories.find(
        (item) => item.id === receipt.categoryId,
      );

      return {
        id: receipt.id,
        date: receipt.purchaseDate,
        store: receipt.storeName,
        category: category?.name ?? "不明",
        amount: receipt.totalAmount,
      };
    },
  );

  // カテゴリごとの選択月支出
  const categoryTotals: CategoryTotal[] = categories.map((category) => {
    const amount = monthlyReceipts
      .filter((receipt) => receipt.categoryId === category.id)
      .reduce((total, receipt) => total + receipt.totalAmount, 0);

    return {
      category: category.name,
      amount,
    };
  });

  // 日ごとの選択月支出
  const dailyExpenseMap = new Map<string, number>();

  monthlyReceipts.forEach((receipt) => {
    const date = receipt.purchaseDate;
    const currentAmount = dailyExpenseMap.get(date) ?? 0;

    dailyExpenseMap.set(date, currentAmount + receipt.totalAmount);
  });

  // 日付順に並べる
  const sortedDailyExpenses = Array.from(dailyExpenseMap.entries()).sort(
    ([dateA], [dateB]) => dateA.localeCompare(dateB),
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

  return (
    <div className="w-full min-w-0 space-y-4 p-3 sm:space-y-6 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold sm:text-2xl">家計ダッシュボード</h1>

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

      <MonthlySummary totalExpense={totalExpense} receiptCount={receiptCount} />

      <CategoryCards categoryTotals={categoryTotals} />

      <DailyExpenseChart labels={dailyLabels} dailyExpenses={dailyExpenses} />
    </div>
  );
}

export default DashboardPage;
