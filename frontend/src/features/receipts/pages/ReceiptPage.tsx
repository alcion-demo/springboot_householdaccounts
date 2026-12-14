import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import type { Category } from "../../../services/categoriesApi";
import { fetchCategories } from "../../../services/categoriesApi";

import { deleteReceipt, fetchReceipts } from "../../../services/receiptsApi";

import type { ReceiptResponse } from "../../../services/receiptsApi";
import CategoryIcon from "../../../components/ui/CategoryIcon";

type Page =
  | "dashboard"
  | "receipts"
  | "calendar"
  | "receipt-create"
  | "receipt-edit";

type ReceiptPageProps = {
  onNavigate: (page: Page) => void;
  onCreate: (date: string, categoryId: number) => void;
  onEdit: (id: number) => void;
};

function ReceiptPage({ onNavigate, onCreate, onEdit }: ReceiptPageProps) {
  const [selectedDate, setSelectedDate] = useState("2026-11-12");
  const [categories, setCategories] = useState<Category[]>([]);
  const [receipts, setReceipts] = useState<ReceiptResponse[]>([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [categoryData, receiptData] = await Promise.all([
        fetchCategories(),
        fetchReceipts(),
      ]);

      setCategories(categoryData);
      setReceipts(receiptData);
      setError("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "レシート一覧を取得できませんでした。",
      );
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredReceipts = receipts
    .filter((receipt) => receipt.purchaseDate === selectedDate)
    .sort((a, b) => b.id - a.id);

  const handleDelete = async (id: number) => {
    if (!window.confirm("このレシートを削除しますか？")) return;

    try {
      await deleteReceipt(id);
      await loadData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "削除に失敗しました。");
    }
  };

  const formatCurrency = (amount: number) =>
    `¥${amount.toLocaleString("ja-JP")}`;

  return (
    <div className="space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-bold">{selectedDate} の買い物記録</h1>

        <button
          type="button"
          onClick={() => onNavigate("calendar")}
          className="mt-3 text-sm font-medium text-blue-600"
        >
          ← カレンダーに戻る
        </button>
      </header>

      {/* カテゴリ別登録ボタン */}
      <section className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => {
              onCreate(selectedDate, category.id);
            }}
            className="rounded-xl bg-blue-600 px-4 py-3 font-medium text-white shadow-sm hover:bg-blue-700"
          >
            ＋ {category.name}を登録
          </button>
        ))}
      </section>

      {/* レシート一覧 */}
      <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">表示するレシート</h2>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-gray-200 p-2 dark:border-gray-700 dark:bg-gray-900"
          />
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        {filteredReceipts.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            この日のレシートはまだ登録されていません。
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {filteredReceipts.map((receipt, index) => {
              const category = categories.find(
                (item) => item.id === receipt.categoryId,
              );

              const itemNames = receipt.items
                .map((item) => item.itemName)
                .filter(Boolean)
                .join("、");

              return (
                <div key={receipt.id} className="flex items-center gap-3">
                  {/* レシートカード */}
                  <div className="flex min-w-0 flex-1 items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800">
                    {/* カテゴリアイコン */}
                    <CategoryIcon category={category?.name ?? ""} size="md" />

                    {/* レシート情報 */}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">レシート{index + 1}</p>

                      {/* 店舗名 */}
                      <p className="mt-1 truncate text-sm text-gray-500 dark:text-gray-400">
                        {receipt.storeName?.trim() || "店舗名未入力"}
                      </p>

                      {/* 購入商品名 */}
                      <p className="mt-1 truncate text-sm text-gray-500 dark:text-gray-400">
                        {itemNames || "商品名未登録"}
                      </p>
                    </div>

                    {/* 金額と編集画面への遷移ボタン */}
                    <div className="flex shrink-0 items-center gap-3">
                      <p className="text-lg font-bold">
                        {formatCurrency(receipt.totalAmount)}
                      </p>

                      <button
                        type="button"
                        onClick={() => onEdit(receipt.id)}
                        className="text-xl font-bold text-gray-400 transition hover:text-blue-600"
                        aria-label="レシートを編集"
                      >
                        &gt;&gt;
                      </button>
                    </div>
                  </div>

                  {/* カード外の削除ボタン */}
                  <button
                    type="button"
                    onClick={() => handleDelete(receipt.id)}
                    title="レシートを削除"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <Icon icon="lucide:trash-2" className="text-xl" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default ReceiptPage;
