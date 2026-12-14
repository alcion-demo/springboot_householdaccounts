import * as XLSX from "xlsx-js-style";
import type { ReceiptResponse } from "../services/receiptsApi";
import type { Category } from "../services/categoriesApi";

type ExportMonthlyExpensesProps = {
  receipts: ReceiptResponse[];
  categories: Category[];
  selectedMonth: string;
};

export function exportMonthlyExpenses({
  receipts,
  categories,
  selectedMonth,
}: ExportMonthlyExpensesProps) {
  // 選択月のレシートに絞る
  const monthlyReceipts = receipts.filter((receipt) =>
    receipt.purchaseDate.startsWith(selectedMonth),
  );

  // カテゴリ別集計
  const categoryTotals = categories.map((category) => {
    const amount = monthlyReceipts
      .filter((receipt) => receipt.categoryId === category.id)
      .reduce((total, receipt) => total + receipt.totalAmount, 0);

    return {
      name: category.name,
      amount,
    };
  });

  const totalExpense = monthlyReceipts.reduce(
    (total, receipt) => total + receipt.totalAmount,
    0,
  );

  // Excelデータ作成
  const rows: (string | number)[][] = [];

  rows.push(["家計簿 支出明細"]);
  rows.push([`${selectedMonth.replace("-", "年")}月`]);
  rows.push([]);

  // カテゴリ別支出と総支出
  const summaryRow: (string | number)[] = [];

  categoryTotals.forEach((category) => {
    summaryRow.push(category.name, category.amount);
  });

  summaryRow.push("総支出", totalExpense);

  rows.push(summaryRow);
  rows.push([]);

  // 明細ヘッダー
  rows.push([
    "購入日",
    "カテゴリ",
    "店名",
    "商品名",
    "数量",
    "単価",
    "明細金額",
  ]);

  // レシートごとの明細
  monthlyReceipts
    .sort((a, b) => a.purchaseDate.localeCompare(b.purchaseDate))
    .forEach((receipt) => {
      const category =
        categories.find((item) => item.id === receipt.categoryId)?.name ??
        "不明";

      let subtotal = 0;

      receipt.items.forEach((item) => {
        const itemSubtotal = item.subtotal;
        subtotal += itemSubtotal;

        rows.push([
          receipt.purchaseDate,
          category,
          receipt.storeName,
          item.itemName,
          item.quantity,
          item.unitPrice,
          itemSubtotal,
        ]);
      });

      // 明細小計
      rows.push(["", "", "", "", "", "明細小計", subtotal]);

      // レシート合計
      rows.push(["", "", "", "", "", "レシート合計", receipt.totalAmount]);

      // 差額
      rows.push(["", "", "", "", "", "差額", receipt.totalAmount - subtotal]);

      // 空行
      rows.push([]);
    });

  // ワークシート作成
  const worksheet = XLSX.utils.aoa_to_sheet(rows);

  // 列幅設定
  worksheet["!cols"] = [
    { wch: 14 },
    { wch: 14 },
    { wch: 20 },
    { wch: 24 },
    { wch: 8 },
    { wch: 12 },
    { wch: 14 },
  ];

  // タイトル結合
  worksheet["!merges"] = [
    {
      s: { r: 0, c: 0 },
      e: { r: 0, c: 6 },
    },
    {
      s: { r: 1, c: 0 },
      e: { r: 1, c: 6 },
    },
  ];

  // スタイル設定
  const range = XLSX.utils.decode_range(worksheet["!ref"]!);

  for (let row = range.s.r; row <= range.e.r; row++) {
    for (let col = range.s.c; col <= range.e.c; col++) {
      const address = XLSX.utils.encode_cell({ r: row, c: col });

      if (!worksheet[address]) {
        worksheet[address] = { v: "" };
      }

      worksheet[address].s = {
        font: {
          name: "Yu Gothic",
          sz: 10,
        },
        alignment: {
          vertical: "center",
        },
        border: {
          bottom: {
            style: "thin",
            color: { rgb: "D9E2F3" },
          },
        },
      };
    }
  }

  // タイトル
  worksheet["A1"].s = {
    font: {
      name: "Yu Gothic",
      bold: true,
      sz: 16,
      color: { rgb: "FFFFFF" },
    },
    fill: {
      fgColor: { rgb: "1F4E78" },
    },
    alignment: {
      horizontal: "center",
      vertical: "center",
    },
  };

  // 年月
  worksheet["A2"].s = {
    font: {
      name: "Yu Gothic",
      bold: true,
      sz: 12,
    },
    alignment: {
      horizontal: "left",
    },
  };

  // 明細ヘッダー行
  const headerRow = 5;

  for (let col = 0; col < 7; col++) {
    const address = XLSX.utils.encode_cell({
      r: headerRow,
      c: col,
    });

    worksheet[address].s = {
      font: {
        bold: true,
        color: { rgb: "FFFFFF" },
      },
      fill: {
        fgColor: { rgb: "4472C4" },
      },
      alignment: {
        horizontal: "center",
        vertical: "center",
      },
      border: {
        bottom: {
          style: "medium",
          color: { rgb: "1F4E78" },
        },
      },
    };
  }

  // 金額列の書式設定
  for (let row = headerRow + 1; row <= range.e.r; row++) {
    const amountCell = worksheet[`G${row + 1}`];

    if (amountCell && typeof amountCell.v === "number") {
      amountCell.z = "#,##0";
      amountCell.s = {
        alignment: {
          horizontal: "right",
        },
        numFmt: "#,##0",
      };
    }

    const unitPriceCell = worksheet[`F${row + 1}`];

    if (unitPriceCell && typeof unitPriceCell.v === "number") {
      unitPriceCell.z = "#,##0";
    }
  }

  // Excelブック作成
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "支出明細");

  // ファイル出力
  XLSX.writeFile(workbook, `家計簿_${selectedMonth}.xlsx`);
}
