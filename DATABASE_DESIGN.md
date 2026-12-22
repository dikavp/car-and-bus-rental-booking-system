# DATABASE DESIGN

## RentalKita — Car & Bus Rental Booking System

**Version:** 1.0.0  
**Status:** Draft — Proposed  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Application:** Next.js + TypeScript

---

## 1. Tujuan

Dokumen ini menjelaskan rancangan database RentalKita sebagai acuan implementasi backend dan frontend.

Database harus mendukung tiga jenis transaksi:

1. Rental mobil berdasarkan tanggal kalender.
2. Penyewaan satu bus penuh.
3. Pembelian tiket bus berdasarkan jumlah kursi pada jadwal tertentu.

Database juga harus mendukung manajemen kendaraan, rute, jadwal, pelanggan, pembayaran, dan administrasi.

## 2. Prinsip Desain

- Menggunakan PostgreSQL sebagai relational database.
- Menggunakan foreign key untuk menjaga relasi antartabel.
- Menggunakan UUID sebagai primary key untuk sebagian besar entitas.
- Menggunakan unique constraint untuk kode booking dan identitas kursi dalam jadwal.
- Menyimpan nominal uang menggunakan tipe Decimal, bukan Float.
- Menyimpan waktu menggunakan timestamp yang konsisten.
- Menyimpan status transaksi menggunakan enum atau nilai terkontrol.
- Mencegah pemesanan ganda melalui transaksi database dan constraint.
- Tidak menyimpan data kartu pembayaran atau kredensial payment gateway secara langsung.

## 3. Database Entities

### 3.1 admins

Menyimpan akun administrator.

| Field         | Type         | Constraint       |
| ------------- | ------------ | ---------------- |
| id            | UUID         | PK               |
| name          | VARCHAR(100) | NOT NULL         |
| email         | VARCHAR(255) | UNIQUE, NOT NULL |
| password_hash | TEXT         | NOT NULL         |
| role          | VARCHAR(30)  | NOT NULL         |
| is_active     | BOOLEAN      | DEFAULT TRUE     |
| created_at    | TIMESTAMP    | NOT NULL         |
| updated_at    | TIMESTAMP    | NOT NULL         |

Role awal:

- SUPER_ADMIN
- ADMIN

Password wajib disimpan dalam bentuk hash yang aman.

### 3.2 customers

Menyimpan identitas pelanggan yang melakukan booking tanpa harus membuat akun.

| Field           | Type         | Constraint |
| --------------- | ------------ | ---------- |
| id              | UUID         | PK         |
| full_name       | VARCHAR(150) | NOT NULL   |
| ktp_number      | VARCHAR(30)  | NOT NULL   |
| whatsapp_number | VARCHAR(25)  | NOT NULL   |
| email           | VARCHAR(255) | NULL       |
| created_at      | TIMESTAMP    | NOT NULL   |
| updated_at      | TIMESTAMP    | NOT NULL   |

Catatan:

- KTP merupakan data pribadi yang harus dilindungi.
- Jangan menggunakan nomor KTP sebagai primary key.
- Batasi akses data pelanggan hanya untuk pihak yang berwenang.
- Pertimbangkan enkripsi untuk data identitas yang sensitif.

### 3.3 service_categories

Menyimpan kategori layanan utama.

| Field       | Type         | Constraint       |
| ----------- | ------------ | ---------------- |
| id          | UUID         | PK               |
| name        | VARCHAR(100) | UNIQUE, NOT NULL |
| slug        | VARCHAR(100) | UNIQUE, NOT NULL |
| description | TEXT         | NULL             |
| is_active   | BOOLEAN      | DEFAULT TRUE     |
| created_at  | TIMESTAMP    | NOT NULL         |
| updated_at  | TIMESTAMP    | NOT NULL         |

Data awal:

- Rental Mobil
- Sewa Bus

### 3.4 vehicles

Menyimpan seluruh data kendaraan.

| Field        | Type         | Constraint       |
| ------------ | ------------ | ---------------- |
| id           | UUID         | PK               |
| category_id  | UUID         | FK               |
| name         | VARCHAR(150) | NOT NULL         |
| brand        | VARCHAR(100) | NULL             |
| model        | VARCHAR(100) | NULL             |
| plate_number | VARCHAR(20)  | UNIQUE, NOT NULL |
| capacity     | INTEGER      | NOT NULL         |
| description  | TEXT         | NULL             |
| facilities   | JSONB        | NULL             |
| image_url    | TEXT         | NULL             |
| status       | VARCHAR(30)  | NOT NULL         |
| created_at   | TIMESTAMP    | NOT NULL         |
| updated_at   | TIMESTAMP    | NOT NULL         |

Status kendaraan:

- AVAILABLE
- MAINTENANCE
- INACTIVE

Harga tidak disimpan langsung pada kendaraan karena aturan harga dapat berbeda menurut jenis layanan dan periode.

### 3.5 vehicle_prices

Menyimpan tarif kendaraan.

| Field       | Type          | Constraint |
| ----------- | ------------- | ---------- |
| id          | UUID          | PK         |
| vehicle_id  | UUID          | FK         |
| rental_type | VARCHAR(30)   | NOT NULL   |
| price       | DECIMAL(12,2) | NOT NULL   |
| valid_from  | DATE          | NOT NULL   |
| valid_until | DATE          | NULL       |
| created_at  | TIMESTAMP     | NOT NULL   |
| updated_at  | TIMESTAMP     | NOT NULL   |

Jenis tarif:

- CAR_DAILY
- BUS_CHARTER
- BUS_TICKET

BUS_TICKET digunakan sebagai tarif dasar per kursi untuk layanan tiket bus reguler.

### 3.6 bookings

Menyimpan transaksi utama seluruh jenis layanan.

| Field        | Type          | Constraint       |
| ------------ | ------------- | ---------------- |
| id           | UUID          | PK               |
| booking_code | VARCHAR(40)   | UNIQUE, NOT NULL |
| customer_id  | UUID          | FK               |
| booking_type | VARCHAR(30)   | NOT NULL         |
| status       | VARCHAR(30)   | NOT NULL         |
| total_price  | DECIMAL(12,2) | NOT NULL         |
| notes        | TEXT          | NULL             |
| expires_at   | TIMESTAMP     | NULL             |
| confirmed_at | TIMESTAMP     | NULL             |
| created_at   | TIMESTAMP     | NOT NULL         |
| updated_at   | TIMESTAMP     | NOT NULL         |

Booking type:

- CAR_RENTAL
- BUS_CHARTER
- BUS_TICKET

Booking status:

- PENDING_PAYMENT
- PAYMENT_PENDING
- PAID
- CONFIRMED
- REJECTED
- CANCELLED
- EXPIRED
- COMPLETED

Satu booking dapat mempunyai satu pembayaran dan satu detail transaksi sesuai jenis booking.

### 3.7 car_rentals

Menyimpan detail penyewaan mobil.

| Field           | Type          | Constraint |
| --------------- | ------------- | ---------- |
| id              | UUID          | PK         |
| booking_id      | UUID          | FK, UNIQUE |
| vehicle_id      | UUID          | FK         |
| start_date      | DATE          | NOT NULL   |
| end_date        | DATE          | NOT NULL   |
| pickup_location | TEXT          | NOT NULL   |
| destination     | TEXT          | NOT NULL   |
| rental_days     | INTEGER       | NOT NULL   |
| daily_price     | DECIMAL(12,2) | NOT NULL   |
| subtotal        | DECIMAL(12,2) | NOT NULL   |
| created_at      | TIMESTAMP     | NOT NULL   |
| updated_at      | TIMESTAMP     | NOT NULL   |

Aturan:

- end_date harus sama dengan atau setelah start_date.
- rental_days dihitung berdasarkan hari kalender yang disepakati.
- Harga harian disalin ke detail transaksi agar histori harga tidak berubah saat tarif kendaraan diperbarui.
- Kendaraan tidak boleh memiliki booking rental yang saling bertabrakan pada periode yang sama.

### 3.8 bus_charters

Menyimpan detail penyewaan bus penuh.

| Field           | Type          | Constraint |
| --------------- | ------------- | ---------- |
| id              | UUID          | PK         |
| booking_id      | UUID          | FK, UNIQUE |
| vehicle_id      | UUID          | FK         |
| start_date      | DATE          | NOT NULL   |
| end_date        | DATE          | NOT NULL   |
| pickup_location | TEXT          | NOT NULL   |
| destination     | TEXT          | NOT NULL   |
| passenger_count | INTEGER       | NOT NULL   |
| charter_price   | DECIMAL(12,2) | NOT NULL   |
| subtotal        | DECIMAL(12,2) | NOT NULL   |
| created_at      | TIMESTAMP     | NOT NULL   |
| updated_at      | TIMESTAMP     | NOT NULL   |

Aturan:

- Bus disewa secara utuh oleh satu pelanggan atau rombongan.
- Jumlah penumpang tidak boleh melebihi kapasitas kendaraan.
- Bus tidak boleh mempunyai penyewaan yang bertabrakan.
- Harga yang disepakati disimpan sebagai snapshot transaksi.

### 3.9 routes

Menyimpan rute bus reguler.

| Field       | Type         | Constraint   |
| ----------- | ------------ | ------------ |
| id          | UUID         | PK           |
| origin      | VARCHAR(150) | NOT NULL     |
| destination | VARCHAR(150) | NOT NULL     |
| description | TEXT         | NULL         |
| is_active   | BOOLEAN      | DEFAULT TRUE |
| created_at  | TIMESTAMP    | NOT NULL     |
| updated_at  | TIMESTAMP    | NOT NULL     |

### 3.10 bus_schedules

Menyimpan jadwal keberangkatan bus untuk layanan tiket per kursi.

| Field          | Type          | Constraint |
| -------------- | ------------- | ---------- |
| id             | UUID          | PK         |
| vehicle_id     | UUID          | FK         |
| route_id       | UUID          | FK         |
| departure_time | TIMESTAMP     | NOT NULL   |
| arrival_time   | TIMESTAMP     | NULL       |
| ticket_price   | DECIMAL(12,2) | NOT NULL   |
| status         | VARCHAR(30)   | NOT NULL   |
| created_at     | TIMESTAMP     | NOT NULL   |
| updated_at     | TIMESTAMP     | NOT NULL   |

Status:

- SCHEDULED
- DEPARTED
- COMPLETED
- CANCELLED

Satu jadwal menggunakan satu kendaraan. Kursi yang tersedia mengikuti kapasitas dan konfigurasi kursi kendaraan tersebut.

### 3.11 booking_seats

Menyimpan kursi yang dipesan dalam transaksi tiket bus.

| Field       | Type          | Constraint |
| ----------- | ------------- | ---------- |
| id          | UUID          | PK         |
| booking_id  | UUID          | FK         |
| schedule_id | UUID          | FK         |
| seat_number | VARCHAR(10)   | NOT NULL   |
| price       | DECIMAL(12,2) | NOT NULL   |
| created_at  | TIMESTAMP     | NOT NULL   |

Constraint:

- UNIQUE(schedule_id, seat_number) untuk kursi yang sudah terjual.
- Kursi yang masih menunggu pembayaran membutuhkan mekanisme reservasi sementara dan penguncian transaksi.
- Kursi yang booking-nya dibatalkan atau kedaluwarsa harus dapat dipesan kembali.

Implementasi dapat menggunakan tabel seat reservations terpisah atau partial unique index berdasarkan status booking agar kursi hanya terkunci selama masa reservasi yang sah.

### 3.12 passengers

Menyimpan identitas penumpang untuk tiket bus.

| Field           | Type         | Constraint |
| --------------- | ------------ | ---------- |
| id              | UUID         | PK         |
| booking_seat_id | UUID         | FK, UNIQUE |
| full_name       | VARCHAR(150) | NOT NULL   |
| identity_number | VARCHAR(30)  | NULL       |
| created_at      | TIMESTAMP    | NOT NULL   |
| updated_at      | TIMESTAMP    | NOT NULL   |

Satu kursi harus terkait dengan satu penumpang.

### 3.13 payments

Menyimpan informasi transaksi pembayaran.

| Field                   | Type          | Constraint       |
| ----------------------- | ------------- | ---------------- |
| id                      | UUID          | PK               |
| booking_id              | UUID          | FK               |
| payment_code            | VARCHAR(100)  | UNIQUE, NOT NULL |
| provider                | VARCHAR(50)   | NOT NULL         |
| provider_transaction_id | VARCHAR(150)  | UNIQUE, NULL     |
| amount                  | DECIMAL(12,2) | NOT NULL         |
| payment_method          | VARCHAR(50)   | NULL             |
| status                  | VARCHAR(30)   | NOT NULL         |
| paid_at                 | TIMESTAMP     | NULL             |
| expires_at              | TIMESTAMP     | NULL             |
| created_at              | TIMESTAMP     | NOT NULL         |
| updated_at              | TIMESTAMP     | NOT NULL         |

Status:

- PENDING
- SUCCESS
- FAILED
- EXPIRED
- REFUNDED

Pembayaran sandbox digunakan untuk pengujian. Status pembayaran harus diverifikasi melalui backend dan callback/webhook provider, bukan hanya berdasarkan respons frontend.

### 3.14 payment_events

Menyimpan riwayat event pembayaran dari payment gateway.

| Field             | Type         | Constraint |
| ----------------- | ------------ | ---------- |
| id                | UUID         | PK         |
| payment_id        | UUID         | FK         |
| provider_event_id | VARCHAR(150) | UNIQUE     |
| event_type        | VARCHAR(100) | NOT NULL   |
| payload           | JSONB        | NULL       |
| processed_at      | TIMESTAMP    | NULL       |
| created_at        | TIMESTAMP    | NOT NULL   |

Tujuan:

- Mencegah pemrosesan webhook ganda.
- Membantu audit transaksi.
- Menyimpan jejak perubahan status pembayaran.

### 3.15 booking_status_histories

Menyimpan histori perubahan status booking.

| Field               | Type        | Constraint |
| ------------------- | ----------- | ---------- |
| id                  | UUID        | PK         |
| booking_id          | UUID        | FK         |
| old_status          | VARCHAR(30) | NULL       |
| new_status          | VARCHAR(30) | NOT NULL   |
| changed_by_admin_id | UUID        | FK, NULL   |
| notes               | TEXT        | NULL       |
| created_at          | TIMESTAMP   | NOT NULL   |

## 4. Entity Relationship

Relasi utama:

- service_categories 1:N vehicles
- vehicles 1:N vehicle_prices
- customers 1:N bookings
- bookings 1:1 car_rentals
- bookings 1:1 bus_charters
- bookings 1:N booking_seats
- vehicles 1:N bus_schedules
- routes 1:N bus_schedules
- bus_schedules 1:N booking_seats
- booking_seats 1:1 passengers
- bookings 1:N payments
- payments 1:N payment_events
- bookings 1:N booking_status_histories
- admins 1:N booking_status_histories

Hanya satu detail transaksi yang sesuai dengan booking_type boleh terisi untuk setiap booking.

## 5. Business Rules

### Rental Mobil

1. Pelanggan memilih kendaraan dan tanggal penyewaan.
2. Sistem memeriksa ketersediaan kendaraan.
3. Sistem menghitung jumlah hari kalender.
4. Sistem menghitung total harga berdasarkan tarif yang berlaku.
5. Booking dibuat dengan status awal PENDING_PAYMENT.
6. Kendaraan harus terlindungi dari double booking.

### Sewa Bus Penuh

1. Pelanggan memilih bus yang tersedia.
2. Pelanggan mengisi tanggal dan tujuan.
3. Sistem memeriksa kapasitas dan ketersediaan bus.
4. Sistem menghitung biaya sewa.
5. Booking dibuat dengan status PENDING_PAYMENT.

### Tiket Bus Per Kursi

1. Pelanggan memilih rute dan jadwal.
2. Sistem menampilkan kursi yang tersedia.
3. Pelanggan memilih satu atau beberapa kursi.
4. Setiap kursi dikaitkan dengan satu data penumpang.
5. Sistem menghitung total harga.
6. Sistem membuat reservasi kursi sementara.
7. Setelah pembayaran berhasil, kursi menjadi terjual dan tiket diterbitkan.

### Pembayaran

1. Setiap pembayaran terhubung ke booking.
2. Total pembayaran harus sesuai dengan total booking.
3. Callback pembayaran harus diverifikasi di backend.
4. Event pembayaran yang sama tidak boleh diproses berulang.
5. Booking dan pembayaran harus memiliki histori status.

## 6. Database Constraints dan Indexes

Index yang direkomendasikan:

- customers.whatsapp_number
- bookings.booking_code (unique)
- bookings.customer_id
- bookings.status
- car_rentals.vehicle_id
- bus_charters.vehicle_id
- bus_schedules.departure_time
- bus_schedules.route_id
- booking_seats.schedule_id
- payments.booking_id
- payments.provider_transaction_id (unique)

Pencegahan double booking:

- Gunakan PostgreSQL transaction.
- Gunakan row-level locking ketika memproses reservasi.
- Gunakan constraint untuk mencegah kursi aktif dipesan lebih dari satu kali.
- Gunakan exclusion constraint berbasis rentang tanggal untuk mencegah benturan jadwal kendaraan jika memungkinkan.

## 7. Security

- Password admin disimpan sebagai hash menggunakan algoritma yang sesuai.
- Data KTP dibatasi aksesnya.
- Validasi data dilakukan di backend.
- Gunakan environment variables untuk database dan payment gateway.
- Jangan commit file .env.
- Jangan percaya nilai harga dari frontend.
- Gunakan backend untuk menghitung harga akhir.
- Verifikasi webhook pembayaran.
- Terapkan role-based access control.
- Terapkan rate limiting pada endpoint booking dan autentikasi.
- Batasi akses file bukti pembayaran jika fitur tersebut digunakan.

## 8. Seed Data

Data awal yang direkomendasikan:

### Service Categories

- Rental Mobil
- Sewa Bus

### Vehicles

- Toyota Avanza
- Toyota Innova
- Medium Bus

Data kendaraan dan tarif tersebut hanya contoh awal untuk development dan wajib dikonfirmasi sebelum digunakan secara nyata.

## 9. Implementation Notes

Urutan implementasi database:

1. Setup PostgreSQL.
2. Setup Prisma.
3. Buat schema dan enum.
4. Buat migration.
5. Buat seed data.
6. Implementasi database access layer.
7. Implementasi validasi input.
8. Implementasi booking service.
9. Implementasi payment service.
10. Implementasi admin service.
11. Uji constraint, transaksi, dan race conditions.

## 10. Open Decisions

Hal-hal yang harus dipastikan sebelum production:

1. Apakah penyewaan mobil dan bus penuh menggunakan tanggal mulai dan selesai dengan aturan hari kalender inklusif?
2. Apakah satu jadwal bus reguler selalu menggunakan satu kendaraan?
3. Apakah pelanggan wajib mengisi data identitas setiap penumpang?
4. Berapa lama reservasi kursi sementara berlaku sebelum pembayaran?
5. Apakah satu booking boleh mempunyai beberapa percobaan pembayaran?
6. Apakah pembayaran dapat dilakukan dengan DP atau harus lunas?
7. Bagaimana kebijakan pembatalan dan pengembalian dana?

---

**End of Database Design — RentalKita v1.0.0**
