import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../auth/context/AuthContext";

import type { Category } from "../../../services/categoriesApi";
import { fetchCategories } from "../../../services/categoriesApi";

import { createReceipt } from "../../../services/receiptsApi";
import type { ReceiptRequest } from "../../../services/receiptsApi";

import ReceiptForm from "../components/ReceiptForm";

type ReceiptCreatePageProps = {
  purchaseDate: string;
  initialCategoryId: number;
};

function ReceiptCreatePage({
  purchaseDate,
  initialCategoryId,
}: ReceiptCreatePageProps) {
  const navigate = useNavigate();
  const { authHeader } = useAuth();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authHeader) return;

    const loadCategories = async () => {
      try {
        const data = await fetchCategories(authHeader);
        setCategories(data);
      } catch (e) {
        setError(
          e instanceof Error ? e.message : "カテゴリを取得できませんでした。",
        );
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, [authHeader]);

  const handleCreate = async (request: ReceiptRequest) => {
    if (!authHeader) return;

    try {
      await createReceipt(request, authHeader);

      navigate(`/receipts?date=${purchaseDate}`, {
        replace: true,
      });
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "レシートの登録に失敗しました。",
      );
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-bold">レシート登録</h1>

        <button
          type="button"
          onClick={() => navigate(`/receipts?date=${purchaseDate}`)}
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
        <p className="py-8 text-center text-gray-500">読み込み中...</p>
      ) : (
        <ReceiptForm
          formId="receipt-create-form"
          purchaseDate={purchaseDate}
          categories={categories}
          initialCategoryId={initialCategoryId}
          onSubmit={handleCreate}
        />
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate(`/receipts?date=${purchaseDate}`)}
          className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium transition hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
        >
          キャンセル
        </button>

        <button
          type="submit"
          form="receipt-create-form"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          レシートを登録
        </button>
      </div>
    </div>
  );
}

export default ReceiptCreatePage;
