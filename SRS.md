# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## RentalKita — Car & Bus Rental Booking System

| Informasi           | Keterangan                          |
| ------------------- | ----------------------------------- |
| Nama proyek         | RentalKita                          |
| Dokumen             | Software Requirements Specification |
| Versi               | 1.0.0                               |
| Status              | Draft — Proposed                    |
| Platform            | Website                             |
| Backend             | Next.js Route Handlers              |
| Frontend            | Next.js + TypeScript                |
| Database            | PostgreSQL                          |
| ORM                 | Prisma                              |
| Target pengembangan | Internship Project Assignment 2026  |

---

# 1. PENDAHULUAN

## 1.1 Tujuan Dokumen

Dokumen SRS ini menjelaskan kebutuhan fungsional dan nonfungsional sistem RentalKita.

Dokumen digunakan sebagai:

- Pedoman implementasi frontend dan backend.
- Acuan desain database dan API.
- Pedoman pengujian sistem.
- Referensi bagi AI coding agent.
- Dokumentasi teknis untuk presentasi proyek.

## 1.2 Ruang Lingkup Produk

RentalKita merupakan sistem pemesanan kendaraan berbasis website yang menyediakan dua layanan utama:

1. Rental Mobil.
2. Sewa Bus.

Layanan Sewa Bus memiliki dua jenis transaksi:

- Sewa satu bus penuh.
- Pembelian tiket bus berdasarkan kursi.

Website dikembangkan terlebih dahulu. API dan backend dirancang agar dapat digunakan kembali oleh aplikasi mobile di masa depan.

## 1.3 Definisi dan Istilah

| Istilah         | Definisi                                             |
| --------------- | ---------------------------------------------------- |
| Customer        | Pelanggan yang menggunakan layanan                   |
| Admin           | Pengelola sistem                                     |
| Booking         | Transaksi pemesanan                                  |
| Vehicle         | Kendaraan yang disewakan                             |
| Bus Charter     | Penyewaan satu bus penuh                             |
| Bus Ticket      | Tiket perjalanan berdasarkan kursi                   |
| Schedule        | Jadwal keberangkatan bus                             |
| Route           | Rute perjalanan                                      |
| Payment Gateway | Layanan pemrosesan pembayaran                        |
| Sandbox         | Lingkungan simulasi pembayaran                       |
| Booking Code    | Kode unik transaksi                                  |
| Webhook         | Notifikasi transaksi dari payment gateway ke backend |

---

# 2. DESKRIPSI SISTEM

## 2.1 Jenis Pengguna

### A. Customer

Customer dapat:

- Melihat layanan.
- Melihat katalog kendaraan.
- Melihat detail kendaraan.
- Melakukan booking tanpa registrasi.
- Memilih tanggal dan jadwal.
- Memilih kursi bus.
- Melakukan pembayaran.
- Melihat status booking.
- Menerima tiket atau invoice.

### B. Admin

Admin dapat:

- Login ke dashboard.
- Mengelola kendaraan.
- Mengelola harga.
- Mengelola rute dan jadwal.
- Melihat data booking.
- Memverifikasi dan mengelola transaksi.
- Mengelola status booking.
- Melihat laporan transaksi.

## 2.2 Hak Akses

| Fitur                   | Customer                   | Admin |
| ----------------------- | -------------------------- | ----- |
| Melihat layanan         | Ya                         | Ya    |
| Melihat kendaraan       | Ya                         | Ya    |
| Booking                 | Ya                         | Tidak |
| Melihat booking sendiri | Dengan kode dan verifikasi | Ya    |
| Membayar                | Ya                         | Tidak |
| Mengelola kendaraan     | Tidak                      | Ya    |
| Mengelola jadwal        | Tidak                      | Ya    |
| Mengelola booking       | Tidak                      | Ya    |
| Melihat laporan         | Tidak                      | Ya    |

Customer tidak memerlukan akun untuk melakukan pemesanan.

---

# 3. FUNCTIONAL REQUIREMENTS

## 3.1 Homepage

**FR-001 — Halaman Beranda**

Sistem harus menampilkan:

- Identitas RentalKita.
- Navigasi utama.
- Informasi layanan.
- Kendaraan pilihan.
- Keunggulan layanan.
- Tombol menuju katalog layanan.
- Informasi kontak.

**Acceptance Criteria:**

- Homepage dapat diakses tanpa login.
- Navigasi menuju halaman layanan berfungsi.
- Tampilan responsif pada desktop dan mobile.

## 3.2 Layanan dan Katalog

**FR-002 — Daftar Layanan**

Sistem harus menyediakan dua kategori:

- Rental Mobil.
- Sewa Bus.

**FR-003 — Daftar Kendaraan**

Sistem harus menampilkan:

- Foto kendaraan.
- Nama kendaraan.
- Kapasitas.
- Fasilitas.
- Deskripsi.
- Harga.
- Status ketersediaan jika relevan.

**Acceptance Criteria:**

- Data kendaraan berasal dari database.
- Kendaraan tidak aktif tidak dapat dipesan.
- Customer dapat membuka detail kendaraan.

## 3.3 Detail Kendaraan

**FR-004 — Detail Kendaraan**

Sistem harus menampilkan informasi lengkap kendaraan.

Informasi meliputi:

- Nama dan kategori.
- Foto.
- Kapasitas.
- Fasilitas.
- Deskripsi.
- Harga.
- Tombol pemesanan.

**Acceptance Criteria:**

- Detail kendaraan berdasarkan ID kendaraan.
- ID tidak ditemukan menghasilkan halaman 404.
- Harga ditampilkan sesuai jenis layanan.

## 3.4 Rental Mobil

**FR-005 — Booking Mobil**

Customer dapat:

1. Memilih mobil.
2. Memasukkan nama lengkap.
3. Memasukkan nomor KTP.
4. Memasukkan nomor WhatsApp aktif.
5. Memasukkan email secara opsional.
6. Memilih tanggal mulai.
7. Memilih tanggal selesai.
8. Mengisi lokasi penjemputan.
9. Mengisi tujuan perjalanan.
10. Mengirim permintaan booking.

**Business Rules:**

- Tanggal selesai tidak boleh sebelum tanggal mulai.
- Perhitungan durasi menggunakan hari kalender inklusif.
- Total harga dihitung oleh backend.
- Kendaraan tidak boleh memiliki dua booking aktif yang waktunya bertabrakan.
- Harga transaksi harus disimpan sebagai snapshot.

**FR-006 — Perhitungan Harga Rental Mobil**

Rumus:

Total harga = Jumlah hari kalender × Harga per hari.

Contoh:

- Tanggal mulai: 22 Desember.
- Tanggal selesai: 24 Desember.
- Harga harian: Rp350.000.
- Durasi: 3 hari.
- Total: Rp1.050.000.

## 3.5 Sewa Bus Penuh

**FR-007 — Booking Bus Charter**

Customer dapat:

1. Memilih bus.
2. Memasukkan data pemesan.
3. Memasukkan jumlah penumpang.
4. Memilih tanggal penyewaan.
5. Mengisi lokasi penjemputan.
6. Mengisi tujuan perjalanan.
7. Melihat estimasi biaya.
8. Mengirim booking.

**Business Rules:**

- Satu transaksi menyewa satu bus secara penuh.
- Jumlah penumpang tidak boleh melebihi kapasitas kendaraan.
- Bus harus tersedia pada periode pemesanan.
- Bus tidak boleh memiliki jadwal penyewaan yang bertabrakan.
- Harga transaksi disimpan sebagai snapshot.

## 3.6 Tiket Bus Per Kursi

**FR-008 — Jadwal Bus**

Sistem harus menampilkan:

- Kota asal.
- Kota tujuan.
- Tanggal keberangkatan.
- Waktu keberangkatan.
- Estimasi waktu kedatangan jika tersedia.
- Kendaraan.
- Harga tiket.
- Jumlah kursi tersedia.

**FR-009 — Pemilihan Kursi**

Customer dapat:

1. Memilih jadwal.
2. Melihat denah kursi.
3. Memilih satu atau beberapa kursi.
4. Memasukkan identitas setiap penumpang.
5. Melihat ringkasan pemesanan.
6. Melanjutkan pembayaran.

**Business Rules:**

- Satu kursi hanya dapat dimiliki satu booking aktif pada jadwal yang sama.
- Satu transaksi dapat mencakup beberapa kursi.
- Setiap kursi harus memiliki satu data penumpang.
- Kursi yang sudah terjual tidak dapat dipilih kembali.
- Reservasi kursi sementara harus memiliki batas waktu.

**FR-010 — Penerbitan Tiket**

Setelah pembayaran berhasil, sistem menerbitkan tiket digital.

Setiap tiket memuat:

- Kode booking.
- Nama penumpang.
- Nomor kursi.
- Rute.
- Jadwal keberangkatan.
- Identitas kendaraan.
- Kode tiket unik.

Satu booking dapat menghasilkan beberapa tiket.

## 3.7 Booking dan Pembayaran

**FR-011 — Pembuatan Booking**

Sistem harus:

- Menghasilkan kode booking unik.
- Menyimpan data pemesan.
- Menyimpan detail transaksi.
- Menghitung total harga di backend.
- Menghasilkan status booking.
- Menyimpan waktu pembuatan transaksi.

**FR-012 — Payment Gateway Sandbox**

Sistem menggunakan payment gateway sandbox untuk simulasi pembayaran.

Alur:

1. Customer membuat booking.
2. Backend membuat transaksi pembayaran.
3. Backend meminta instruksi pembayaran ke provider sandbox.
4. Customer menyelesaikan simulasi pembayaran.
5. Provider mengirim webhook.
6. Backend memverifikasi webhook.
7. Status pembayaran diperbarui.
8. Status booking diperbarui.
9. Tiket atau invoice dapat diterbitkan.

**Business Rules:**

- Frontend tidak boleh menentukan sendiri status pembayaran berhasil.
- Backend harus memverifikasi callback atau webhook.
- Webhook yang sama tidak boleh diproses dua kali.
- Nominal pembayaran harus cocok dengan total booking.

## 3.8 Cek Booking

**FR-013 — Pengecekan Status Booking**

Customer dapat memasukkan:

- Kode booking.
- Nomor WhatsApp atau metode verifikasi lain.

Sistem menampilkan informasi transaksi yang sesuai tanpa membocorkan data pelanggan lain.

Status yang dapat ditampilkan:

- Menunggu pembayaran.
- Pembayaran diproses.
- Dibayar.
- Dikonfirmasi.
- Ditolak.
- Dibatalkan.
- Kedaluwarsa.
- Selesai.

## 3.9 WhatsApp Notification

**FR-014 — Notifikasi WhatsApp**

Sistem menyediakan notifikasi untuk:

- Booking berhasil dibuat.
- Instruksi pembayaran.
- Pembayaran berhasil.
- Booking dikonfirmasi.
- Booking ditolak atau dibatalkan.

Integrasi WhatsApp dapat menggunakan API atau simulasi selama pengembangan.

## 3.10 Admin Dashboard

**FR-015 — Autentikasi Admin**

Admin harus login sebelum mengakses dashboard.

Sistem harus:

- Memverifikasi identitas admin.
- Menjaga sesi autentikasi.
- Menerapkan pembatasan akses berdasarkan role.
- Menolak akses tanpa autentikasi.

**FR-016 — Dashboard**

Dashboard menampilkan:

- Jumlah booking.
- Jumlah transaksi.
- Total pendapatan dari transaksi berhasil.
- Booking menunggu pembayaran.
- Booking yang perlu diproses.
- Ringkasan aktivitas terbaru.

**FR-017 — Manajemen Kendaraan**

Admin dapat:

- Menambah kendaraan.
- Mengubah kendaraan.
- Menghapus atau menonaktifkan kendaraan.
- Mengelola foto.
- Mengatur kapasitas.
- Mengatur fasilitas.
- Mengelola tarif.

**FR-018 — Manajemen Rute dan Jadwal**

Admin dapat:

- Membuat rute.
- Mengubah rute.
- Membuat jadwal.
- Menentukan kendaraan.
- Mengatur waktu keberangkatan.
- Mengatur harga tiket.
- Mengubah status jadwal.

Sistem harus memeriksa konflik kendaraan pada jadwal yang sama.

**FR-019 — Manajemen Booking**

Admin dapat:

- Melihat daftar booking.
- Melihat detail booking.
- Memfilter booking berdasarkan status.
- Mengonfirmasi booking.
- Menolak booking dengan alasan.
- Mengubah status sesuai aturan bisnis.

**FR-020 — Laporan**

Admin dapat melihat:

- Jumlah booking berdasarkan periode.
- Jumlah transaksi berhasil.
- Pendapatan berdasarkan periode.
- Distribusi jenis layanan.
- Riwayat transaksi.

---

# 4. NON-FUNCTIONAL REQUIREMENTS

## 4.1 Security

**NFR-001**
Password admin harus disimpan menggunakan hashing yang aman.

**NFR-002**
Semua input harus divalidasi di backend.

**NFR-003**
Sistem harus menerapkan autentikasi dan otorisasi.

**NFR-004**
Sistem harus mencegah SQL injection melalui penggunaan ORM dan query yang aman.

**NFR-005**
Sistem harus melindungi data pribadi pelanggan.

**NFR-006**
Sistem harus menggunakan environment variables untuk kredensial dan konfigurasi rahasia.

**NFR-007**
Sistem harus memiliki perlindungan terhadap spam dan automated booking.

**NFR-008**
Sistem harus mencegah double booking kendaraan dan kursi.

**NFR-009**
Sistem harus memverifikasi webhook pembayaran.

## 4.2 Performance

**NFR-010**
Halaman katalog harus memuat data secara efisien.

**NFR-011**
Query database harus menggunakan index yang sesuai.

**NFR-012**
Proses booking harus menggunakan transaksi database ketika beberapa perubahan harus berhasil bersama.

**NFR-013**
Sistem harus menangani permintaan bersamaan tanpa menghasilkan double booking.

## 4.3 Usability

**NFR-014**
Navigasi harus mudah dipahami.

**NFR-015**
Form booking harus memiliki label dan pesan validasi yang jelas.

**NFR-016**
Sistem harus responsif pada desktop, tablet, dan smartphone.

**NFR-017**
Status transaksi harus mudah dipahami pelanggan.

## 4.4 Maintainability

**NFR-018**
Kode harus menggunakan TypeScript.

**NFR-019**
Komponen frontend harus reusable.

**NFR-020**
Business logic harus dipisahkan dari tampilan.

**NFR-021**
Validasi input harus menggunakan skema yang konsisten.

**NFR-022**
Perubahan database harus dikelola menggunakan migration.

---

# 5. SYSTEM WORKFLOWS

## 5.1 Workflow Rental Mobil

```text
Customer
   |
   v
Pilih Rental Mobil
   |
   v
Pilih Kendaraan
   |
   v
Pilih Tanggal
   |
   v
Isi Data Pemesan
   |
   v
Backend Validasi
   |
   v
Cek Ketersediaan
   |
   v
Hitung Harga
   |
   v
Buat Booking
   |
   v
Payment Gateway Sandbox
   |
   v
Verifikasi Pembayaran
   |
   v
Booking Dikonfirmasi
   |
   v
Invoice Diterbitkan
```

## 5.2 Workflow Sewa Bus Penuh

```text
Customer
   |
   v
Pilih Sewa Bus
   |
   v
Pilih Bus
   |
   v
Pilih Tanggal
   |
   v
Isi Data Pemesan
   |
   v
Cek Kapasitas dan Ketersediaan
   |
   v
Hitung Harga
   |
   v
Buat Booking
   |
   v
Pembayaran
   |
   v
Konfirmasi
```

## 5.3 Workflow Tiket Bus

```text
Customer
   |
   v
Pilih Tiket Bus
   |
   v
Pilih Rute dan Jadwal
   |
   v
Lihat Denah Kursi
   |
   v
Pilih Kursi
   |
   v
Isi Data Penumpang
   |
   v
Reservasi Kursi Sementara
   |
   v
Pembayaran
   |
   v
Verifikasi Pembayaran
   |
   v
Kursi Dikonfirmasi
   |
   v
Tiket Digital Diterbitkan
```

## 5.4 Workflow Admin

```text
Admin Login
    |
    v
Dashboard
    |
    +--> Kelola Kendaraan
    |
    +--> Kelola Harga
    |
    +--> Kelola Rute dan Jadwal
    |
    +--> Kelola Booking
    |
    +--> Kelola Pembayaran
    |
    +--> Laporan
```

---

# 6. DATA VALIDATION

## 6.1 Customer

| Field    | Validation                                         |
| -------- | -------------------------------------------------- |
| Nama     | Wajib diisi                                        |
| KTP      | Wajib untuk pemesan, format dan panjang divalidasi |
| WhatsApp | Wajib, format nomor telepon valid                  |
| Email    | Opsional, harus valid jika diisi                   |

## 6.2 Rental Mobil

| Field       | Validation                                     |
| ----------- | ---------------------------------------------- |
| Vehicle ID  | Kendaraan harus ada dan aktif                  |
| Start Date  | Tidak boleh sebelum tanggal yang diperbolehkan |
| End Date    | Tidak boleh sebelum start date                 |
| Pickup      | Wajib                                          |
| Destination | Wajib                                          |

## 6.3 Bus Charter

| Field           | Validation                                  |
| --------------- | ------------------------------------------- |
| Vehicle ID      | Harus bus aktif                             |
| Start Date      | Wajib                                       |
| End Date        | Tidak boleh sebelum start date              |
| Passenger Count | Lebih dari nol dan tidak melebihi kapasitas |
| Pickup          | Wajib                                       |
| Destination     | Wajib                                       |

## 6.4 Bus Ticket

| Field           | Validation                                  |
| --------------- | ------------------------------------------- |
| Schedule ID     | Jadwal harus tersedia                       |
| Seat Number     | Kursi harus valid                           |
| Passenger Name  | Wajib                                       |
| Passenger Count | Harus sama dengan jumlah kursi yang dipilih |

## 6.5 Payment

| Field          | Validation                                                           |
| -------------- | -------------------------------------------------------------------- |
| Booking ID     | Harus valid                                                          |
| Amount         | Harus sesuai total booking                                           |
| Provider       | Harus provider yang dikonfigurasi                                    |
| Payment Status | Hanya backend yang boleh memperbarui berdasarkan hasil terverifikasi |

---

# 7. BOOKING STATUS MANAGEMENT

## 7.1 Status Booking

| Status          | Keterangan                 |
| --------------- | -------------------------- |
| PENDING_PAYMENT | Menunggu pembayaran        |
| PAYMENT_PENDING | Pembayaran sedang diproses |
| PAID            | Pembayaran berhasil        |
| CONFIRMED       | Booking dikonfirmasi       |
| REJECTED        | Booking ditolak            |
| CANCELLED       | Booking dibatalkan         |
| EXPIRED         | Booking kedaluwarsa        |
| COMPLETED       | Layanan selesai            |

Perubahan status harus mengikuti transisi yang diperbolehkan.

Contoh:

- PENDING_PAYMENT → PAYMENT_PENDING
- PENDING_PAYMENT → EXPIRED
- PAYMENT_PENDING → PAID
- PAYMENT_PENDING → FAILED atau EXPIRED
- PAID → CONFIRMED
- CONFIRMED → COMPLETED

Pembatalan dan refund harus memiliki aturan tersendiri. Status PAID tidak boleh diubah menjadi CANCELLED tanpa mencatat penanganan pembayaran atau refund.

## 7.2 Status Payment

| Status   | Keterangan             |
| -------- | ---------------------- |
| PENDING  | Menunggu pembayaran    |
| SUCCESS  | Pembayaran berhasil    |
| FAILED   | Pembayaran gagal       |
| EXPIRED  | Pembayaran kedaluwarsa |
| REFUNDED | Dana dikembalikan      |

---

# 8. API REQUIREMENTS

API menggunakan Next.js Route Handlers dan format JSON.

## 8.1 Public API

| Method | Endpoint                  | Fungsi                       |
| ------ | ------------------------- | ---------------------------- |
| GET    | /api/services             | Daftar layanan               |
| GET    | /api/vehicles             | Daftar kendaraan             |
| GET    | /api/vehicles/[id]        | Detail kendaraan             |
| GET    | /api/routes               | Daftar rute                  |
| GET    | /api/schedules            | Daftar jadwal                |
| GET    | /api/schedules/[id]/seats | Ketersediaan kursi           |
| POST   | /api/bookings/car         | Booking mobil                |
| POST   | /api/bookings/bus-charter | Sewa bus penuh               |
| POST   | /api/bookings/bus-ticket  | Booking tiket bus            |
| GET    | /api/bookings/lookup      | Cek booking                  |
| POST   | /api/payments/create      | Membuat transaksi pembayaran |
| POST   | /api/payments/webhook     | Menerima callback provider   |

## 8.2 Admin API

| Method | Endpoint                        | Fungsi                |
| ------ | ------------------------------- | --------------------- |
| POST   | /api/admin/auth/login           | Login admin           |
| POST   | /api/admin/auth/logout          | Logout admin          |
| GET    | /api/admin/dashboard            | Data dashboard        |
| GET    | /api/admin/vehicles             | Daftar kendaraan      |
| POST   | /api/admin/vehicles             | Tambah kendaraan      |
| PATCH  | /api/admin/vehicles/[id]        | Ubah kendaraan        |
| DELETE | /api/admin/vehicles/[id]        | Nonaktifkan kendaraan |
| GET    | /api/admin/bookings             | Daftar booking        |
| GET    | /api/admin/bookings/[id]        | Detail booking        |
| PATCH  | /api/admin/bookings/[id]/status | Ubah status booking   |
| GET    | /api/admin/routes               | Daftar rute           |
| POST   | /api/admin/routes               | Tambah rute           |
| GET    | /api/admin/schedules            | Daftar jadwal         |
| POST   | /api/admin/schedules            | Tambah jadwal         |
| GET    | /api/admin/reports              | Laporan               |

Semua endpoint admin wajib memeriksa sesi dan role.

---

# 9. ERROR HANDLING

Sistem harus memberikan respons error yang konsisten.

Contoh:

| HTTP Status | Kondisi                           |
| ----------- | --------------------------------- |
| 400         | Input tidak valid                 |
| 401         | Belum login                       |
| 403         | Tidak memiliki izin               |
| 404         | Data tidak ditemukan              |
| 409         | Konflik jadwal atau kursi         |
| 422         | Data tidak memenuhi aturan bisnis |
| 429         | Terlalu banyak permintaan         |
| 500         | Kesalahan internal server         |

Format respons:

```json
{
  "success": false,
  "message": "Kursi sudah dipesan.",
  "code": "SEAT_UNAVAILABLE"
}
```

Jangan mengirim detail internal server, stack trace, atau rahasia ke frontend.

---

# 10. ACCEPTANCE TESTING

Sistem dianggap memenuhi spesifikasi dasar apabila:

1. Customer dapat melihat daftar layanan dan kendaraan.
2. Customer dapat melakukan booking mobil tanpa akun.
3. Customer dapat melakukan booking bus penuh.
4. Customer dapat memilih satu atau beberapa kursi bus.
5. Setiap kursi dapat dikaitkan dengan penumpang.
6. Sistem mencegah booking kendaraan yang bertabrakan.
7. Sistem mencegah kursi yang sama terjual dua kali.
8. Total harga dihitung di backend.
9. Customer dapat melakukan pembayaran sandbox.
10. Status pembayaran diperbarui melalui verifikasi backend.
11. Customer dapat mengecek booking.
12. Tiket atau invoice dapat diterbitkan.
13. Admin dapat login.
14. Admin dapat mengelola kendaraan.
15. Admin dapat mengelola jadwal dan rute.
16. Admin dapat mengelola booking.
17. Admin dapat melihat laporan transaksi.
18. Endpoint admin terlindungi.
19. Data sensitif tidak dapat diakses tanpa otorisasi.
20. Sistem dapat digunakan pada desktop dan smartphone.

---

# 11. IMPLEMENTATION PRIORITY

## Phase 1 — Foundation

- Setup Next.js.
- Setup TypeScript.
- Setup PostgreSQL.
- Setup Prisma.
- Setup environment variables.
- Setup struktur folder.
- Setup validasi.

## Phase 2 — Customer Website

- Homepage.
- Navbar.
- Service catalog.
- Vehicle cards.
- Vehicle detail.
- Responsive layout.

## Phase 3 — Booking System

- Car rental booking.
- Bus charter booking.
- Bus ticket booking.
- Seat selection.
- Booking code.
- Backend validation.
- Database persistence.

## Phase 4 — Payment

- Payment gateway sandbox.
- Payment creation.
- Webhook verification.
- Booking status updates.
- Ticket and invoice generation.

## Phase 5 — Admin

- Admin authentication.
- Dashboard.
- Vehicle management.
- Route management.
- Schedule management.
- Booking management.
- Reports.

## Phase 6 — Security and Testing

- Authorization.
- Rate limiting.
- Anti-bot.
- Duplicate booking prevention.
- Payment verification.
- Integration testing.
- End-to-end testing.

---

# 12. PROJECT CONSTRAINTS

- Website menjadi prioritas utama.
- Mobile application belum menjadi bagian implementasi awal.
- Customer tidak wajib registrasi.
- Payment gateway menggunakan sandbox selama pengembangan.
- Integrasi WhatsApp dapat menggunakan simulasi jika API belum tersedia.
- Data kendaraan dan harga awal merupakan data dummy.
- Seluruh kode harus dapat dijelaskan dan dipahami oleh developer.
- AI coding agent boleh digunakan, tetapi hasilnya harus diperiksa dan diuji.
- Tidak boleh menyimpan credential atau secret ke repository.

---

# 13. DOCUMENT RELATIONSHIP

Dokumen ini harus dibaca bersama:

- `PRD.md` — tujuan dan kebutuhan produk.
- `DATABASE_DESIGN.md` — struktur database dan relasi.
- `AGENTS.md` — aturan kerja AI coding agent.
- `TASKS.md` — daftar pekerjaan dan progres implementasi.

Jika terjadi perbedaan antara dokumen, jangan membuat asumsi sendiri. Catat konflik dan minta keputusan sebelum mengimplementasikan bagian yang terdampak.

---

**End of SRS — RentalKita v1.0.0**
