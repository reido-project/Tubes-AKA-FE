type BreakEven = { n: number; sortCost: string; saving: string; k: string };

const breakEven: BreakEven[] = [
  { n: 100, sortCost: "±664", saving: "±44,9", k: "≈ 15 pencarian" },
  { n: 1000, sortCost: "±9.966", saving: "±491,5", k: "≈ 21 pencarian" },
  { n: 100000, sortCost: "±1.660.964", saving: "±49.985", k: "≈ 34 pencarian" },
];

const measured = [
  { n: 100, linear: "1,19", binary: "0,39" },
  { n: 1000, linear: "8,15", binary: "0,455" },
  { n: 10000, linear: "87,45", binary: "0,64" },
  { n: 100000, linear: "574,26", binary: "0,816" },
];

const linearWhen = [
  "Data kecil (ratusan elemen), selisih waktunya tidak terasa.",
  "Pencarian hanya dilakukan sekali atau beberapa kali (di bawah break-even).",
  "Data belum terurut dan sering berubah, sehingga menjaga urutan mahal.",
  "Kode ingin tetap sederhana tanpa syarat tambahan.",
];

const binaryWhen = [
  "Data sudah terurut. Biaya sorting nol, jadi Binary Search selalu menang.",
  "Data besar dan pencarian dilakukan berulang kali (di atas break-even).",
  "Data relatif statis: urutkan sekali, cari berkali-kali.",
];

export default function AdrLinearBinary() {
  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1B2B27]">
      <main className="mx-auto max-w-3xl space-y-6 p-8">
        <header className="rounded-2xl bg-[#1F3A33] p-6 text-white">
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full bg-[#D9531E] px-3 py-1">ADR-001</span>
            <span className="rounded-full bg-[#2F7D4F] px-3 py-1">Accepted</span>
          </div>
          <h1 className="mt-3 text-xl font-bold">
            Linear Search vs Binary Search untuk pencarian transaction_id
          </h1>
          <p className="mt-1 text-sm text-white/75">
            Studi kasus data transaksi kedai kopi Maven Roasters (±149.000 baris)
          </p>
        </header>

        <section className="rounded-2xl bg-white p-6 text-sm leading-relaxed">
          <h2 className="text-base font-bold">Konteks</h2>
          <p className="mt-2">
            Pemilik kedai perlu menemukan satu transaksi berdasarkan transaction_id
            saat ada komplain atau audit, dan pencarian ini terjadi berulang kali.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <b>Linear Search</b> bisa dipakai di data apa pun. Best case O(1),
              average dan worst case O(n).
            </li>
            <li>
              <b>Binary Search</b> hanya valid pada data terurut. Best case O(1),
              average dan worst case O(log n).
            </li>
            <li>
              Jika data belum terurut, Binary Search butuh sorting di depan
              sebesar O(n log n) (misalnya Merge Sort). Biaya ini hanya dibayar
              sekali.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-6 text-sm">
          <h2 className="text-base font-bold">Hasil pengukuran (µs)</h2>
          <table className="mt-3 w-full text-left">
            <thead>
              <tr className="border-b border-[#1F3A33]/20">
                <th className="py-1 font-semibold">n</th>
                <th className="py-1 font-semibold">Linear</th>
                <th className="py-1 font-semibold">Binary</th>
              </tr>
            </thead>
            <tbody>
              {measured.map((r) => (
                <tr key={r.n} className="border-b border-[#1F3A33]/10">
                  <td className="py-1">{r.n.toLocaleString("id-ID")}</td>
                  <td className="py-1">{r.linear}</td>
                  <td className="py-1">{r.binary}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2">
            Pada n = 100 keduanya berdekatan, tetapi pada n = 100.000 Binary
            Search sekitar 700x lebih cepat.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-6 text-sm">
          <h2 className="text-base font-bold">Biaya sorting (break-even)</h2>
          <p className="mt-2">
            Sorting sepadan jika jumlah pencarian k memenuhi
            k &gt; C_sort / (C_linear_avg − C_binary_avg), dengan
            C_sort = n log₂ n, C_linear_avg = (n+1)/2,
            C_binary_avg = log₂ n − 1, dan Cop dianggap sama.
          </p>
          <table className="mt-3 w-full text-left">
            <thead>
              <tr className="border-b border-[#1F3A33]/20">
                <th className="py-1 font-semibold">n</th>
                <th className="py-1 font-semibold">Biaya sorting</th>
                <th className="py-1 font-semibold">Hemat per pencarian</th>
                <th className="py-1 font-semibold">Break-even</th>
              </tr>
            </thead>
            <tbody>
              {breakEven.map((r) => (
                <tr key={r.n} className="border-b border-[#1F3A33]/10">
                  <td className="py-1">{r.n.toLocaleString("id-ID")}</td>
                  <td className="py-1">{r.sortCost}</td>
                  <td className="py-1">{r.saving}</td>
                  <td className="py-1">{r.k}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2">
            Break-even tumbuh sangat lambat terhadap n (sekitar 2 log₂ n), jadi
            pada data besar pun sorting sudah balik modal setelah puluhan
            pencarian.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-6 text-sm">
          <h2 className="text-base font-bold">Keputusan</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-semibold">Pakai Linear Search bila</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {linearWhen.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Pakai Binary Search bila</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {binaryWhen.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 rounded-lg bg-[#F6F3EC] p-3 font-semibold">
            Karena transaction_id bertambah seiring waktu dan data sudah
            terurut, Binary Search dipilih sebagai default.
          </p>
        </section>

        <section className="grid gap-4 text-sm md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6">
            <h2 className="text-base font-bold text-[#2F7D4F]">
              Konsekuensi positif
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Waktu pencarian hampir datar (±0,4 sampai 0,8 µs) saat n
                membesar.
              </li>
              <li>Skalabel: n naik 100x hanya menambah sekitar 7 langkah.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <h2 className="text-base font-bold text-[#C0392B]">
              Konsekuensi negatif
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Data wajib tetap terurut. Menyisipkan data baru butuh O(n).</li>
              <li>Ada biaya sorting O(n log n) jika data belum terurut.</li>
              <li>
                Rekursi punya overhead, jadi pada n sangat kecil keunggulannya
                tipis.
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}