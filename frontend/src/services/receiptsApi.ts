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

export async function fetchReceipts(
  authHeader: string,
): Promise<ReceiptResponse[]> {
  const response = await fetch("/api/receipts", {
    headers: {
      Authorization: authHeader,
    },
  });

  if (!response.ok) {
    throw new Error(`レシート取得失敗: ${response.status}`);
  }

  return response.json();
}

export async function createReceipt(
  request: ReceiptRequest,
  authHeader: string,
): Promise<ReceiptResponse> {
  const response = await fetch("/api/receipts", {
    method: "POST",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`レシート登録失敗: ${response.status}`);
  }

  return response.json();
}

export async function deleteReceipt(
  id: number,
  authHeader: string,
): Promise<void> {
  const response = await fetch(`/api/receipts/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: authHeader,
    },
  });

  if (!response.ok) {
    throw new Error(`レシート削除失敗: ${response.status}`);
  }
}

export async function fetchReceiptById(
  id: number,
  authHeader: string,
): Promise<ReceiptResponse> {
  const response = await fetch(`/api/receipts/${id}`, {
    headers: {
      Authorization: authHeader,
    },
  });

  if (!response.ok) {
    throw new Error(`レシート取得失敗: ${response.status}`);
  }

  return response.json();
}

export async function updateReceipt(
  id: number,
  request: ReceiptRequest,
  authHeader: string,
): Promise<ReceiptResponse> {
  const response = await fetch(`/api/receipts/${id}`, {
    method: "PUT",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`レシート更新失敗: ${response.status}`);
  }

  return response.json();
}
