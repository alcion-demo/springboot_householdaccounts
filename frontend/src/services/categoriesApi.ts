export type Category = {
  id: number;
  name: string;
};

export async function fetchCategories(authHeader: string): Promise<Category[]> {
  const response = await fetch("/api/categories", {
    headers: {
      Authorization: authHeader,
    },
  });

  if (!response.ok) {
    throw new Error(`カテゴリ取得失敗: ${response.status}`);
  }

  return response.json();
}
