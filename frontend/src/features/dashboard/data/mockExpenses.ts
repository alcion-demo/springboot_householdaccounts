export type ExpenseCategory =
  | "食費"
  | "雑費"
  | "交通費"
  | "光熱費"
  | "通信費";

export type Expense = {
  id: number;
  date: string;
  store: string;
  category: ExpenseCategory;
  amount: number;
};

export const expenseCategories: ExpenseCategory[] = [
  "食費",
  "雑費",
  "交通費",
  "光熱費",
  "通信費",
];

export const mockExpenses: Expense[] = [
  // 食費
  {
    id: 1,
    date: "2026-11-01",
    store: "スーパー",
    category: "食費",
    amount: 9800,
  },
  {
    id: 2,
    date: "2026-11-03",
    store: "コンビニ",
    category: "食費",
    amount: 3200,
  },
  {
    id: 3,
    date: "2026-11-06",
    store: "スーパー",
    category: "食費",
    amount: 6500,
  },
  {
    id: 4,
    date: "2026-11-10",
    store: "外食",
    category: "食費",
    amount: 5200,
  },
  {
    id: 5,
    date: "2026-11-15",
    store: "スーパー",
    category: "食費",
    amount: 4100,
  },
  {
    id: 6,
    date: "2026-11-20",
    store: "スーパー",
    category: "食費",
    amount: 3600,
  },

  // 雑費
  {
    id: 7,
    date: "2026-11-02",
    store: "ドラッグストア",
    category: "雑費",
    amount: 5200,
  },
  {
    id: 8,
    date: "2026-11-05",
    store: "100円ショップ",
    category: "雑費",
    amount: 3000,
  },
  {
    id: 9,
    date: "2026-11-09",
    store: "日用品",
    category: "雑費",
    amount: 2500,
  },
  {
    id: 10,
    date: "2026-11-13",
    store: "ドラッグストア",
    category: "雑費",
    amount: 1800,
  },
  {
    id: 11,
    date: "2026-11-18",
    store: "日用品",
    category: "雑費",
    amount: 1500,
  },
  {
    id: 12,
    date: "2026-11-22",
    store: "100円ショップ",
    category: "雑費",
    amount: 1200,
  },

  // 交通費
  {
    id: 13,
    date: "2026-11-04",
    store: "電車",
    category: "交通費",
    amount: 3000,
  },
  {
    id: 14,
    date: "2026-11-08",
    store: "バス",
    category: "交通費",
    amount: 1800,
  },
  {
    id: 15,
    date: "2026-11-12",
    store: "電車",
    category: "交通費",
    amount: 1200,
  },
  {
    id: 16,
    date: "2026-11-16",
    store: "電車",
    category: "交通費",
    amount: 1000,
  },
  {
    id: 17,
    date: "2026-11-21",
    store: "バス",
    category: "交通費",
    amount: 900,
  },
  {
    id: 18,
    date: "2026-11-24",
    store: "電車",
    category: "交通費",
    amount: 700,
  },

  // 光熱費
  {
    id: 19,
    date: "2026-11-07",
    store: "ガス料金",
    category: "光熱費",
    amount: 8200,
  },
  {
    id: 20,
    date: "2026-11-14",
    store: "電気料金",
    category: "光熱費",
    amount: 6500,
  },
  {
    id: 21,
    date: "2026-11-23",
    store: "水道料金",
    category: "光熱費",
    amount: 3520,
  },

  // 通信費
  {
    id: 22,
    date: "2026-11-11",
    store: "インターネット",
    category: "通信費",
    amount: 6000,
  },
  {
    id: 23,
    date: "2026-11-19",
    store: "携帯電話",
    category: "通信費",
    amount: 5000,
  },
];
