"use client";
import { useState } from "react";
import Link from "next/link";
import { searchTransaction, SearchResponse } from "@/src/api/transactions";

export default function Dashboard() {
  const [useBinary, setUseBinary] = useState(true);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
  if (!query) return;
  try {
    setLoading(true);
    setError("");
    const method = useBinary ? "binary" : "linear";
    console.log("Metode:", method, "| URL:", `http://localhost:8080/${method}/${query}`);
    const res = await searchTransaction(method, Number(query));
    console.log("HASIL API:", res);
    setResult(res);
  } catch (e) {
    setResult(null);
    setError((e as Error).message);
  } finally {
    setLoading(false);
  }
};

  const money = (n?: number) => (n == null ? "-" : "$" + n.toFixed(2));
  const formatTime = (us: number) => {
  if (us < 1) return `${(us * 1000).toFixed(0)} ns`;
  if (us < 1000) return `${us.toFixed(2)} µs`;
  return `${(us / 1000).toFixed(2)} ms`;
  };
  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 bg-[#F3D2AF] px-6 py-10">
        <h1 className="text-3xl font-bold leading-tight text-[#4A2523]">
          Maven
          <br />
          Roaster
        </h1>
        <button className="mt-12 w-full rounded-full bg-[#4A2523] px-4 py-2 text-left text-xs text-white">
          Dashboard
        </button>
        <Link
        href = "/adr"
        >
        <button className="mt-4 w-full rounded-full bg-[#4A2523] px-4 py-2 text-left text-xs text-white" >
          Mini ADR
        </button>
        </Link>
      </aside>

      {/* Main */}
      <main className="flex flex-1 flex-col overflow-y-auto p-10">
        <h2 className="mb-6 mt-6 text-2xl font-bold text-[#4A2523]">
          Good Morning, Friends
        </h2>

        <section className="flex-1 rounded-md border-t border-[#4A2523]/20 bg-[#FFF6EE] p-10">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <div className="flex flex-1 items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-700">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full bg-transparent text-black text-sm outline-none"
              />
            </div>
            <button
              onClick={handleSearch}
              className="rounded-full bg-[#4A2523] px-5 py-2 text-xs text-white"
            >
              {loading ? "..." : "Search"}
            </button>
          </div>

          {/* Info + toggle */}
          <div className="mx-auto mt-2 flex max-w-2xl items-center justify-between">
            <p className="text-xs text-gray-700">
                {result ? (
                  <>
                    <span className="font-semibold text-[#4A2523]">
                      {useBinary ? "Binary" : "Linear"} Search
                    </span>{" "}
                    menemukan Transaction #{result.data.transaction_id} dalam{" "}
                    <span className="font-semibold text-[#4A2523]">
                      {formatTime(result.running_time)}
                    </span>
                  </>
                ) : (
                  error
                )}
              </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4A2523]">
              <span>Binary</span>
              <button
                onClick={() => setUseBinary((v) => !v)}
                aria-label="Toggle search method"
                className="relative h-5 w-10 rounded-full bg-[#4A2523]"
              >
                <span
                  className={`absolute top-0.5 h-4 w-4 rounded-full bg-gray-200 transition-all ${
                    useBinary ? "left-0.5" : "left-5.5"
                  }`}
                />
              </button>
              <span>Linear</span>
            </div>
          </div>

          {/* Result card */}
          {result && (
            <div className="mx-auto mt-6 max-w-2xl">
              <div className="overflow-hidden rounded-2xl bg-[#007A12] text-white">
                <div className="flex items-start justify-between px-5 pt-4">
                  <div>
                    <p className="text-sm font-bold">
                      Transaction No. {result.data.transaction_id}
                    </p>
                    <p className="text-[10px] text-white/80">
                      {result.data.transaction_date} • {result.data.transaction_time}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10px]">
                    {result.data.store_location}, Store ID #{result.data.store_id}
                  </span>
                </div>

                <div className="mx-5 mt-3 border-t border-white/30" />

                <div className="grid grid-cols-3 gap-y-4 px-5 py-4">
                  <div>
                    <p className="text-xs text-white/70">Product ID</p>
                    <p className="text-sm font-bold">{result.data.product_id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Category</p>
                    <p className="text-sm font-bold">{result.data.product_category}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Type</p>
                    <p className="text-sm font-bold">{result.data.product_type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Price</p>
                    <p className="text-sm font-bold">{money(result.data.unit_price)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Qty</p>
                    <p className="text-sm font-bold">{result.data.transaction_qty}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Detail</p>
                    <p className="text-sm font-bold">{result.data.product_detail}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}