type ReceiptBasicInfoProps = {
  purchaseDate: string;
  storeName: string;
  totalAmount: string;
  totalAmountError: string;
  memo: string;
  onStoreNameChange: (value: string) => void;
  onTotalAmountChange: (value: string) => void;
  onMemoChange: (value: string) => void;
};

function ReceiptBasicInfo({
  purchaseDate,
  storeName,
  totalAmount,
  memo,
  onStoreNameChange,
  onTotalAmountChange,
  totalAmountError,
  onMemoChange,
}: ReceiptBasicInfoProps) {
  const inputClass =
    "mt-2 w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-900";

  return (
    <>
      {/* 購入日 */}
      <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
          購入日
        </label>

        <p className="mt-2 font-semibold">{purchaseDate}</p>
      </div>

      {/* レシート情報 */}
      <div className="mt-5 rounded-xl border border-gray-200 p-5 dark:border-gray-700">
        <h3 className="font-semibold">レシート情報</h3>

        <div className="mt-4 space-y-4">
          {/* 店舗名 */}
          <div>
            <label className="block text-sm font-medium">店舗名</label>

            <input
              value={storeName}
              onChange={(e) => onStoreNameChange(e.target.value)}
              placeholder="例：スーパー〇〇"
              className={inputClass}
            />
          </div>

          {/* 合計金額 */}
          <div>
            <label className="block text-sm font-medium">
              レシート印字合計金額（円）
            </label>

            <input
              type="number"
              min="0"
              value={totalAmount}
              onChange={(e) => onTotalAmountChange(e.target.value)}
              placeholder="例：1580"
              className={inputClass}
            />

            {totalAmountError && (
              <p className="mt-1 text-xs text-red-500">{totalAmountError}</p>
            )}
          </div>

          {/* メモ */}
          <div>
            <label className="block text-sm font-medium">メモ</label>

            <textarea
              value={memo}
              onChange={(e) => onMemoChange(e.target.value)}
              rows={3}
              placeholder="メモ（任意）"
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default ReceiptBasicInfo;
