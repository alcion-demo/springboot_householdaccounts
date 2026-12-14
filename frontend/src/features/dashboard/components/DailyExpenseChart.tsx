import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from "chart.js";

// 必要な機能を登録してから使う
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
);

type DailyExpenseChartProps = {
  labels: string[];
  dailyExpenses: number[];
};

function DailyExpenseChart({ labels, dailyExpenses }: DailyExpenseChartProps) {
  const chartData = {
    labels,
    datasets: [
      {
        label: "日別支出",
        data: dailyExpenses,
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 6,
        tension: 0.3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: { raw: unknown }) =>
            `支出：¥${Number(context.raw).toLocaleString("ja-JP")}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: string | number) =>
            `¥${Number(value).toLocaleString("ja-JP")}`,
        },
      },
    },
  };

  return (
    <section className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-gray-800">
      <h2 className="mb-4 text-base font-semibold sm:mb-6 sm:text-lg">
        日別支出推移
      </h2>

      <div className="relative h-56 w-full min-w-0 sm:h-72">
        <Line data={chartData} options={chartOptions} />
      </div>
    </section>
  );
}

export default DailyExpenseChart;
