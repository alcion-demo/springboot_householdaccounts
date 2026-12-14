type ReceiptAmountSummaryProps = {
  subtotal: number;
  totalAmount: string;
  difference: number | null;
};

function ReceiptAmountSummary({
  subtotal,
  totalAmount,
  difference,
}: ReceiptAmountSummaryProps) {
  const formatCurrency = (amount: number) =>
    `${amount.toLocaleString("ja-JP")} 円`;

  return (
    <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
      <h3 className="font-semibold">金額の確認</h3>

      <div className="mt-4 grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-gray-700">
        <div className="py-3 sm:px-4 sm:py-1 sm:first:pl-0">
          <p className="text-xs text-gray-500 dark:text-gray-400">明細小計</p>
          <p className="mt-2 text-lg font-bold">{formatCurrency(subtotal)}</p>
        </div>

        <div className="py-3 sm:px-4 sm:py-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            レシート記載の合計
          </p>
          <p className="mt-2 text-lg font-bold">
            {totalAmount === ""
              ? "未入力"
              : formatCurrency(Number(totalAmount))}
          </p>
        </div>

        <div className="py-3 sm:px-4 sm:py-1 sm:last:pr-0">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            差額（合計 − 明細小計）
          </p>

          <p
            className={`mt-2 text-lg font-bold ${
              difference === 0
                ? "text-green-600"
                : difference === null
                  ? "text-gray-500"
                  : "text-orange-500"
            }`}
          >
            {difference === null ? "未計算" : formatCurrency(difference)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReceiptAmountSummary;
