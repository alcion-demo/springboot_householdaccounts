import { Icon } from "@iconify/react";
import type { ExpenseCategory } from "../data/mockExpenses";

type CategoryTotal = {
  category: ExpenseCategory;
  amount: number;
};

type CategoryCardsProps = {
  categoryTotals: CategoryTotal[];
};

const categoryStyles: Record<
  ExpenseCategory,
  {
    icon: string;
    color: string;
    background: string;
  }
> = {
  食費: {
    icon: "lucide:utensils",
    color: "text-orange-500",
    background: "bg-orange-100 dark:bg-orange-500/10",
  },
  雑費: {
    icon: "lucide:shopping-bag",
    color: "text-purple-500",
    background: "bg-purple-100 dark:bg-purple-500/10",
  },
  交通費: {
    icon: "lucide:train-front",
    color: "text-blue-500",
    background: "bg-blue-100 dark:bg-blue-500/10",
  },
  光熱費: {
    icon: "lucide:lightbulb",
    color: "text-yellow-500",
    background: "bg-yellow-100 dark:bg-yellow-500/10",
  },
  通信費: {
    icon: "lucide:wifi",
    color: "text-green-500",
    background: "bg-green-100 dark:bg-green-500/10",
  },
};

const defaultCategoryStyle = {
  icon: "lucide:tag",
  color: "text-gray-500",
  background: "bg-gray-100 dark:bg-gray-500/10",
};

function CategoryCards({ categoryTotals }: CategoryCardsProps) {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold">カテゴリ別支出</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {categoryTotals.map((item) => {
          const style = categoryStyles[item.category] ?? defaultCategoryStyle;

          return (
            <div
              key={item.category}
              className="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.background}`}
                >
                  <Icon
                    icon={style.icon}
                    className={`text-xl ${style.color}`}
                  />
                </div>

                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {item.category}
                </p>
              </div>

              <p className="mt-4 text-xl font-bold">
                ¥{item.amount.toLocaleString("ja-JP")}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryCards;
