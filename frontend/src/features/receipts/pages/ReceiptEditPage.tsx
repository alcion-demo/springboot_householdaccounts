import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../auth/context/AuthContext";

import type { Category } from "../../../services/categoriesApi";
import { fetchCategories } from "../../../services/categoriesApi";

import { fetchReceiptById, updateReceipt } from "../../../services/receiptsApi";

import type { ReceiptResponse } from "../../../services/receiptsApi";

import ReceiptForm from "../components/ReceiptForm";

type ReceiptEditPageProps = {
  receiptId: number;
};

export default function ReceiptEditPage({ receiptId }: ReceiptEditPageProps) {
  const navigate = useNavigate();
  const { authHeader } = useAuth();

  const [receipt, setReceipt] = useState<ReceiptResponse | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authHeader) return;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [receiptData, categoryData] = await Promise.all([
          fetchReceiptById(receiptId, authHeader),
          fetchCategories(authHeader),
        ]);

        setReceipt(receiptData);
        setCategories(categoryData);
      } catch (e) {
        console.error(e);
        setError("レシート情報の取得に失敗しました。");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [receiptId, authHeader]);

  const handleUpdate = async (request: Parameters<typeof updateReceipt>[1]) => {
    if (!authHeader) return;

    try {
      await updateReceipt(receiptId, request, authHeader);

      navigate(`/receipts?date=${request.purchaseDate}`);
    } catch (e) {
      console.error(e);
      setError("レシートの更新に失敗しました。");
      throw e;
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-bold">レシート編集</h1>

        <button
          type="button"
          onClick={() =>
            navigate(`/receipts?date=${receipt?.purchaseDate ?? ""}`)
          }
          className="mt-3 text-sm font-medium text-blue-600"
        >
          ← レシート一覧に戻る
        </button>
      </header>

      {error && (
        <p className="rounded-lg bg-red-100 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-gray-500">
          レシート情報を読み込み中...
        </p>
      ) : !receipt ? (
        <p className="py-8 text-center text-gray-500">
          レシート情報が見つかりませんでした。
        </p>
      ) : (
        <ReceiptForm
          formId="receipt-edit-form"
          purchaseDate={receipt.purchaseDate}
          categories={categories}
          initialCategoryId={receipt.categoryId}
          initialValues={receipt}
          title="レシート編集"
          onSubmit={handleUpdate}
        />
      )}

      {receipt && (
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/receipts?date=${receipt.purchaseDate}`)}
            className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium transition hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            キャンセル
          </button>

          <button
            type="submit"
            form="receipt-edit-form"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            更新
          </button>
        </div>
      )}
    </div>
  );
}
