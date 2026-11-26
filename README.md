# Fitur Pencarian Traksaksi (Aplikasi Point-of-Sale (POS) kedai kopi)
Nama Anggota:
- Dean Akmal (103022530001)
- Muhammad Fakhry Ardiansyah (103022500030)

# Deskripsi Studi Kasus
Maven Roaster adalah kedai kopi yang setiap pembeliannya dicatat sebagai satu baris transaksi.

# Permasalahan 
Pemilik kedai sering menerima komplain pelanggan, misalnya salah pesanan, selisih harga, atau struk yang tidak sesuai. Untuk menanganinya, pemilik harus menelusuri detail transaksi (tanggal, cabang, produk) berdasarkan transaction_id dari struk pelanggan. Jika pencarian dilakukan manual atau dengan cara yang tidak efisien pada ratusan ribu data, penanganan komplain menjadi lambat dan mengurangi kepuasan pelanggan.

# Rumusan Masalah
- Bagaimana membangun fitur pencarian transaksi berdasarkan transaction_id pada data berskala besar?
- Algoritma pencarian apa yang cocok, dan bagaimana perbedaan kinerjanya (jumlah perbandingan dan waktu eksekusi) saat ukuran data bertambah?
- Kapan Linear Search sudah cukup, dan kapan Binary Search lebih menguntungkan jika biaya pengurutan di depan ikut diperhitungkan?

# Batasan dan pendekatan
- Pencarian hanya berdasarkan transaction_id (pencarian tunggal, bukan rentang).
- Dua algoritma dibandingkan: Linear Search (iteratif) pada data apa adanya, dan Binary Search (rekursif) pada data yang sudah diurutkan berdasarkan transaction_id.
- Keduanya diimplementasikan sendiri tanpa fungsi pencarian bawaan bahasa, dan diakses lewat satu kontrak yang sama (Strategy Pattern) agar bisa ditukar tanpa mengubah kode pemanggil.
- Aplikasi menampilkan jumlah langkah (perbandingan) pada setiap pencarian.
- Pengujian memakai sampel data berukuran n = 100 sampai 1000 dari dataset, dengan skenario best, average, dan worst case.

  
  
