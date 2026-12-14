type MonthlySummaryProps = {
  totalExpense: number;
  receiptCount: number;
};

function MonthlySummary({ totalExpense, receiptCount }: MonthlySummaryProps) {
  const formattedExpense = totalExpense.toLocaleString("ja-JP");

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-gray-800">
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        月間支出合計
      </p>

      <p className="mt-2 break-words text-2xl font-bold tracking-tight sm:text-3xl">
        ¥{formattedExpense}
      </p>

      <p className="mt-3 text-xs text-gray-500 sm:text-sm dark:text-gray-400">
        レシート登録：{receiptCount}件
      </p>
    </section>
  );
}

export default MonthlySummary;
