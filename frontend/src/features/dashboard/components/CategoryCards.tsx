import CategoryIcon from "../../../components/ui/CategoryIcon";

type CategoryTotal = {
  category: string;
  amount: number;
};

type CategoryCardsProps = {
  categoryTotals: CategoryTotal[];
};

function CategoryCards({ categoryTotals }: CategoryCardsProps) {
  return (
    <section className="min-w-0">
      <h2 className="mb-3 text-base font-semibold sm:mb-4 sm:text-lg">
        カテゴリ別支出
      </h2>

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-5">
        {categoryTotals.map((item) => {
          return (
            <div
              key={item.category}
              className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-5 dark:bg-gray-800"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <CategoryIcon category={item.category} size="md" />

                <p className="min-w-0 break-words text-sm font-medium text-gray-500 dark:text-gray-400">
                  {item.category}
                </p>
              </div>

              <p className="mt-3 break-words text-lg font-bold sm:mt-4 sm:text-xl">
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
