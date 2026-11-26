---
title: "Kebijakan Privasi Passing By"
lang: id
layout: privacy
policy_root: /passingby/privacy/
---

# Kebijakan Privasi Passing By

Kero Studio ("kami") mengoperasikan aplikasi Android *Passing By* (ID aplikasi `com.kero.passingby`, selanjutnya disebut "Aplikasi").
Kebijakan ini menjelaskan informasi pribadi yang diproses saat Anda menggunakan Aplikasi, alasan pemrosesannya, dan cara Anda mengendalikannya.

Versi bahasa Indonesia ini menerjemahkan [versi bahasa Inggris](https://ywlee861009.github.io/policies/passingby/privacy/en/), yang merupakan terjemahan dari [kebijakan berbahasa Korea](https://ywlee861009.github.io/policies/passingby/privacy/ko/) dengan informasi tambahan bagi pengguna di Wilayah Ekonomi Eropa (EEA) dan Britania Raya ([bagian 12](#eea-uk)).
Jika terdapat perbedaan antarversi, versi bahasa Korea berlaku, kecuali hukum negara Anda menentukan lain.

- Diterbitkan: 18 Oktober 2026
- Berlaku mulai: 18 Oktober 2026

## Ringkasan

| Topik | Ringkasan |
|---|---|
| Pendaftaran akun | Tidak ada |
| Informasi pribadi yang kami terima langsung | Hanya alamat email dan pesan Anda ketika Anda mengirim email kepada kami. Kami tidak mengoperasikan server sendiri. |
| Disimpan hanya di perangkat Anda | Jurnal perjalanan, setelan aplikasi, daftar rute yang telah Anda buka |
| Dikirim ke Google | Informasi pembayaran ketika Anda membeli rute (sistem penagihan Google Play); cadangan data aplikasi jika pencadangan perangkat diaktifkan; statistik penggunaan dan laporan error (Google Firebase) |
| Iklan | Tidak ada (ID iklan juga tidak digunakan) |
| Analitik dan pelaporan error | Google Firebase Analytics dan Crashlytics. Anda dapat menonaktifkannya di Setelan → Berbagi data di Aplikasi. |

<a id="data"></a>

## 1. Informasi yang kami proses dan alasannya

Aplikasi tidak meminta atau mengumpulkan nama, nomor telepon, lokasi, kontak, atau foto Anda, dan tidak menggunakan ID iklan.

| Tujuan | Informasi | Kapan | Diproses oleh |
|---|---|---|---|
| Menyimpan jurnal dan setelan Anda | Rute, arah, dan durasi fokus yang dipilih; jurnal perjalanan (kedatangan, waktu fokus, stasiun yang dikunjungi, rute yang diselesaikan); setelan suara, cuaca, dan tampilan | Saat Anda menggunakan Aplikasi | Hanya perangkat Anda (tidak pernah dikirim keluar) |
| Melanjutkan perjalanan yang sedang berlangsung | Status perjalanan serta jumlah penyalaan perangkat yang digunakan untuk memeriksa apakah perangkat telah dimulai ulang | Selama perjalanan | Hanya perangkat Anda (tidak pernah dikirim keluar) |
| Membeli dan memulihkan rute berbayar | ID produk (rute) yang dibeli, status pembelian, token pembelian | Ketika Anda membeli rute atau saat Aplikasi memeriksa pembelian Anda | Sistem penagihan Google Play (lihat [bagian 5](#recipients)). Aplikasi hanya menyimpan ID rute yang telah dibuka di perangkat Anda. |
| Mengonfirmasi pembelian dan menangani pengembalian dana | Informasi pesanan yang diberikan oleh Google Play (nomor pesanan, rute yang dibeli, harga, tanggal pembelian, status pembayaran dan pengembalian dana, dan lain-lain) | Setelah pembelian | Google Play Console (hanya dapat diakses oleh kami) |
| Menjawab pertanyaan Anda | Alamat email, pesan, dan lampiran apa pun yang Anda kirim | Ketika Anda mengirim email kepada kami | Akun email kami (Gmail) |
| Meningkatkan Aplikasi dan memperbaiki masalah (analitik dan pelaporan error) | Peristiwa penggunaan Aplikasi (memulai, menjeda, dan mengakhiri perjalanan, tiba, serta beristirahat; rute dan durasi fokus yang dipilih; pemilihan rute; mengetuk tombol beli dan kode hasil penagihan; apakah notifikasi diizinkan; setelan bahasa, suara, dan penghematan daya), informasi error (error dan status Aplikasi saat Aplikasi berhenti secara tidak terduga atau mengalami error), informasi perangkat (model perangkat, versi sistem operasi, versi aplikasi, bahasa, perkiraan negara atau wilayah), serta pengenal yang dibuat Firebase untuk setiap penginstalan (ID instance aplikasi, ID penginstalan Firebase) | Saat Anda menggunakan Aplikasi dan ketika terjadi error | Google Firebase (lihat [bagian 5](#recipients)) |

- Nomor kartu dan detail pembayaran Anda yang lain dikumpulkan dan diproses langsung oleh Google Play. Aplikasi dan kami tidak menerima detail tersebut.
- Harap jangan menyertakan nomor identitas yang diterbitkan pemerintah, detail pembayaran, atau informasi lain yang tidak kami perlukan dalam email Anda.
- Analitik dan laporan error hanya digunakan untuk menemukan dan memperbaiki bagian Aplikasi yang berhenti atau tidak berfungsi sebagaimana mestinya. Data itu tidak pernah memuat nama atau detail kontak Anda. Nonaktifkan "Kirim statistik penggunaan dan laporan error" di Setelan → Berbagi data di Aplikasi untuk menghentikan pengiriman data tersebut.

**Cadangan perangkat:** jika pencadangan Google diaktifkan pada setelan perangkat Anda, Android menyertakan informasi yang tersimpan di perangkat di atas ke dalam cadangan akun Google Anda dan dapat memulihkannya ketika Anda menginstal ulang Aplikasi atau beralih ke perangkat baru. Google menyimpan cadangan ini di akun Anda. Kami tidak dapat mengaksesnya.

<a id="permissions"></a>

## 2. Izin Aplikasi

| Izin | Digunakan untuk | Jika Anda menolaknya |
|---|---|---|
| Notifikasi (opsional) | Menampilkan waktu yang tersisa selama perjalanan serta memberi notifikasi ketika tiba atau waktu istirahat berakhir | Anda tetap dapat menggunakan Aplikasi, tetapi Anda tidak akan menerima notifikasi kedatangan saat layar mati atau saat menggunakan aplikasi lain |
| Getaran, layanan latar depan | Menghasilkan getaran saat tiba dan menjaga penghitung waktu tetap berjalan saat layar mati | Diberikan tanpa permintaan izin |
| Internet, penagihan | Menghubungkan ke sistem penagihan Google Play serta mengirim analitik dan laporan error | Diberikan tanpa permintaan izin |

Anda dapat mengubah izin notifikasi kapan saja di Setelan perangkat → Aplikasi → Passing By → Notifikasi.

<a id="retention"></a>

## 3. Berapa lama informasi disimpan

| Informasi | Masa penyimpanan |
|---|---|
| Data di perangkat Anda | Sampai Anda menghapus instalasi Aplikasi atau menghapus data Aplikasi |
| Cadangan perangkat | Disimpan di akun Google Anda sesuai kebijakan pencadangan Google. **Cadangan dapat tetap ada setelah Anda menghapus instalasi Aplikasi.** |
| Catatan pembelian | Disimpan oleh Google Play. Kami tidak membuat salinan terpisah. Jika hukum mewajibkan kami menyimpan catatan transaksi, kami menyimpannya selama jangka waktu yang diwajibkan (5 tahun untuk catatan pembayaran dan penyediaan serta 3 tahun untuk catatan keluhan dan sengketa menurut hukum Korea). |
| Email dukungan | Dihapus tanpa penundaan yang tidak semestinya setelah permintaan Anda diselesaikan. Email tentang pembelian atau pengembalian dana disimpan selama 3 tahun untuk menangani sengketa. |
| Analitik | Catatan tingkat pengguna dan peristiwa dihapus otomatis setelah 2 bulan. Hanya statistik agregat yang tidak dapat mengidentifikasi Anda yang tetap disimpan. |
| Laporan error | Dihapus otomatis setelah 90 hari. |

<a id="delete"></a>

## 4. Cara informasi dihapus

- Kami tidak menyimpan informasi pribadi Anda di server kami sendiri.
- **Data di perangkat Anda:** dihapus segera ketika Anda menghapus instalasi Aplikasi atau menghapus data Aplikasi di setelan perangkat Anda.
- **Cadangan perangkat:** Anda dapat menonaktifkan pencadangan di Setelan perangkat → Google → Pencadangan dan menghapus cadangan tersimpan melalui pengelolaan cadangan di Google Drive (atau Google One). Nama menu dapat berbeda menurut perangkat dan versi Android.
- **Catatan pembelian:** disimpan oleh Google Play. Kami berhenti menggunakan catatan setelah masa penyimpanannya berakhir.
- **Email dukungan:** dihapus secara permanen dari kotak surat kami ketika masa penyimpanannya berakhir.
- **Analitik dan laporan error:** dihapus otomatis oleh Firebase ketika masa penyimpanannya berakhir. Menonaktifkan "Kirim statistik penggunaan dan laporan error" juga menghapus laporan error yang masih menunggu pengiriman di perangkat Anda.

<a id="recipients"></a>

## 5. Pembagian informasi dan penyedia layanan

Kami tidak menjual atau membagikan informasi pribadi Anda kepada pihak ketiga.

**Penyedia layanan**

| Penyedia | Layanan |
|---|---|
| Google LLC | Menerima dan menyimpan email dukungan (Gmail) |
| Google LLC | Mengumpulkan dan menyimpan analitik dan laporan error (Firebase Analytics, Firebase Crashlytics) |

**Informasi yang diproses langsung oleh Google**

- **Sistem penagihan Google Play:** rute berbayar hanya dapat dibeli melalui sistem penagihan Google Play. Google memproses langsung informasi pembayaran dan pembelian berdasarkan [Kebijakan Privasi Google](https://policies.google.com/privacy) dan [Persyaratan Layanan Google Play](https://play.google.com/about/play-terms/).
- **Cadangan perangkat:** layanan Google yang Anda aktifkan di perangkat Anda dan ditangani berdasarkan [Kebijakan Privasi Google](https://policies.google.com/privacy).

<a id="transfers"></a>

## 6. Transfer internasional

Untuk menyediakan layanan di bagian 5, informasi Anda ditransfer ke luar negara Anda.

| | Email dukungan | Analitik dan laporan error |
|---|---|---|
| Penerima | Google LLC | Google LLC (Firebase) |
| Kontak | Melalui [Kebijakan Privasi Google](https://policies.google.com/privacy) | Melalui [informasi privasi Firebase](https://firebase.google.com/support/privacy) dan [Kebijakan Privasi Google](https://policies.google.com/privacy) |
| Negara | Amerika Serikat dan negara lain tempat Google mengoperasikan pusat data | Amerika Serikat dan negara lain tempat Google mengoperasikan pusat data |
| Kapan dan bagaimana | Dikirim dan disimpan melalui email saat Anda mengirim email kepada kami | Dikirim melalui koneksi terenkripsi (HTTPS) saat Anda menggunakan Aplikasi dan ketika terjadi error |
| Informasi | Alamat email, pesan, dan lampiran apa pun yang Anda kirim | Butir informasi analitik dan pelaporan error pada [bagian 1](#data) |
| Tujuan | Menjawab pertanyaan Anda; memberikan dukungan terkait pembelian dan pengembalian dana | Meningkatkan Aplikasi dan memperbaiki masalah |
| Masa penyimpanan | Sama seperti [bagian 3](#retention) | Sama seperti [bagian 3](#retention) |
| Cara menolak | Jangan mengirim email kepada kami | Nonaktifkan "Kirim statistik penggunaan dan laporan error" di Setelan → Berbagi data di Aplikasi |
| Dampak penolakan | Anda tidak dapat menghubungi kami melalui email. Hal ini tidak memengaruhi penggunaan Aplikasi, dan Anda juga dapat meminta pengembalian dana melalui Google Play. | Tidak berpengaruh pada penggunaan Aplikasi |

Sistem penagihan Google Play dan cadangan perangkat merupakan layanan yang Anda gunakan langsung dengan Google dan dapat diproses di luar negara Anda sesuai kebijakan Google.
Google menyatakan bahwa pihaknya melindungi transfer internasional dengan perlindungan yang diakui secara hukum, seperti Klausul Kontrak Standar Komisi Eropa.

<a id="ads"></a>

## 7. Iklan dan analitik

- Aplikasi tidak memuat iklan dan tidak menggunakan ID iklan atau ID perangkat (SSAID). Aplikasi tidak mengumpulkan informasi perilaku untuk iklan yang dipersonalisasi.
- Untuk memperbaiki dan meningkatkan Aplikasi, Aplikasi menggunakan Google Firebase Analytics (analitik penggunaan) dan Firebase Crashlytics (pelaporan error). Informasi yang dikirim tercantum pada [bagian 1](#data) dan tidak dikaitkan dengan layanan iklan apa pun.
- Nonaktifkan "Kirim statistik penggunaan dan laporan error" di Setelan → Berbagi data di Aplikasi agar perangkat tersebut berhenti mengirim data itu.
- Aplikasi tidak menggunakan cookie web.

<a id="security"></a>

## 8. Keamanan

- **Minimisasi data:** tidak ada pendaftaran akun atau server milik kami sendiri. Kami hanya memproses data yang diperlukan oleh Aplikasi. Analitik dan laporan error tidak pernah memuat nama atau detail kontak Anda.
- **Enkripsi selama pengiriman:** analitik dan laporan error hanya dikirim melalui koneksi terenkripsi (HTTPS).
- **Penyimpanan di perangkat:** jurnal dan setelan Anda disimpan di penyimpanan privat Aplikasi yang tidak dapat diakses aplikasi lain.
- **Pembayaran terpisah:** pembayaran hanya ditangani oleh sistem penagihan Google Play. Aplikasi dan kami tidak dapat mengakses detail pembayaran Anda.
- **Kontrol akses:** hanya kami yang dapat mengakses Play Console (informasi pesanan), konsol Firebase (analitik dan laporan error), dan kotak surat dukungan kami.

<a id="rights"></a>

## 9. Hak Anda

- Anda dapat meminta akses, perbaikan, penghapusan, atau penghentian pemrosesan informasi pribadi Anda kapan saja. Orang tua atau wali sah dapat menggunakan hak-hak tersebut atas nama anak.
- Kirimkan email kepada kami ([bagian 11](#contact)) dan kami akan menanggapi tanpa penundaan yang tidak semestinya.
- Informasi yang kami simpan hanya mencakup email dukungan, informasi pesanan di Play Console, serta analitik dan laporan error di konsol Firebase. Untuk informasi yang disimpan Google, kami akan memberi tahu cara untuk menghapusnya sendiri dan membantu Anda melakukannya.
- Tindakan yang dapat Anda lakukan sendiri: menghapus data Aplikasi dan menghapus cadangan perangkat ([bagian 4](#delete)), menonaktifkan notifikasi ([bagian 2](#permissions)), menonaktifkan pengiriman statistik penggunaan dan laporan error (di Aplikasi, Setelan → Berbagi data), memulihkan pembelian (di Aplikasi, Setelan → Pulihkan pembelian), dan menghapus instalasi Aplikasi.

<a id="children"></a>

## 10. Anak-anak

Aplikasi tidak memverifikasi usia Anda dan tidak mengumpulkan informasi pribadi dari pengguna yang diketahui berusia di bawah 14 tahun (di bawah 13 tahun di Amerika Serikat). Jika kami mengetahui bahwa informasi pribadi seorang anak telah diproses, kami akan membantu menghapusnya atas permintaan orang tua atau wali sah.

<a id="contact"></a>

## 11. Kontak

Untuk pertanyaan, keluhan, atau permintaan terkait informasi pribadi Anda:

| | |
|---|---|
| Penanggung jawab privasi | Pengelola Kero Studio |
| Email | [ywlee861009@gmail.com](mailto:ywlee861009@gmail.com) |

Pengguna di Korea juga dapat menghubungi Komite Mediasi Sengketa Informasi Pribadi (1833-6972,
[www.kopico.go.kr](https://www.kopico.go.kr)) atau Pusat Pelaporan Pelanggaran Informasi Pribadi
(118, [privacy.kisa.or.kr](https://privacy.kisa.or.kr)).

<a id="eea-uk"></a>

## 12. Informasi tambahan untuk pengguna di EEA dan Britania Raya

**Pengendali data pribadi:** Kero Studio, [ywlee861009@gmail.com](mailto:ywlee861009@gmail.com).

**Dasar hukum**

| Pemrosesan | Dasar hukum (GDPR / UK GDPR) |
|---|---|
| Menyimpan jurnal, setelan, dan status perjalanan di perangkat Anda | Pelaksanaan kontrak: menyediakan Aplikasi yang Anda pilih untuk digunakan (Pasal 6(1)(b)) |
| Membeli dan memulihkan rute berbayar | Pelaksanaan kontrak (Pasal 6(1)(b)) |
| Menyimpan catatan transaksi | Pemenuhan kewajiban hukum (Pasal 6(1)(c)) |
| Menjawab pertanyaan Anda | Pelaksanaan kontrak atau kepentingan sah kami untuk menanggapi Anda (Pasal 6(1)(b), (f)) |
| Analitik dan pelaporan error | Kepentingan sah kami untuk menjaga kestabilan Aplikasi dan memperbaiki masalah (Pasal 6(1)(f)). Anda dapat mengajukan keberatan kapan saja dengan menonaktifkannya di Setelan Aplikasi. |

**Hak tambahan Anda**

- Anda juga dapat meminta portabilitas data dan mengajukan keberatan atas pemrosesan yang didasarkan pada kepentingan sah.
- Anda berhak mengajukan keluhan kepada otoritas pelindungan data di negara tempat Anda tinggal atau bekerja.

**Informasi lain**

- Pemberian informasi pribadi tidak diwajibkan oleh hukum atau kontrak. Anda dapat menggunakan rute gratis Aplikasi tanpa membeli apa pun dan tanpa menghubungi kami.
- Kami tidak mengambil keputusan tentang Anda yang semata-mata didasarkan pada pemrosesan otomatis dan menimbulkan akibat hukum atau dampak signifikan yang serupa.

## 13. Perubahan kebijakan ini

Jika kebijakan ini berubah, kami akan mengumumkan perubahan di halaman ini sebelum berlaku dan mencatatnya di bawah ini.

| Tanggal mulai berlaku | Perubahan |
|---|---|
| 17 Oktober 2026 | Kebijakan pertama, diterbitkan dalam bahasa Korea dan Inggris. |
| 18 Oktober 2026 | Menambahkan analitik dan pelaporan error (Google Firebase): memperbarui Ringkasan dan bagian 1–9 serta 12. |
