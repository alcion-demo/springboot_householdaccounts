export type CategoryTotal = {
  categoryId: number;
  category: string;
  amount: number;
};

export type MonthlyTrend = {
  month: string;
  total: number;
  categoryTotals: Record<string, number>;
};

export type DailyTrend = {
  day: number;
  total: number;
  categoryTotals: Record<string, number>;
};

export type DashboardResponse = {
  month: string;
  total: number;
  receiptCount: number;
  categoryTotals: CategoryTotal[];
  monthlyTrends: MonthlyTrend[];
  dailyTrends: DailyTrend[];
};

export async function fetchDashboard(
  authHeader: string,
  month?: string,
): Promise<DashboardResponse> {
  const params = month ? `?month=${encodeURIComponent(month)}` : "";

  const response = await fetch(`/api/dashboard${params}`, {
    headers: {
      Authorization: authHeader,
    },
  });

  if (!response.ok) {
    throw new Error(`ダッシュボード取得失敗: ${response.status}`);
  }

  return response.json();
}
