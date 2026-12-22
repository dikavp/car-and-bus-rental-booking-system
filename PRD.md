PRD.md — RentalKita
:::writing{variant="document" id="82641"}

# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# RentalKita

## Car & Bus Rental Booking System

| Informasi                      | Detail                                       |
| ------------------------------ | -------------------------------------------- |
| Nama Produk                    | RentalKita                                   |
| Nama Project                   | Car & Bus Rental Booking System              |
| Jenis Produk                   | Website Booking Rental Kendaraan             |
| Versi Dokumen                  | 1.0.0                                        |
| Status                         | Draft — Development                          |
| Tanggal Dokumen                | 19 Desember 2026                             |
| Project                        | Javatekno Internship Project Assignment 2026 |
| Platform Prioritas             | Website                                      |
| Platform Pengembangan Lanjutan | Android / Mobile Application                 |

---

# 1. PRODUCT OVERVIEW

## 1.1 Deskripsi Produk

RentalKita adalah platform pemesanan kendaraan berbasis website yang menyediakan layanan rental mobil dan pemesanan bus secara online.

Platform ini memungkinkan pelanggan melihat layanan, memilih kendaraan, menentukan jadwal perjalanan, melakukan pemesanan, melakukan pembayaran, serta memantau status transaksi tanpa harus membuat akun atau melakukan login.

Administrator memiliki halaman khusus untuk mengelola kendaraan, layanan, rute, jadwal, pemesanan, pembayaran, pelanggan, dan laporan transaksi.

Sistem dirancang agar seluruh proses pemesanan terintegrasi dengan backend dan database sehingga transaksi dapat dicatat, diperiksa, dan dikelola secara terstruktur.

## 1.2 Latar Belakang

Proses pemesanan kendaraan secara manual dapat menimbulkan beberapa permasalahan:

- Pelanggan harus menghubungi penyedia rental untuk mengetahui ketersediaan kendaraan.
- Informasi harga dan fasilitas kendaraan tidak selalu tersedia secara terstruktur.
- Proses pencatatan pemesanan berpotensi tidak konsisten.
- Pemantauan jadwal dan ketersediaan kendaraan sulit dilakukan.
- Pemesanan kursi bus berpotensi mengalami benturan.
- Konfirmasi pembayaran membutuhkan proses komunikasi tambahan.
- Administrator membutuhkan sistem terpusat untuk mengelola transaksi.

RentalKita dikembangkan untuk membantu mengatasi permasalahan tersebut melalui sistem pemesanan kendaraan berbasis website.

## 1.3 Visi Produk

Menyediakan platform pemesanan rental mobil dan bus yang mudah digunakan pelanggan, efisien dikelola administrator, serta memiliki proses transaksi yang aman dan tercatat.

## 1.4 Tujuan Produk

1. Memudahkan pelanggan mencari dan memilih kendaraan.
2. Menyediakan informasi kendaraan, fasilitas, kapasitas, dan harga.
3. Memfasilitasi pemesanan mobil berdasarkan tanggal penyewaan.
4. Memfasilitasi pemesanan bus berdasarkan rute, jadwal, dan kursi.
5. Menyediakan sistem pembayaran dan pencatatan transaksi.
6. Memungkinkan pelanggan memeriksa status pemesanan.
7. Mempermudah administrator mengelola seluruh aktivitas rental.
8. Mengurangi risiko pemesanan kendaraan atau kursi secara bersamaan.
9. Menyediakan sistem yang dapat dikembangkan menjadi aplikasi mobile.

---

# 2. PRODUCT SCOPE

## 2.1 Platform Prioritas

Pengembangan dilakukan dengan pendekatan Website First.

Tahap pertama berfokus pada pengembangan website yang responsif dan dapat digunakan melalui desktop maupun perangkat mobile.

Tahap berikutnya dapat mengembangkan aplikasi Android menggunakan Flutter dengan memanfaatkan backend dan API yang sudah tersedia.

## 2.2 In Scope — Fitur yang Termasuk

### Customer Website

- Homepage.
- Katalog layanan rental mobil dan bus.
- Detail kendaraan.
- Informasi fasilitas, kapasitas, foto, dan harga.
- Formulir booking mobil.
- Formulir booking bus.
- Pemilihan rute dan jadwal bus.
- Pemilihan kursi bus.
- Rincian biaya.
- Checkout dan kode booking.
- Pembayaran.
- Upload bukti pembayaran.
- Pengecekan status booking.
- Invoice atau tiket digital.
- Informasi dan konfirmasi melalui WhatsApp.

### Administrator Website

- Login administrator.
- Dashboard.
- Pengelolaan kendaraan.
- Pengelolaan kategori layanan.
- Pengelolaan harga.
- Pengelolaan rute.
- Pengelolaan jadwal.
- Pengelolaan kursi bus.
- Pengelolaan booking.
- Verifikasi pembayaran.
- Pengelolaan data pelanggan dari transaksi.
- Laporan transaksi.
- Pengelolaan template notifikasi WhatsApp.

### Backend dan Database

- REST API.
- Database relasional.
- Validasi backend.
- Autentikasi administrator.
- Otorisasi akses.
- Pencegahan double booking.
- Pencatatan pembayaran dan transaksi.
- Rate limiting.
- CAPTCHA atau mekanisme anti-bot.

## 2.3 Out of Scope — Bukan Prioritas MVP

Fitur berikut tidak menjadi prioritas pada tahap pertama:

- Aplikasi Android Flutter.
- Aplikasi iOS.
- Voucher dan sistem promosi kompleks.
- Rating dan ulasan pelanggan.
- Sistem loyalty point.
- Integrasi Google Maps tingkat lanjut.
- Multi-tenant atau pengelolaan banyak perusahaan rental.
- Sistem akuntansi lengkap.

Fitur tersebut dapat dipertimbangkan setelah fitur utama website berjalan dengan baik.

---

# 3. USER AND ACCESS

Sistem memiliki dua jenis pengguna utama.

## 3.1 Customer

Customer adalah pengguna yang melakukan pemesanan kendaraan.

Ketentuan:

- Tidak diwajibkan registrasi.
- Tidak diwajibkan login.
- Dapat melihat layanan dan kendaraan.
- Dapat melakukan pemesanan melalui formulir.
- Harus memberikan informasi identitas yang diperlukan.
- Harus memberikan nomor WhatsApp aktif.
- Mendapatkan kode booking unik.
- Dapat mengecek status booking menggunakan kode booking dan mekanisme verifikasi yang sesuai.

Data customer dikumpulkan ketika melakukan transaksi.

## 3.2 Administrator

Administrator adalah pengguna yang memiliki akses untuk mengelola sistem melalui halaman admin.

Administrator dapat:

- Login ke sistem.
- Mengelola data kendaraan.
- Mengelola layanan dan kategori.
- Mengelola harga.
- Mengelola rute dan jadwal.
- Mengelola konfigurasi kursi bus.
- Mengelola pemesanan.
- Memverifikasi pembayaran.
- Mengubah status transaksi.
- Mengelola data pelanggan yang berkaitan dengan transaksi.
- Melihat laporan dan statistik.

Halaman administrator harus dilindungi autentikasi dan otorisasi.

---

# 4. FUNCTIONAL REQUIREMENTS

## 4.1 Homepage

**ID:** FR-001

Homepage merupakan halaman utama website yang memberikan gambaran mengenai layanan RentalKita.

Fitur:

- Menampilkan identitas dan branding RentalKita.
- Menampilkan navigasi utama.
- Menampilkan informasi layanan rental mobil dan bus.
- Menampilkan kendaraan unggulan.
- Menampilkan informasi singkat mengenai layanan.
- Menampilkan tombol menuju katalog layanan.
- Menampilkan informasi kontak.

Acceptance Criteria:

- Homepage dapat diakses tanpa login.
- Navigasi menuju halaman layanan berfungsi.
- Tampilan responsif.
- Informasi yang ditampilkan sesuai dengan data yang tersedia.

## 4.2 Katalog Layanan

**ID:** FR-002

Customer dapat melihat daftar kendaraan yang tersedia.

Informasi kendaraan:

- Nama kendaraan.
- Kategori kendaraan.
- Foto kendaraan.
- Kapasitas.
- Fasilitas.
- Deskripsi.
- Harga.
- Status ketersediaan atau status aktif layanan.

Acceptance Criteria:

- Customer dapat melihat daftar mobil dan bus.
- Customer dapat membuka detail kendaraan.
- Data kendaraan ditampilkan berdasarkan database.
- Kendaraan nonaktif tidak dapat dipesan.

## 4.3 Detail Kendaraan

**ID:** FR-003

Setiap kendaraan memiliki halaman detail.

Informasi:

- Nama kendaraan.
- Foto.
- Deskripsi.
- Kapasitas.
- Fasilitas.
- Harga.
- Informasi layanan.
- Tombol pemesanan.

Acceptance Criteria:

- Detail kendaraan ditampilkan berdasarkan identitas kendaraan.
- URL kendaraan memiliki parameter atau identifier yang sesuai.
- Kendaraan yang tidak ditemukan menampilkan halaman not found.
- Tombol pemesanan mengarahkan customer ke alur booking yang benar.

## 4.4 Booking Mobil

**ID:** FR-004

Customer dapat melakukan pemesanan mobil berdasarkan tanggal penyewaan.

Alur:

1. Customer memilih mobil.
2. Customer membuka halaman booking.
3. Customer mengisi nama lengkap.
4. Customer mengisi nomor KTP.
5. Customer mengisi nomor WhatsApp.
6. Customer dapat mengisi email secara opsional.
7. Customer memilih tanggal mulai penyewaan.
8. Customer memilih tanggal selesai penyewaan.
9. Customer mengisi lokasi penjemputan.
10. Customer mengisi lokasi pengembalian.
11. Sistem memvalidasi informasi.
12. Sistem memeriksa ketersediaan kendaraan.
13. Sistem menghitung total biaya.
14. Customer melakukan checkout.
15. Sistem membuat booking dan kode booking unik.

Acceptance Criteria:

- Customer tidak perlu login.
- Tanggal mulai tidak boleh berada sebelum tanggal yang diperbolehkan sistem.
- Tanggal selesai harus setelah tanggal mulai.
- Total biaya dihitung berdasarkan durasi dan tarif kendaraan.
- Kendaraan tidak boleh dipesan pada rentang waktu yang bertabrakan dengan booking aktif lainnya.
- Backend melakukan validasi ulang sebelum menyimpan booking.
- Booking berhasil dicatat ke database.

Catatan bisnis:

Aturan perhitungan durasi rental, waktu pengambilan dan pengembalian, serta kebijakan keterlambatan harus mengikuti ketentuan operasional rental yang ditetapkan.

## 4.5 Booking Bus

**ID:** FR-005

Customer dapat melakukan pemesanan bus berdasarkan rute, tanggal, jadwal, dan nomor kursi.

Alur:

1. Customer memilih layanan bus.
2. Customer memilih rute.
3. Customer memilih tanggal keberangkatan.
4. Sistem menampilkan jadwal yang tersedia.
5. Customer memilih jadwal.
6. Sistem menampilkan konfigurasi kursi.
7. Customer memilih kursi yang tersedia.
8. Customer mengisi identitas penumpang.
9. Customer mengisi nomor WhatsApp.
10. Sistem menghitung total biaya.
11. Customer melakukan checkout.
12. Sistem membuat booking dan kode booking unik.

Acceptance Criteria:

- Jadwal ditampilkan berdasarkan rute dan tanggal.
- Kursi yang sudah dipesan tidak dapat dipilih kembali.
- Sistem memeriksa ulang ketersediaan kursi pada backend.
- Tidak ada dua booking aktif yang memiliki kursi sama pada jadwal yang sama.
- Pemesanan tersimpan di database.

## 4.6 Checkout dan Booking Code

**ID:** FR-006

Setiap transaksi yang berhasil dibuat harus memiliki kode booking unik.

Informasi transaksi:

- Kode booking.
- Identitas customer.
- Jenis layanan.
- Kendaraan.
- Jadwal atau periode rental.
- Rute jika menggunakan bus.
- Nomor kursi jika menggunakan bus.
- Total biaya.
- Status booking.
- Status pembayaran.

Acceptance Criteria:

- Kode booking tidak boleh duplikat.
- Kode booking dibuat oleh backend.
- Informasi transaksi dapat ditemukan berdasarkan kode booking.
- Data transaksi tersimpan secara konsisten.

## 4.7 Pembayaran

**ID:** FR-007

Sistem menyediakan proses pembayaran dan pencatatan transaksi.

Metode implementasi:

- Transfer manual dengan upload bukti pembayaran.
- Payment gateway dalam mode sandbox/testing.
- Simulasi integrasi apabila layanan eksternal belum tersedia.

Acceptance Criteria:

- Customer dapat melihat total tagihan.
- Customer dapat memilih metode pembayaran.
- Customer dapat mengunggah bukti transfer untuk pembayaran manual.
- Sistem memvalidasi file yang diunggah.
- Status pembayaran dicatat di database.
- Perubahan status pembayaran hanya dilakukan melalui proses yang sah.
- Customer dapat melihat status pembayaran.

Status pembayaran yang direncanakan:

- pending
- paid
- rejected

## 4.8 Cek Booking

**ID:** FR-008

Customer dapat memeriksa status pemesanan melalui halaman pengecekan booking.

Customer memasukkan:

- Kode booking.
- Informasi verifikasi yang diperlukan, misalnya nomor WhatsApp.

Informasi yang ditampilkan:

- Kode booking.
- Kendaraan.
- Detail jadwal atau periode rental.
- Total biaya.
- Status booking.
- Status pembayaran.

Acceptance Criteria:

- Customer dapat mencari transaksi dengan kode booking.
- Sistem memverifikasi informasi customer sebelum menampilkan data.
- Customer tidak dapat melihat transaksi milik orang lain tanpa verifikasi yang sesuai.

## 4.9 WhatsApp Notification

**ID:** FR-009

Sistem menyediakan informasi atau konfirmasi pemesanan melalui WhatsApp.

Implementasi dapat berupa:

- WhatsApp API.
- Fonnte.
- Link WhatsApp.
- Simulasi pengiriman pesan.

Informasi pesan dapat mencakup:

- Kode booking.
- Informasi kendaraan.
- Jadwal atau periode rental.
- Total biaya.
- Status pembayaran.
- Informasi konfirmasi.

Acceptance Criteria:

- Sistem menyiapkan informasi transaksi yang benar.
- Admin dapat mengirimkan konfirmasi.
- Integrasi yang belum menggunakan API produksi harus diberi keterangan sebagai simulasi.

## 4.10 Administrator Authentication

**ID:** FR-010

Administrator harus melakukan login sebelum mengakses halaman pengelolaan sistem.

Acceptance Criteria:

- Halaman admin tidak dapat diakses tanpa autentikasi.
- Password disimpan menggunakan hashing yang aman.
- Session dikelola dengan benar.
- Akses endpoint admin diperiksa di sisi server.
- Customer tidak dapat mengakses fungsi administrator.

## 4.11 Admin Dashboard

**ID:** FR-011

Dashboard memberikan ringkasan kondisi operasional.

Informasi:

- Total booking.
- Booking menunggu konfirmasi.
- Pembayaran menunggu verifikasi.
- Booking dikonfirmasi.
- Total transaksi atau pendapatan.
- Ringkasan aktivitas terbaru.

Data dashboard berasal dari database.

## 4.12 Vehicle Management

**ID:** FR-012

Admin dapat melakukan CRUD kendaraan.

Fitur:

- Create kendaraan.
- Read kendaraan.
- Update kendaraan.
- Delete atau menonaktifkan kendaraan.

Data:

- Nama kendaraan.
- Kategori.
- Foto.
- Kapasitas.
- Fasilitas.
- Deskripsi.
- Harga.
- Status aktif.

## 4.13 Route and Schedule Management

**ID:** FR-013

Admin dapat mengelola:

- Rute bus.
- Lokasi asal.
- Lokasi tujuan.
- Tarif.
- Kendaraan yang digunakan.
- Tanggal keberangkatan.
- Jam keberangkatan.
- Konfigurasi kursi.

Sistem harus memperbarui ketersediaan jadwal dan kursi berdasarkan transaksi yang tersimpan.

## 4.14 Booking Management

**ID:** FR-014

Admin dapat melihat dan mengelola transaksi pemesanan.

Fitur:

- Melihat daftar booking.
- Mencari berdasarkan kode booking.
- Melihat detail transaksi.
- Menerima atau menolak booking.
- Memperbarui status penyewaan atau perjalanan.
- Memantau pembayaran.

## 4.15 Reports

**ID:** FR-015

Admin dapat melihat laporan transaksi sederhana.

Informasi:

- Jumlah booking.
- Jumlah booking mobil.
- Jumlah booking bus.
- Pembayaran yang berhasil.
- Pembayaran yang ditolak.
- Total pendapatan berdasarkan transaksi yang telah diverifikasi.

---

# 5. BUSINESS RULES

## 5.1 Customer

- Customer tidak wajib memiliki akun.
- Customer harus memberikan data yang diperlukan untuk transaksi.
- Nomor WhatsApp harus dapat digunakan untuk komunikasi.
- Setiap booking memiliki kode unik.
- Informasi booking harus dilindungi dengan verifikasi.

## 5.2 Car Rental

- Satu kendaraan tidak boleh memiliki dua booking aktif dengan periode yang bertabrakan.
- Tanggal selesai harus setelah tanggal mulai.
- Tarif diambil dari data kendaraan di database.
- Total biaya dihitung di backend.
- Perubahan jadwal harus memeriksa ketersediaan ulang.

## 5.3 Bus Booking

- Satu jadwal mengacu pada rute dan kendaraan yang ditentukan.
- Nomor kursi harus sesuai konfigurasi kendaraan.
- Kursi yang sudah dipesan tidak boleh dipesan kembali untuk jadwal yang sama.
- Ketersediaan kursi harus diperiksa di backend.
- Proses pemesanan kursi harus aman terhadap request bersamaan.

## 5.4 Payment

- Pembayaran memiliki catatan transaksi.
- Status pembayaran tidak boleh dipercaya hanya dari input frontend.
- Pembayaran manual harus melalui verifikasi admin.
- Pembayaran sandbox mengikuti hasil simulasi atau callback yang tervalidasi.
- Booking dan pembayaran memiliki status masing-masing.

## 5.5 Booking Status

Status booking yang direncanakan:

- pending_payment
- awaiting_verification
- confirmed
- rejected
- cancelled
- completed

Transisi status harus dibatasi berdasarkan aturan bisnis.

---

# 6. DATA REQUIREMENTS

Database menggunakan model relasional.

Entitas awal yang direncanakan:

| Entitas       | Fungsi                                             |
| ------------- | -------------------------------------------------- |
| admins        | Menyimpan akun administrator                       |
| vehicles      | Menyimpan data mobil dan bus                       |
| routes        | Menyimpan rute perjalanan bus                      |
| schedules     | Menyimpan jadwal bus                               |
| bookings      | Menyimpan transaksi booking dan identitas customer |
| car_rentals   | Menyimpan detail khusus rental mobil               |
| booking_seats | Menyimpan kursi yang dipesan                       |
| payments      | Menyimpan informasi pembayaran                     |

Relasi utama:

- Satu kendaraan dapat memiliki banyak jadwal bus.
- Satu rute dapat memiliki banyak jadwal.
- Satu booking dapat memiliki satu detail rental mobil atau beberapa detail kursi bus sesuai jenis transaksi.
- Satu booking dapat memiliki catatan pembayaran.
- Administrator mengelola data kendaraan, jadwal, booking, dan pembayaran.

Constraint penting:

- Booking code harus unique.
- Kombinasi schedule_id dan seat_number harus unique untuk kursi yang dipesan.
- Validasi benturan jadwal rental mobil dilakukan secara aman di backend dan database.
- Foreign key digunakan untuk menjaga integritas relasi.

Catatan: struktur final database akan ditetapkan saat desain ERD dan implementasi schema. Entitas dapat disesuaikan berdasarkan kebutuhan transaksi sebenarnya.

---

# 7. NON-FUNCTIONAL REQUIREMENTS

## 7.1 Security

- Validasi input di frontend dan backend.
- CAPTCHA atau mekanisme anti-bot.
- Rate limiting.
- Password hashing.
- Autentikasi administrator.
- Otorisasi endpoint admin.
- Perlindungan informasi pelanggan.
- Validasi tipe dan ukuran file upload.
- Pencegahan SQL injection melalui ORM dan query yang aman.
- Pencegahan double booking.
- Pengendalian perubahan status pembayaran.
- Secret dan credential tidak boleh disimpan di repository publik.

## 7.2 Performance

- Halaman utama dan katalog harus dapat dibuka dengan wajar.
- Gambar kendaraan dioptimalkan.
- Query database dibuat efisien.
- Endpoint booking tidak boleh melakukan pemrosesan yang tidak diperlukan.
- Pagination digunakan untuk data admin yang jumlahnya besar.

## 7.3 Usability

- Navigasi mudah dipahami.
- Formulir memiliki label dan pesan validasi.
- Informasi harga terlihat jelas.
- Proses booking tidak memerlukan login customer.
- Tampilan dapat digunakan pada desktop dan perangkat mobile.

## 7.4 Maintainability

- Menggunakan TypeScript.
- Menggunakan komponen reusable jika diperlukan.
- Memisahkan UI, validasi, business logic, dan akses database.
- Menggunakan struktur folder yang konsisten.
- Menggunakan Git untuk pengelolaan source code.
- Menyediakan dokumentasi instalasi dan konfigurasi.

---

# 8. TECHNOLOGY STACK

Teknologi yang direncanakan:

| Layer           | Teknologi                              |
| --------------- | -------------------------------------- |
| Frontend        | Next.js                                |
| Language        | TypeScript                             |
| UI Styling      | CSS                                    |
| Backend         | Next.js Route Handlers                 |
| API             | REST API                               |
| Database        | PostgreSQL                             |
| ORM             | Prisma                                 |
| Validation      | Zod                                    |
| Authentication  | Auth.js atau solusi autentikasi setara |
| Version Control | Git dan GitHub                         |
| CAPTCHA         | Cloudflare Turnstile atau setara       |
| Payment         | Manual Transfer / Sandbox              |
| WhatsApp        | wa.me / API / Simulasi                 |
| Mobile Future   | Flutter                                |

Teknologi tersebut merupakan pilihan implementasi proyek dan dapat disesuaikan selama tetap memenuhi persyaratan tugas.

---

# 9. SYSTEM ARCHITECTURE

## 9.1 High-Level Architecture

Customer Website dan Admin Website menggunakan aplikasi Next.js.

Next.js berkomunikasi dengan PostgreSQL melalui Prisma.

API digunakan untuk memproses permintaan, menjalankan validasi, dan mengelola transaksi.

```text
                    CUSTOMER
                       |
                       v
                NEXT.JS WEBSITE
                       |
                       v
                  REST API
                       |
             VALIDATION & BUSINESS LOGIC
                       |
                       v
                  PRISMA ORM
                       |
                       v
                  POSTGRESQL
                       ^
                       |
                  ADMIN PANEL
                       |
                       v
                  REST API
```

## 9.2 Future Mobile Architecture

Pada tahap lanjutan, aplikasi Flutter dapat menggunakan API yang sama.

```text
       WEBSITE             MOBILE APP
          |                     |
          |                     |
          +----------+----------+
                     |
                     v
                 REST API
                     |
                     v
             BUSINESS LOGIC
                     |
                     v
                POSTGRESQL
```

Aplikasi mobile tidak menjadi bagian dari MVP website.

---

# 10. DEVELOPMENT PHASES

## Phase 1 — Website Foundation

- Project setup.
- Homepage.
- Navbar.
- Katalog layanan.
- Vehicle card.
- Detail kendaraan.
- Responsive layout.

## Phase 2 — Customer Booking

- Booking mobil.
- Validasi tanggal.
- Kalkulasi harga.
- Booking bus.
- Pemilihan rute.
- Pemilihan jadwal.
- Pemilihan kursi.
- Checkout.
- Booking code.

## Phase 3 — Backend and Database

- PostgreSQL setup.
- Prisma setup.
- Database schema.
- Migration.
- Seed data.
- API kendaraan.
- API rute dan jadwal.
- API booking.
- Validasi backend.
- Pencegahan double booking.

## Phase 4 — Payment and Booking Tracking

- Payment method.
- Upload bukti pembayaran.
- Payment status.
- Booking tracking.
- Invoice atau tiket.

## Phase 5 — Administrator

- Login admin.
- Dashboard.
- CRUD kendaraan.
- CRUD rute dan jadwal.
- Booking management.
- Payment verification.
- Reports.

## Phase 6 — Security and Integration

- CAPTCHA.
- Rate limiting.
- Data protection.
- WhatsApp integration.
- Security testing.

## Phase 7 — Testing and Delivery

- Functional testing.
- Integration testing.
- Bug fixing.
- README.
- Deployment.
- Presentation preparation.

## Phase 8 — Future Mobile Development

- Flutter project setup.
- API integration.
- Customer mobile interface.
- Mobile booking flow.

---

# 11. ACCEPTANCE CRITERIA — PROJECT COMPLETION

Website dinyatakan memenuhi target utama apabila:

1. Customer dapat membuka website tanpa login.
2. Customer dapat melihat layanan dan detail kendaraan.
3. Customer dapat melakukan booking mobil.
4. Customer dapat melakukan booking bus.
5. Sistem dapat memeriksa ketersediaan kendaraan.
6. Sistem dapat memeriksa ketersediaan kursi.
7. Sistem mencegah pemesanan ganda.
8. Booking memiliki kode unik.
9. Booking tersimpan di database.
10. Pembayaran tercatat di database.
11. Customer dapat mengecek status booking.
12. Administrator dapat login.
13. Administrator dapat mengelola kendaraan dan layanan.
14. Administrator dapat mengelola rute dan jadwal.
15. Administrator dapat mengelola booking.
16. Administrator dapat memverifikasi pembayaran.
17. Sistem memiliki validasi frontend dan backend.
18. Sistem memiliki mekanisme anti-bot dan rate limiting.
19. Sistem menyediakan informasi transaksi melalui WhatsApp atau mekanisme simulasi yang dijelaskan.
20. Sistem dapat dijalankan dan didemonstrasikan.

---

# 12. PROJECT CONSTRAINTS

- Waktu pengerjaan tugas adalah 14 hari kalender.
- Project dikerjakan secara individu.
- Penggunaan AI dan tools diperbolehkan.
- Developer wajib memahami kode yang dibuat.
- Source code wajib disimpan di GitHub atau GitLab.
- Commit dan push dilakukan secara berkala.
- Repository harus dapat diakses oleh tim pemeriksa.
- Credential dan secret tidak boleh diunggah ke repository.
- Aplikasi tidak boleh hanya berupa prototype.
- Proses utama harus terhubung dengan backend dan database.

---

# 13. RISKS AND MITIGATION

| Risiko                             | Mitigasi                                |
| ---------------------------------- | --------------------------------------- |
| Waktu pengerjaan terbatas          | Prioritaskan fitur wajib dan MVP        |
| Double booking mobil               | Validasi benturan jadwal di backend     |
| Double booking kursi               | Constraint database dan transaksi       |
| Data customer bocor                | Batasi akses dan lindungi data sensitif |
| Pembayaran dimanipulasi            | Verifikasi backend dan admin            |
| API disalahgunakan                 | Rate limiting dan CAPTCHA               |
| Integrasi eksternal gagal          | Sediakan mode simulasi yang jelas       |
| Kesulitan memahami kode            | Implementasi bertahap dan dokumentasi   |
| Fitur mobile mengganggu target web | Tunda mobile sampai website selesai     |

---

# 14. DOCUMENTATION AND AI USAGE

Dokumentasi project wajib mencakup:

- Deskripsi aplikasi.
- Cara instalasi.
- Konfigurasi environment.
- Cara menjalankan aplikasi.
- Struktur folder.
- Arsitektur sistem.
- Database schema dan relasi.
- Dokumentasi API.
- Alur booking mobil.
- Alur booking bus.
- Alur pembayaran.
- Mekanisme keamanan.
- Cara menjalankan testing.

Tools AI yang digunakan harus dicantumkan secara transparan.

Contoh:

| Tool              | Penggunaan                                          |
| ----------------- | --------------------------------------------------- |
| Claude Code       | Membantu implementasi dan analisis kode             |
| ChatGPT           | Membantu perencanaan, penjelasan teknis, dan review |
| Dokumentasi resmi | Referensi implementasi teknologi                    |

Developer tetap bertanggung jawab memahami, menguji, dan memverifikasi hasil implementasi.

---

# 15. OPEN QUESTIONS AND BUSINESS DECISIONS

Hal-hal berikut harus dipastikan sebelum implementasi final:

1. Apakah layanan bus menggunakan sistem tiket per kursi atau penyewaan bus secara keseluruhan?
2. Apakah harga rental mobil dihitung per hari kalender atau berdasarkan 24 jam?
3. Apakah customer dapat memesan beberapa kursi dalam satu transaksi?
4. Berapa lama kursi atau kendaraan ditahan ketika pembayaran belum dilakukan?
5. Apakah pembayaran manual menjadi metode utama atau menggunakan payment gateway sandbox?
6. Bagaimana kebijakan pembatalan dan pengembalian dana?
7. Bagaimana ketentuan keterlambatan pengembalian kendaraan?
8. Bagaimana mekanisme verifikasi customer ketika mengecek booking?
9. Apakah admin hanya memiliki satu tingkat akses atau membutuhkan pembagian role?

Keputusan tersebut harus ditetapkan sebelum aturan bisnis terkait diimplementasikan.

---

# END OF DOCUMENT

**RentalKita — Car & Bus Rental Booking System**

Product Requirements Document  
Javateko Internship Project Assignment 2026
:::
