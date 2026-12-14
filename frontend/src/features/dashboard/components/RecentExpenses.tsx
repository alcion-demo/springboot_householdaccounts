type RecentExpense = {
  id: number;
  date: string;
  store: string;
  category: string;
  amount: number;
};

type RecentExpensesProps = {
  expenses: RecentExpense[];
};

function RecentExpenses({ expenses }: RecentExpensesProps) {
  const formatCurrency = (amount: number) =>
    `¥${amount.toLocaleString("ja-JP")}`;

  return (
    <section className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-gray-800">
      <h2 className="mb-3 text-base font-semibold sm:mb-4 sm:text-lg">
        最近の支出
      </h2>

      {expenses.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          まだ支出は登録されていません。
        </p>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex min-w-0 items-center justify-between gap-2 py-3 sm:gap-4 sm:py-4"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium sm:text-base">
                  {expense.store}
                </p>

                <p className="mt-1 break-words text-xs text-gray-500 sm:text-sm dark:text-gray-400">
                  {expense.date} ・ {expense.category}
                </p>
              </div>

              <p className="shrink-0 text-sm font-semibold sm:text-base">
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
