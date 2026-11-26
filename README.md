# Optimasi Pencarian Transaksi pada Aplikasi Point-of-Sale Kedai Kopi Menggunakan Algoritma Linear Search (Iteratif) dan Binary Search (Rekursif)
 
---

## 1. Deskripsi Studi Kasus

### 1.1 Latar Belakang

Aplikasi *Point-of-Sale* (POS) kedai kopi mencatat setiap penjualan sebagai satu data transaksi. Studi kasus ini memakai dataset **Coffee Shop Sales** dari Maven Roasters, jaringan kedai kopi fiktif di New York City.

| Karakteristik | Keterangan |
|---|---|
| Jumlah data | 149.116 transaksi (±149.000) |
| Periode | 1 Januari – 30 Juni 2023 |
| Lokasi toko | Astoria, Hell's Kitchen, Lower Manhattan |
| Kunci pencarian | `transaction_id` (unik per transaksi) |
| Kolom pendukung | `transaction_date`, `store_location` |

### 1.2 Permasalahan

> *"Sebagai pemilik kedai kopi, saya ingin mencari transaksi berdasarkan `transaction_id` dari ±149.000 transaksi, sehingga saya bisa cepat menelusuri detail sebuah transaksi saat ada komplain pelanggan."*

Saat pelanggan mengajukan komplain, pemilik kedai perlu segera menemukan transaksi terkait untuk memastikan kapan dan di cabang mana transaksi tersebut terjadi. Penelusuran manual pada ratusan ribu baris data jelas tidak praktis. Pencarian otomatis pun perlu memakai algoritma yang tepat, karena pemeriksaan satu per satu bisa memerlukan hingga **149.116 perbandingan** untuk satu kali pencarian.

**Rumusan masalah:**

1. Bagaimana menemukan sebuah transaksi berdasarkan `transaction_id` secara cepat dan akurat?
2. Bagaimana perbandingan jumlah langkah dan waktu eksekusi Linear Search dengan Binary Search pada berbagai ukuran data?
3. Kapan biaya pengurutan data untuk Binary Search sepadan dengan kecepatan pencarian yang diperoleh?
### 1.3 Kebutuhan Sistem

- Mengimpor dataset dengan minimal kolom `transaction_id`, `transaction_date`, dan `store_location`.
- Menyediakan pencarian berdasarkan `transaction_id`, dengan pilihan algoritma melalui *dropdown* atau *toggle*.
- Mengimplementasikan kedua algoritma secara mandiri, tanpa fungsi pencarian bawaan bahasa pemrograman.
- Mengurutkan data berdasarkan `transaction_id` sebelum Binary Search dijalankan.
- Menampilkan jumlah langkah/perbandingan pada setiap pencarian.
- Menerapkan **Strategy Pattern**, sehingga kedua algoritma dapat ditukar lewat satu *interface* yang sama tanpa mengubah kode pemanggil.
### 1.4 Ruang Lingkup Pengujian

Pengujian bertujuan menganalisis efisiensi kedua algoritma, baik secara teoretis (kelas kompleksitas waktu) maupun empiris (*running time* program).

| Aspek | Cakupan |
|---|---|
| Ukuran masukan (n) | 100, 1.000, 5.000, 10.000, 50.000, 100.000 |
| Sumber data | *Sampling* dari dataset Coffee Shop Sales |
| Skenario | *Best case*, *average case*, *worst case* |
| Metrik | Waktu eksekusi dan jumlah perbandingan |
| Penyajian | Grafik waktu eksekusi terhadap ukuran data |
| Analisis | Penentuan kelas kompleksitas waktu masing-masing algoritma berdasarkan analisis teoretis dan pola hasil pengujian |
 
---

## 2. Deskripsi Algoritma

### 2.1 Linear Search (Iteratif)

#### Konsep

Linear Search memeriksa data **satu per satu** dari elemen pertama sampai `transaction_id` yang dicari ditemukan atau seluruh data habis diperiksa. Data **tidak perlu terurut**.

#### Langkah Kerja

1. Mulai dari indeks pertama.
2. Bandingkan `transaction_id` pada indeks tersebut dengan target.
3. Jika sama, kembalikan data transaksi.
4. Jika berbeda, lanjutkan ke indeks berikutnya.
5. Jika seluruh data sudah diperiksa, laporkan bahwa transaksi tidak ditemukan.
#### Pseudocode

```text
function linearSearch(data, target):
    steps = 0
    for i from 0 to length(data) - 1:
        steps = steps + 1
        if data[i].transaction_id == target:
            return (data[i], steps)
    return (NOT_FOUND, steps)
```

#### Kompleksitas

| Kasus | Kondisi | Waktu |
|---|---|---|
| *Best case* | Target berada di posisi pertama | O(1) |
| *Average case* | Target berada di posisi acak, rata-rata sekitar n/2 perbandingan | O(n) |
| *Worst case* | Target di posisi terakhir atau tidak ada | O(n) |

**Kompleksitas ruang:** O(1)

#### Relevansi dengan Studi Kasus

- **Langsung bisa dipakai** pada data mentah hasil impor, tanpa biaya pengurutan.
- **Tahan terhadap data tidak terurut**, misalnya gabungan data dari beberapa cabang.
- **Cukup untuk data kecil atau pencarian yang jarang**, ketika selisih waktunya hampir tidak terasa.
- **Menjadi pembanding dasar (*baseline*)** untuk mengukur peningkatan efisiensi Binary Search.
- **Kelemahannya**, jumlah perbandingan tumbuh sebanding dengan jumlah transaksi.
---

### 2.2 Binary Search (Rekursif)

#### Konsep

Binary Search menerapkan strategi ***divide and conquer*** (sering juga disebut *decrease and conquer*). Algoritma membandingkan target dengan elemen **tengah**, lalu membuang separuh data yang tidak mungkin memuat target. Proses ini diulang secara rekursif. Syaratnya, data **harus terurut** berdasarkan `transaction_id`.

#### Langkah Kerja

1. Tentukan batas bawah (`low`) dan batas atas (`high`).
2. Jika `low > high`, transaksi tidak ditemukan (*base case*).
3. Hitung indeks tengah (`mid`).
4. Jika `transaction_id` di `mid` sama dengan target, kembalikan data transaksi (*base case*).
5. Jika target lebih kecil, cari secara rekursif di separuh kiri.
6. Jika target lebih besar, cari secara rekursif di separuh kanan.
#### Pseudocode

```text
function binarySearch(data, target, low, high, steps = 0):
    if low > high:
        return (NOT_FOUND, steps)
 
    mid = low + (high - low) div 2
    steps = steps + 1          // satu langkah = satu elemen tengah diperiksa
 
    if data[mid].transaction_id == target:
        return (data[mid], steps)
    else if target < data[mid].transaction_id:
        return binarySearch(data, target, low, mid - 1, steps)
    else:
        return binarySearch(data, target, mid + 1, high, steps)
```

#### Kompleksitas

| Kasus | Kondisi | Waktu |
|---|---|---|
| *Best case* | Target tepat di tengah pada pemeriksaan pertama | O(1) |
| *Average case* | Target berada di posisi acak | O(log n) |
| *Worst case* | Target ditemukan pada level rekursi terdalam atau tidak ada | O(log n) |

**Kompleksitas ruang:** O(log n), karena pemakaian *call stack* rekursi.

**Biaya awal:** pengurutan O(n log n), misalnya dengan Merge Sort. Biaya ini dibayar sekali selama data tidak berubah atau urutannya tetap dijaga.

#### Relevansi dengan Studi Kasus

- **Sangat efisien untuk data besar**: pada 149.116 transaksi, paling banyak hanya **18 elemen** yang diperiksa.
- **Cocok dengan karakter `transaction_id`** yang numerik, unik, dan mudah diurutkan.
- **Cocok untuk pencarian berulang** pada data historis, karena biaya pengurutan terbagi ke banyak pencarian.
- **Respons tetap stabil** saat data bertambah: jika jumlah data menjadi dua kali lipat, kebutuhan langkah terburuk hanya bertambah satu.
- **Kelemahannya**, data harus dijaga tetap terurut dan ada biaya persiapan di awal.
---

## 3. Perbandingan Ringkas

| Aspek | Linear Search | Binary Search |
|---|---|---|
| Pendekatan | Iteratif, sekuensial | Rekursif, membagi dua |
| Syarat data | Bebas | Wajib terurut |
| Waktu (*worst case*) | O(n) | O(log n) |
| Ruang tambahan | O(1) | O(log n) |
| Maks. perbandingan, n = 100 | 100 | 7 |
| Maks. perbandingan, n = 1.000 | 1.000 | 10 |
| Maks. perbandingan, n = 5.000 | 5.000 | 13 |
| Maks. perbandingan, n = 10.000 | 10.000 | 14 |
| Maks. perbandingan, n = 50.000 | 50.000 | 16 |
| Maks. perbandingan, n = 100.000 | 100.000 | 17 |
| Maks. perbandingan, n = 149.116 | 149.116 | 18 |
| Biaya persiapan | Tidak ada | Pengurutan O(n log n) |

### Alasan Pemilihan Kedua Algoritma

Keduanya mewakili **pertukaran (*trade-off*)** yang nyata pada studi kasus ini. Linear Search tidak membutuhkan persiapan tetapi lambat pada data besar, sedangkan Binary Search cepat tetapi mensyaratkan data terurut.

Sebagai **estimasi teoretis** untuk 149.116 data:

- Pengurutan memerlukan orde n log₂ n ≈ **2,56 juta** operasi perbandingan.
- Satu Linear Search yang berhasil rata-rata memerlukan sekitar **74.559** perbandingan.
- Satu Binary Search hanya memerlukan sekitar belasan langkah.
  Dengan demikian, biaya pengurutan mulai terbayar setelah kira-kira **35 kali pencarian**. Angka ini hanya menghitung jumlah perbandingan, sehingga titik impas berdasarkan waktu eksekusi sebenarnya perlu dibuktikan lewat pengujian.
 
