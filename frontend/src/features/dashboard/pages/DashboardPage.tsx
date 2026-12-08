import { mockExpenses } from "../data/mockExpenses";

import MonthlySummary from "../components/MonthlySummary";
import CategoryCards from "../components/CategoryCards";
import DailyExpenseChart from "../components/DailyExpenseChart";
import RecentExpenses from "../components/RecentExpenses";
import CategoriesApiTest from "../../api-test/CategoriesApiTest";
import { useEffect, useState } from "react";
import { fetchCategories } from "../../../services/categoriesApi";
import type { Category } from "../../../services/categoriesApi";

function DashboardPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchCategories()
      .then((result) => setCategories(result))
      .catch((error) => console.error("カテゴリ取得失敗", error));
  }, []);

  // 月の支出合計
  const totalExpense = mockExpenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  // レシート件数
  const receiptCount = mockExpenses.length;

  // カテゴリ別の支出合計
  const categoryTotals = categories.map((category) => {
    const amount = mockExpenses
      .filter((expense) => expense.category === category.name)
      .reduce((total, expense) => total + expense.amount, 0);

    return {
      category: category.name,
      amount,
    };
  });

  // 日別の支出合計
  const dailyData = Object.values(
    mockExpenses.reduce(
      (days, expense) => {
        if (!days[expense.date]) {
          days[expense.date] = {
            date: expense.date,
            amount: 0,
          };
        }

        days[expense.date].amount += expense.amount;

        return days;
      },
      {} as Record<string, { date: string; amount: number }>,
    ),
  ).sort((a, b) => a.date.localeCompare(b.date));

  const dailyLabels = dailyData.map((day) => {
    return `${Number(day.date.slice(8, 10))}日`;
  });

  const dailyExpenses = dailyData.map((day) => day.amount);

  // 最近の支出5件
  const recentExpenses = [...mockExpenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">家計ダッシュボード</h1>

      <MonthlySummary totalExpense={totalExpense} receiptCount={receiptCount} />

      <CategoryCards categoryTotals={categoryTotals} />

      <DailyExpenseChart labels={dailyLabels} dailyExpenses={dailyExpenses} />

      <RecentExpenses expenses={recentExpenses} />
      <CategoriesApiTest />
    </div>
  );
}

export default DashboardPage;
