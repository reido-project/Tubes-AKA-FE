const BASE_URL = "http://localhost:8080";
export interface Transaction {
  transaction_id: number;
  transaction_date: string;
  transaction_time: string;
  transaction_qty: number;
  store_id: number;
  store_location: string;
  product_id: number;
  unit_price: number;
  product_category: string;
  product_type: string;
  product_detail: string;
}

export interface SearchResponse {
  data: Transaction;
  total: number;
  running_time: number;
}

interface ApiEnvelope {
  success: boolean;
  data: SearchResponse;
}

export async function searchTransaction(
  method: "binary" | "linear",
  id: number
): Promise<SearchResponse> {
  const res = await fetch(`${BASE_URL}/${method}/${id}`);
  if (!res.ok) {
    throw new Error(`Request gagal: ${res.status}`);
  }
  const json: ApiEnvelope = await res.json();
  if (!json.success) {
    throw new Error("Data tidak ditemukan");
  }
  return json.data;
}