import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import type { MonthlyTrend } from "../../../services/dashboardApi";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = {
  monthlyTrends: MonthlyTrend[];
};

const COLORS = ["#f97316", "#0ea5e9", "#10b981", "#eab308", "#6366f1"];

function SixMonthComparisonChart({ monthlyTrends }: Props) {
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
      backgroundColor: COLORS[index % COLORS.length],
      stack: "expenses",
    })),
  };

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-gray-800">
      <h2 className="mb-4 text-base font-semibold sm:text-lg">
        過去6か月の支出比較
      </h2>

      <div className="relative h-64 w-full sm:h-80">
        <Bar
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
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
              x: {
                stacked: true,
              },
              y: {
                stacked: true,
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

export default SixMonthComparisonChart;
