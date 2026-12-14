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

type ReceiptItemTableProps = {
  items: ReceiptItem[];
  onItemsChange: (items: ReceiptItem[]) => void;
  errors: ReceiptItemErrors[];
  itemsError: string;
  onItemsErrorClear: () => void;
  onFieldChange: (
    index: number,
    field: keyof ReceiptItem,
    value: string,
  ) => void;
};

function ReceiptItemTable({
  items,
  errors,
  onItemsChange,
  onItemsErrorClear,
  onFieldChange,
}: ReceiptItemTableProps) {
  const updateItem = (
    index: number,
    field: keyof ReceiptItem,
    value: string,
  ) => {
    onItemsChange(
      items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );

    // 明細件数エラーは項目入力では消さない
    // 個別エラーは入力した項目だけ消す
    onFieldChange(index, field, value);
  };

  const addItem = () => {
    onItemsErrorClear();
    onItemsChange([...items, { itemName: "", quantity: "", unitPrice: "" }]);
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);

    onItemsChange(newItems);
    onItemsErrorClear();
  };

  const getInputClass = (hasError: boolean) =>
    `w-full min-w-0 rounded-lg border ${
      hasError ? "border-red-500" : "border-gray-200 dark:border-gray-700"
    } bg-white px-2 py-2 text-sm outline-none focus:border-blue-500 dark:bg-gray-900`;

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">購入明細</h3>

        <button
          type="button"
          onClick={addItem}
          className="rounded-lg border border-blue-500 px-3 py-2 text-sm font-medium text-blue-500 transition hover:bg-blue-50 dark:hover:bg-blue-500/10"
        >
          ＋ 明細を追加
        </button>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
        <table className="w-full min-w-[700px] table-fixed border-collapse text-sm">
          <colgroup>
            <col className="w-[8%]" />
            <col className="w-[30%]" />
            <col className="w-[12%]" />
            <col className="w-[18%]" />
            <col className="w-[17%]" />
            <col className="w-[15%]" />
          </colgroup>

          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="px-2 py-3 text-left font-medium">No.</th>
              <th className="px-2 py-3 text-left font-medium">商品名</th>
              <th className="px-2 py-3 text-left font-medium">数量</th>
              <th className="px-2 py-3 text-left font-medium">単価（円）</th>
              <th className="px-2 py-3 text-left font-medium">小計（円）</th>
              <th className="px-2 py-3 text-center font-medium">操作</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, index) => {
              const itemError = errors[index] ?? {};

              return (
                <tr
                  key={index}
                  className="border-b border-gray-200 last:border-b-0 dark:border-gray-700"
                >
                  <td className="px-2 py-4 text-gray-500">{index + 1}</td>

                  <td className="px-2 py-3 align-top">
                    <input
                      value={item.itemName}
                      onChange={(e) =>
                        updateItem(index, "itemName", e.target.value)
                      }
                      placeholder="商品名"
                      className={getInputClass(!!itemError.itemName)}
                    />
                    {itemError.itemName && (
                      <p className={errorClass}>{itemError.itemName}</p>
                    )}
                  </td>

                  <td className="px-2 py-3 align-top">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", e.target.value)
                      }
                      className={getInputClass(!!itemError.quantity)}
                    />
                    {itemError.quantity && (
                      <p className={errorClass}>{itemError.quantity}</p>
                    )}
                  </td>

                  <td className="px-2 py-3 align-top">
                    <input
                      type="number"
                      min="1"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(index, "unitPrice", e.target.value)
                      }
                      className={getInputClass(!!itemError.unitPrice)}
                    />
                    {itemError.unitPrice && (
                      <p className={errorClass}>{itemError.unitPrice}</p>
                    )}
                  </td>

                  <td className="px-2 py-3 font-medium">
                    {(
                      (Number(item.quantity) || 0) *
                      (Number(item.unitPrice) || 0)
                    ).toLocaleString("ja-JP")}
                  </td>

                  <td className="px-2 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="rounded-md border border-red-200 px-2 py-1 text-sm text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30 dark:border-red-900"
                    >
                      削除
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReceiptItemTable;
