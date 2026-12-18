import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { MonthlyTrend } from "../../../services/dashboardApi";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

type Props = {
  monthlyTrends: MonthlyTrend[];
};

const COLORS = ["#f97316", "#0ea5e9", "#10b981", "#eab308", "#6366f1"];

function SixMonthCategoryTrendChart({ monthlyTrends }: Props) {
  const categories = Array.from(
    new Set(
      monthlyTrends.flatMap((month) => Object.keys(month.categoryTotals ?? {})),
    ),
  );

  const data = {
    labels: monthlyTrends.map((month) => month.month),
    datasets: categories.map((category, index) => ({
      label: category,
      data: monthlyTrends.map((month) => month.categoryTotals?.[category] ?? 0),
      borderColor: COLORS[index % COLORS.length],
      backgroundColor: COLORS[index % COLORS.length],
      borderWidth: 2,
      pointRadius: 3,
      tension: 0.3,
    })),
  };

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-gray-800">
      <h2 className="mb-4 text-base font-semibold sm:text-lg">
        カテゴリ別の支出推移
      </h2>

      <div className="relative h-64 w-full sm:h-80">
        <Line
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              mode: "index",
              intersect: false,
            },
            plugins: {
              legend: {
                position: "top",
              },
              tooltip: {
                callbacks: {
                  label: (context) =>
                    `${context.dataset.label}: ¥${Number(
                      context.parsed.y,
                    ).toLocaleString("ja-JP")}`,
                },
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) =>
                    `¥${Number(value).toLocaleString("ja-JP")}`,
                },
              },
            },
          }}
        />
      </div>
    </section>
  );
}

export default SixMonthCategoryTrendChart;
