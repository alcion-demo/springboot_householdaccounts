export type ReceiptItemRequest = {
  itemName: string;
  quantity: number;
  unitPrice: number;
};

export type ReceiptRequest = {
  categoryId: number;
  purchaseDate: string;
  storeName: string;
  totalAmount: number;
  memo: string;
  items: ReceiptItemRequest[];
};

export type ReceiptItemResponse = {
  id: number;
  itemName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

export type ReceiptResponse = {
  id: number;
  userId: number;
  categoryId: number;
  purchaseDate: string;
  storeName: string;
  totalAmount: number;
  memo: string;
  items: ReceiptItemResponse[];
};

const basicAuth = "Basic " + btoa("test@example.com:temporary-password");

const authHeaders = {
  Authorization: basicAuth,
};

export async function fetchReceipts(): Promise<ReceiptResponse[]> {
  const response = await fetch("/api/receipts", {
    headers: authHeaders,
  });

  if (!response.ok) {
    throw new Error(`レシート取得失敗: ${response.status}`);
  }

  return response.json();
}

export async function createReceipt(
  request: ReceiptRequest,
): Promise<ReceiptResponse> {
  const response = await fetch("/api/receipts", {
    method: "POST",
    headers: {
      ...authHeaders,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`レシート登録失敗: ${response.status}`);
  }

  return response.json();
}

export async function deleteReceipt(id: number): Promise<void> {
  const response = await fetch(`/api/receipts/${id}`, {
    method: "DELETE",
    headers: authHeaders,
  });

  if (!response.ok) {
    throw new Error(`レシート削除失敗: ${response.status}`);
  }
}

// レシート1件取得
export async function fetchReceiptById(id: number): Promise<ReceiptResponse> {
  const response = await fetch(`/api/receipts/${id}`, {
    headers: authHeaders,
  });

  if (!response.ok) {
    throw new Error(`レシート取得失敗: ${response.status}`);
  }

  return response.json();
}

// レシート更新
export async function updateReceipt(
  id: number,
  request: ReceiptRequest,
): Promise<ReceiptResponse> {
  const response = await fetch(`/api/receipts/${id}`, {
    method: "PUT",
    headers: {
      ...authHeaders,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`レシート更新失敗: ${response.status}`);
  }

  return response.json();
}
