import { useState } from "react";
import { fetchCategories } from "../../services/categoriesApi";
import type { Category } from "../../services/categoriesApi";
import { useAuth } from "../auth/context/AuthContext";

function CategoriesApiTest() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [isLoading] = useState(false);
  const { authHeader } = useAuth();

  const handleTest = async () => {
    if (!authHeader) {
      setError("ログイン情報がありません。ログインしてください。");
      return;
    }

    try {
      const result = await fetchCategories(authHeader);
      setCategories(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : "取得に失敗しました。");
    }
  };

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="text-lg font-bold">カテゴリAPIテスト</h2>

      <button
        type="button"
        onClick={handleTest}
        disabled={isLoading}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isLoading ? "取得中..." : "カテゴリを取得"}
      </button>

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {categories.length > 0 && (
        <ul className="mt-4 space-y-2">
          {categories.map((category) => (
            <li
              key={category.id}
              className="rounded-lg border p-3 dark:border-gray-700"
            >
              ID: {category.id} / {category.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CategoriesApiTest;
