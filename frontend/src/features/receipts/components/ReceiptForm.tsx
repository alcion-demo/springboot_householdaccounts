import { useState } from "react";
import type { Category } from "../../../services/categoriesApi";
import type {
  ReceiptRequest,
  ReceiptResponse,
} from "../../../services/receiptsApi";
import ReceiptBasicInfo from "./ReceiptBasicInfo";
import ReceiptItemTable from "./ReceiptItemTable";
import ReceiptAmountSummary from "./ReceiptAmountSummary";

type ReceiptFormProps = {
  formId: string;
  purchaseDate: string;
  categories: Category[];
  initialCategoryId: number;
  initialValues?: ReceiptResponse;
  title?: string;
  onSubmit: (request: ReceiptRequest) => Promise<void>;
};

type ReceiptItem = {
  itemName: string;
  quantity: string;
  unitPrice: string;
};

type ReceiptItemErrors = {
  itemName?: string;
  quantity?: string;
  unitPrice?: string;
};

function ReceiptForm({
  formId,
  purchaseDate,
  initialCategoryId,
  initialValues,
  title = "レシート登録",
  onSubmit,
}: ReceiptFormProps) {
  const [categoryId] = useState(initialCategoryId);

  const [storeName, setStoreName] = useState(initialValues?.storeName ?? "");

  const [totalAmount, setTotalAmount] = useState(
    initialValues ? String(initialValues.totalAmount) : "",
  );

  const [memo, setMemo] = useState(initialValues?.memo ?? "");

  const [items, setItems] = useState<ReceiptItem[]>(
    initialValues && initialValues.items.length > 0
      ? initialValues.items.map((item) => ({
          itemName: item.itemName,
          quantity: String(item.quantity),
          unitPrice: String(item.unitPrice),
        }))
      : [{ itemName: "", quantity: "1", unitPrice: "" }],
  );
  const [itemErrors, setItemErrors] = useState<ReceiptItemErrors[]>([]);
  const [totalAmountError, setTotalAmountError] = useState("");
  const [itemsError, setItemsError] = useState("");
  const [error, setError] = useState("");

  const subtotal = items.reduce(
    (total, item) =>
      total + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
    0,
  );

  const difference = totalAmount === "" ? null : Number(totalAmount) - subtotal;

  const validateItems = () => {
    const newErrors = items.map((item) => {
      const errors: ReceiptItemErrors = {};

      if (!item.itemName.trim()) {
        errors.itemName = "商品名を入力してください。";
      }

      if (
        !item.quantity.trim() ||
        !Number.isFinite(Number(item.quantity)) ||
        Number(item.quantity) <= 0
      ) {
        errors.quantity = "数量は1以上で入力してください。";
      }

      if (
        !item.unitPrice.trim() ||
        !Number.isFinite(Number(item.unitPrice)) ||
        Number(item.unitPrice) < 1
      ) {
        errors.unitPrice = "単価は1以上で入力してください。";
      }

      return errors;
    });

    setItemErrors(newErrors);

    return newErrors.every((error) => Object.keys(error).length === 0);
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setTotalAmountError("");
    setItemsError("");

    // ① レシート合計金額チェック
    const isTotalAmountInvalid =
      totalAmount.trim() === "" ||
      !Number.isFinite(Number(totalAmount)) ||
      Number(totalAmount) < 1;

    if (isTotalAmountInvalid) {
      setTotalAmountError("レシート合計金額を1以上で入力してください。");
    }

    // ② 明細件数チェック
    const hasValidItem = items.some(
      (item) =>
        item.itemName.trim() !== "" &&
        item.quantity.trim() !== "" &&
        item.unitPrice.trim() !== "",
    );

    const isItemsEmpty = !hasValidItem;

    if (isItemsEmpty) {
      setItemsError("購入明細を1件以上登録してください。");
    }

    // ③ 明細項目チェック
    const isItemsValid = validateItems();

    // ④ エラーがあれば登録しない
    if (isTotalAmountInvalid || isItemsEmpty || !isItemsValid) {
      return;
    }

    // ⑤ 全チェック正常なら登録
    try {
      await onSubmit({
        categoryId,
        purchaseDate,
        storeName: storeName.trim(),
        totalAmount: Number(totalAmount),
        memo,
        items: items.map((item) => ({
          itemName: item.itemName.trim(),
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
        })),
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "登録に失敗しました。");
    }
  };

  const clearItemError = (
    index: number,
    field: keyof ReceiptItem,
    value: string,
  ) => {
    let hasError = false;

    if (field === "itemName") {
      hasError = value.trim() === "";
    }

    if (field === "quantity") {
      hasError =
        value.trim() === "" ||
        !Number.isFinite(Number(value)) ||
        Number(value) <= 0;
    }

    if (field === "unitPrice") {
      hasError =
        value.trim() === "" ||
        !Number.isFinite(Number(value)) ||
        Number(value) < 1;
    }

    setItemErrors((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: hasError
                ? item[field] ||
                  (field === "itemName"
                    ? "商品名を入力してください。"
                    : field === "quantity"
                      ? "数量は1以上で入力してください。"
                      : "単価は1以上で入力してください。")
                : undefined,
            }
          : item,
      ),
    );
  };

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800"
    >
      <h2 className="text-xl font-bold">{title}</h2>

      {itemsError && (
        <div className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-500/10">
          {itemsError}
        </div>
      )}

      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        購入した商品と金額を入力してください。
      </p>

      {error && (
        <p className="mt-4 rounded-lg bg-red-100 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* 購入日・レシート基本情報 */}
      <ReceiptBasicInfo
        purchaseDate={purchaseDate}
        storeName={storeName}
        totalAmount={totalAmount}
        memo={memo}
        totalAmountError={totalAmountError}
        onStoreNameChange={setStoreName}
        onTotalAmountChange={setTotalAmount}
        onMemoChange={setMemo}
      />

      <ReceiptItemTable
        items={items}
        errors={itemErrors}
        itemsError={itemsError}
        onItemsChange={setItems}
        onItemsErrorClear={() => setItemsError("")}
        onFieldChange={clearItemError}
      />

      {/* 金額の確認 */}
      <ReceiptAmountSummary
        subtotal={subtotal}
        totalAmount={totalAmount}
        difference={difference}
      />
    </form>
  );
}

export default ReceiptForm;
