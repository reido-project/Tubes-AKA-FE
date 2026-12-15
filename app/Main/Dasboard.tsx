"use client";
import { useState } from "react";
import Link from "next/link";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { searchTransaction, SearchResponse } from "@/src/api/transactions";

interface ChartPoint {
    id: number;
    binary?: number;
    linear?: number;
}

export default function Dashboard() {
    const [query, setQuery] = useState("");
    const [result, setResult] = useState<SearchResponse | null>(null);
    const [times, setTimes] = useState<{ binary: number; linear: number } | null>(null);
    const [points, setPoints] = useState<ChartPoint[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async () => {
        if (!query) return;
        const id = Number(query);
        if (Number.isNaN(id)) {
            setError("ID harus berupa angka");
            return;
        }

        try {
            setLoading(true);
            setError("");

            // Sequential (bukan Promise.all) supaya running time tidak saling ganggu
            const binaryRes = await searchTransaction("binary", id);
            const linearRes = await searchTransaction("linear", id);
            console.log("HASIL API:", { binaryRes, linearRes });

            setResult(binaryRes);
            setTimes({
                binary: binaryRes.running_time,
                linear: linearRes.running_time,
            });

            // Tambah/update titik di chart, data lama tetap ada sampai page di-refresh
            setPoints((prev) => {
                const map = new Map(prev.map((p) => [p.id, p]));
                map.set(id, {
                    id,
                    binary: binaryRes.running_time,
                    linear: linearRes.running_time,
                });
                return [...map.values()].sort((a, b) => a.id - b.id);
            });
        } catch (e) {
            setResult(null);
            setTimes(null);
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
                <Link href="/adr">
                    <button className="mt-4 w-full rounded-full bg-[#4A2523] px-4 py-2 text-left text-xs text-white">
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
                            disabled={loading}
                            className="rounded-full bg-[#4A2523] px-5 py-2 text-xs text-white disabled:opacity-60"
                        >
                            {loading ? "..." : "Search"}
                        </button>
                    </div>

                    {/* Info */}
                    <div className="mx-auto mt-2 max-w-2xl">
                        <p className="text-xs text-gray-700">
                            {times ? (
                                <>
                                    Binary finished in{" "}
                                    <span className="font-semibold text-orange-600">{times.binary} μs</span>
                                    {" • "}
                                    Linear finished in{" "}
                                    <span className="font-semibold text-red-600">{times.linear} μs</span>
                                </>
                            ) : (
                                error
                            )}
                        </p>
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

                    {/* Line chart */}
                    {points.length > 0 && (
                        <div className="mx-auto mt-6 max-w-2xl rounded-2xl bg-white p-4">
                            <p className="mb-2 text-sm font-bold text-[#4A2523]">
                                Running Time: Binary vs Linear
                            </p>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart
                                    data={points}
                                    margin={{ top: 10, right: 20, left: 10, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis
                                        type="number"
                                        dataKey="id"
                                        domain={["dataMin", "dataMax"]}
                                        allowDecimals={false}
                                        label={{ value: "Data size (ID)", position: "insideBottom", offset: -10 }}
                                    />
                                    <YAxis
                                        label={{ value: "Running time (µs)", angle: -90, position: "insideLeft" }}
                                    />
                                    <Tooltip
                                        formatter={(v) => formatTime(Number(v))}
                                        labelFormatter={(l) => `ID ${l}`}
                                    />
                                    <Legend verticalAlign="top" />
                                    <Line
                                        type="monotone"
                                        dataKey="binary"
                                        name="Binary"
                                        stroke="#F97316"
                                        strokeWidth={2}
                                        dot={{ r: 4 }}
                                        isAnimationActive={false}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="linear"
                                        name="Linear"
                                        stroke="#DC2626"
                                        strokeWidth={2}
                                        dot={{ r: 4 }}
                                        isAnimationActive={false}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
