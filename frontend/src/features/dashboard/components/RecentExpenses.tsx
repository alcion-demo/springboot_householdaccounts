import type { Expense } from "../data/mockExpenses";

type RecentExpensesProps = {
  expenses: Expense[];
};

function RecentExpenses({ expenses }: RecentExpensesProps) {
  const formatCurrency = (amount: number) =>
    `¥${amount.toLocaleString("ja-JP")}`;

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
      <h2 className="mb-4 text-lg font-semibold">最近の支出</h2>

      {expenses.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          まだ支出は登録されていません。
        </p>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{expense.store}</p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {expense.date} ・ {expense.category}
                </p>
              </div>

              <p className="shrink-0 font-semibold">
                {formatCurrency(expense.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentExpenses;
