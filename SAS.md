# SYSTEM ARCHITECTURE SPECIFICATION (SAS)

## RentalKita — Car & Bus Rental Booking System

| Informasi  | Keterangan                        |
| ---------- | --------------------------------- |
| Project    | RentalKita                        |
| Document   | System Architecture Specification |
| Version    | 1.0.0                             |
| Status     | Draft — Proposed                  |
| Frontend   | Next.js + TypeScript              |
| Backend    | Next.js Route Handlers            |
| Database   | PostgreSQL                        |
| ORM        | Prisma                            |
| Validation | Zod                               |
| Payment    | Payment Gateway Sandbox           |

---

# 1. INTRODUCTION

## 1.1 Purpose

Dokumen ini menjelaskan rancangan arsitektur teknis RentalKita sebagai pedoman pengembangan website.

Dokumen ini digunakan untuk:

- Menentukan struktur arsitektur aplikasi.
- Menentukan tanggung jawab setiap bagian sistem.
- Menjelaskan komunikasi frontend, backend, dan database.
- Menentukan alur pemrosesan data.
- Menjadi pedoman bagi developer dan AI coding agent.
- Menjaga agar aplikasi mudah dikembangkan dan dipelihara.

## 1.2 System Scope

RentalKita merupakan aplikasi pemesanan kendaraan berbasis website dengan dua layanan utama:

1. Rental Mobil.
2. Sewa Bus.

Layanan bus memiliki dua jenis transaksi:

- Bus Charter: penyewaan satu bus penuh.
- Bus Ticket: pemesanan tiket berdasarkan kursi.

Arsitektur website dikembangkan terlebih dahulu. Backend dirancang agar dapat digunakan kembali oleh aplikasi mobile di masa depan.

## 1.3 Architecture Style

RentalKita menggunakan pendekatan:

**Modular Monolithic Architecture**

Artinya, frontend, backend, dan business logic berada dalam satu aplikasi utama, tetapi setiap bagian memiliki tanggung jawab yang dipisahkan secara jelas.

Pendekatan ini dipilih karena:

- Lebih sederhana untuk dikembangkan secara individual.
- Tidak membutuhkan pengelolaan banyak service terpisah.
- Memudahkan integrasi frontend dan backend.
- Tetap memungkinkan pengembangan fitur secara modular.
- Cocok untuk cakupan proyek internship.

---

# 2. HIGH-LEVEL ARCHITECTURE

## 2.1 Architecture Overview

```text
                  CUSTOMER
                     |
                     v
              NEXT.JS WEBSITE
                     |
          +----------+----------+
          |                     |
          v                     v
    PUBLIC PAGES           ADMIN PAGES
          |                     |
          +----------+----------+
                     |
                     v
              API ROUTE HANDLERS
                     |
                     v
               BUSINESS LOGIC
                     |
          +----------+----------+
          |                     |
          v                     v
      PRISMA ORM          EXTERNAL SERVICES
          |                |            |
          v                v            v
      POSTGRESQL       PAYMENT       WHATSAPP
                       GATEWAY         API
                       SANDBOX
```

## 2.2 Architecture Components

### A. Presentation Layer

Bertanggung jawab terhadap tampilan dan interaksi pengguna.

Teknologi:

- Next.js App Router.
- React.
- TypeScript.
- CSS.

Tanggung jawab:

- Menampilkan halaman.
- Menampilkan katalog kendaraan.
- Menampilkan detail kendaraan.
- Menyediakan form booking.
- Menampilkan status transaksi.
- Menampilkan dashboard admin.

### B. API Layer

Bertanggung jawab menerima request dari frontend dan mengirimkan response.

Teknologi:

- Next.js Route Handlers.

Tanggung jawab:

- Menerima request HTTP.
- Memvalidasi request.
- Memeriksa autentikasi dan otorisasi.
- Memanggil business logic.
- Mengirim response JSON.

### C. Business Logic Layer

Bertanggung jawab menjalankan aturan bisnis RentalKita.

Contoh:

- Menghitung harga rental mobil.
- Memeriksa ketersediaan kendaraan.
- Memeriksa jadwal bus.
- Mengelola reservasi kursi.
- Membuat kode booking.
- Memproses status pembayaran.

Business logic tidak boleh bergantung pada komponen tampilan.

### D. Data Access Layer

Bertanggung jawab melakukan komunikasi dengan database.

Teknologi:

- Prisma ORM.
- PostgreSQL.

Tanggung jawab:

- Membaca data.
- Menyimpan data.
- Memperbarui data.
- Menghapus atau menonaktifkan data.
- Menjalankan transaksi database.

### E. External Integration Layer

Bertanggung jawab menghubungkan aplikasi dengan layanan eksternal.

Layanan:

- Payment Gateway Sandbox.
- WhatsApp API atau simulasi notifikasi.

Integrasi eksternal harus dilakukan melalui backend, bukan langsung dari browser menggunakan secret key.

---

# 3. APPLICATION STRUCTURE

## 3.1 Existing Project Structure

Struktur berikut mengikuti proyek yang sudah dibuat.

```text
car-and-bus-rental-booking-system/
│
├── backend/
│
├── frontend/
│   │
│   ├── app/
│   │   ├── booking/
│   │   ├── cek-booking/
│   │   ├── kendaraan/
│   │   │   └── [id]/
│   │   ├── layanan/
│   │   ├── tentang/
│   │   ├── api/
│   │   ├── admin/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── booking/
│   │   │   ├── BookingForm.tsx
│   │   │   └── BookingSummary.tsx
│   │   │
│   │   ├── layout/
│   │   │   └── Navbar.tsx
│   │   │
│   │   └── vehicles/
│   │       └── VehicleCard.tsx
│   │
│   ├── lib/
│   │   ├── data.ts
│   │   ├── prisma.ts
│   │   └── utils.ts
│   │
│   ├── services/
│   │   ├── booking.service.ts
│   │   ├── vehicle.service.ts
│   │   ├── payment.service.ts
│   │   └── schedule.service.ts
│   │
│   ├── validators/
│   │   ├── booking.schema.ts
│   │   ├── payment.schema.ts
│   │   └── vehicle.schema.ts
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── public/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── PRD.md
├── SRS.md
├── DATABASE_DESIGN.md
├── SAS.md
├── AGENTS.md
└── README.md
```

Catatan:

- Struktur ini merupakan target pengembangan bertahap, bukan perintah untuk membuat seluruh folder sekaligus.
- Folder `backend/` tetap ada sesuai repository saat ini, tetapi tidak perlu digunakan untuk server terpisah selama arsitektur Next.js full-stack dipertahankan.
- `services/`, `validators/`, `prisma/`, dan `types/` merupakan folder yang direncanakan di dalam `frontend/`.
- Nama file dan komponen harus konsisten menggunakan PascalCase untuk React components.

## 3.2 Folder Responsibilities

| Folder      | Responsibility                   |
| ----------- | -------------------------------- |
| app/        | Halaman dan API routes           |
| app/api/    | HTTP endpoints                   |
| app/admin/  | Halaman administrasi             |
| components/ | Reusable UI components           |
| lib/        | Shared utilities dan konfigurasi |
| services/   | Business logic                   |
| validators/ | Validasi input                   |
| prisma/     | Database schema dan seed         |
| types/      | TypeScript types                 |
| public/     | Static assets                    |

---

# 4. FRONTEND ARCHITECTURE

## 4.1 Routing

Website menggunakan Next.js App Router.

Public routes:

| Route           | Function             |
| --------------- | -------------------- |
| /               | Homepage             |
| /layanan        | Daftar layanan       |
| /kendaraan/[id] | Detail kendaraan     |
| /booking        | Booking              |
| /cek-booking    | Pengecekan booking   |
| /tentang        | Informasi perusahaan |

Admin routes:

| Route            | Function            |
| ---------------- | ------------------- |
| /admin/login     | Login admin         |
| /admin           | Dashboard           |
| /admin/kendaraan | Manajemen kendaraan |
| /admin/booking   | Manajemen booking   |
| /admin/rute      | Manajemen rute      |
| /admin/jadwal    | Manajemen jadwal    |
| /admin/laporan   | Laporan transaksi   |

## 4.2 Component Architecture

Komponen frontend harus dibagi berdasarkan tanggung jawab.

Contoh:

```text
components/
├── layout/
│   ├── Navbar.tsx
│   └── Footer.tsx
│
├── vehicles/
│   ├── VehicleCard.tsx
│   └── VehicleList.tsx
│
├── booking/
│   ├── BookingForm.tsx
│   ├── BookingSummary.tsx
│   └── BookingStatus.tsx
│
├── seats/
│   ├── SeatMap.tsx
│   └── SeatItem.tsx
│
└── admin/
    ├── AdminSidebar.tsx
    └── DashboardCard.tsx
```

Prinsip:

- Satu komponen memiliki tanggung jawab yang jelas.
- Komponen yang digunakan berulang harus reusable.
- Business logic tidak ditempatkan seluruhnya di dalam komponen UI.
- Hindari duplikasi kode.
- Gunakan TypeScript types yang konsisten.

---

# 5. BACKEND ARCHITECTURE

## 5.1 API Design

Backend menggunakan Next.js Route Handlers.

Contoh struktur:

```text
app/api/
├── services/
│   └── route.ts
│
├── vehicles/
│   ├── route.ts
│   └── [id]/
│       └── route.ts
│
├── bookings/
│   ├── car/
│   │   └── route.ts
│   ├── bus-charter/
│   │   └── route.ts
│   └── bus-ticket/
│       └── route.ts
│
├── schedules/
│   └── route.ts
│
├── payments/
│   ├── create/
│   │   └── route.ts
│   └── webhook/
│       └── route.ts
│
└── admin/
    ├── auth/
    ├── vehicles/
    ├── bookings/
    └── schedules/
```

## 5.2 Request Flow

Setiap request harus mengikuti urutan:

```text
HTTP Request
     |
     v
Route Handler
     |
     v
Authentication / Authorization
     |
     v
Input Validation
     |
     v
Business Logic
     |
     v
Database Access
     |
     v
HTTP Response
```

## 5.3 Service Layer

Business logic dikelompokkan berdasarkan domain.

Contoh:

| Service                | Responsibility        |
| ---------------------- | --------------------- |
| vehicle.service.ts     | Mengelola kendaraan   |
| booking.service.ts     | Mengelola booking     |
| car-rental.service.ts  | Aturan rental mobil   |
| bus-charter.service.ts | Aturan sewa bus penuh |
| bus-ticket.service.ts  | Aturan tiket bus      |
| schedule.service.ts    | Mengelola jadwal      |
| payment.service.ts     | Memproses pembayaran  |

Service harus dapat digunakan oleh beberapa route handler tanpa menggandakan business logic.

---

# 6. DATABASE ARCHITECTURE

## 6.1 Database Technology

Database menggunakan PostgreSQL.

Prisma ORM digunakan untuk:

- Database queries.
- Relasi antarentitas.
- Database migrations.
- Type-safe database access.

## 6.2 Connection Flow

```text
Next.js Server
      |
      v
Prisma Client
      |
      v
PostgreSQL
```

Prisma Client harus digunakan dari server-side code.

Database credentials hanya boleh tersedia di environment server.

## 6.3 Database Domains

Database dibagi secara konseptual menjadi beberapa domain:

| Domain     | Entities                                         |
| ---------- | ------------------------------------------------ |
| Identity   | admins, customers                                |
| Catalog    | service_categories, vehicles, vehicle_prices     |
| Booking    | bookings, car_rentals, bus_charters              |
| Bus Ticket | routes, bus_schedules, booking_seats, passengers |
| Payment    | payments, payment_events                         |
| Audit      | booking_status_histories                         |

## 6.4 Transaction Management

Operasi yang melibatkan beberapa perubahan database harus menggunakan transaction.

Contoh:

- Membuat booking dan detail booking.
- Memesan beberapa kursi sekaligus.
- Mengonfirmasi pembayaran.
- Memperbarui status booking.
- Melepaskan reservasi kursi yang kedaluwarsa.

Pengecekan ketersediaan saja tidak cukup untuk mencegah pemesanan ganda. Gunakan database constraints, locking, dan transaksi yang sesuai.

---

# 7. BOOKING ARCHITECTURE

## 7.1 Car Rental

```text
Customer
   |
   v
Select Vehicle
   |
   v
Select Calendar Dates
   |
   v
Submit Booking
   |
   v
Validate Input
   |
   v
Check Vehicle Availability
   |
   v
Calculate Price
   |
   v
Create Booking
   |
   v
Save Car Rental Detail
   |
   v
Payment Process
```

Perhitungan harga dilakukan di backend.

## 7.2 Bus Charter

```text
Customer
   |
   v
Select Bus
   |
   v
Select Rental Dates
   |
   v
Submit Booking
   |
   v
Check Bus Availability
   |
   v
Check Passenger Capacity
   |
   v
Calculate Charter Price
   |
   v
Create Booking
   |
   v
Payment Process
```

Satu bus digunakan untuk satu transaksi charter pada periode yang telah disepakati.

## 7.3 Bus Ticket

```text
Customer
   |
   v
Select Route
   |
   v
Select Schedule
   |
   v
Load Seat Availability
   |
   v
Select Seats
   |
   v
Enter Passenger Details
   |
   v
Reserve Seats Temporarily
   |
   v
Create Booking
   |
   v
Payment Process
   |
   v
Confirm Seats
   |
   v
Generate Digital Tickets
```

Setiap kursi harus memiliki identitas penumpang dan tiket masing-masing.

---

# 8. PAYMENT ARCHITECTURE

## 8.1 Payment Integration

Payment Gateway Sandbox digunakan sebagai provider simulasi.

Integrasi harus dilakukan melalui backend.

```text
Customer
   |
   v
Create Payment Request
   |
   v
Backend
   |
   v
Payment Gateway Sandbox
   |
   v
Payment Instruction
   |
   v
Customer Completes Payment
   |
   v
Provider Webhook
   |
   v
Backend Verification
   |
   v
Update Payment Status
   |
   v
Update Booking Status
   |
   v
Generate Ticket / Invoice
```

## 8.2 Payment Security

- Secret key tidak boleh dikirim ke browser.
- Status pembayaran tidak boleh ditentukan hanya oleh frontend.
- Webhook harus diverifikasi.
- Event yang sama tidak boleh diproses berulang.
- Nominal pembayaran harus diverifikasi.
- Setiap perubahan status harus dicatat.

## 8.3 Payment Provider Abstraction

Buat interface payment provider agar implementasi provider dapat diganti tanpa mengubah seluruh business logic.

Contoh konsep:

```typescript
interface PaymentProvider {
  createPayment(input: CreatePaymentInput): Promise<PaymentResult>;

  verifyWebhook(
    payload: unknown,
    signature: string,
  ): Promise<VerifiedPaymentEvent>;
}
```

Implementasi provider sandbox harus mengikuti interface tersebut.

---

# 9. AUTHENTICATION AND AUTHORIZATION

## 9.1 Customer

Customer tidak wajib memiliki akun.

Akses booking dilakukan menggunakan:

- Booking code.
- Nomor WhatsApp atau mekanisme verifikasi lainnya.

Jangan menampilkan informasi pribadi pelanggan hanya berdasarkan kode booking.

## 9.2 Admin

Admin wajib login.

Sistem harus memiliki:

- Secure password hashing.
- Session management.
- Role-based authorization.
- Protected admin routes.
- Server-side permission checks.

UI yang menyembunyikan tombol admin bukan pengganti pemeriksaan otorisasi backend.

---

# 10. SECURITY ARCHITECTURE

Keamanan diterapkan di setiap lapisan.

| Layer       | Security                                        |
| ----------- | ----------------------------------------------- |
| Frontend    | Form validation dan safe rendering              |
| API         | Input validation, authentication, rate limiting |
| Service     | Business rule validation                        |
| Database    | Constraints, transactions, access control       |
| Payment     | Webhook verification, idempotency               |
| Environment | Secret management                               |

Aturan tambahan:

- Jangan mempercayai harga dari browser.
- Jangan mengekspos database credentials.
- Jangan mengirim data sensitif dalam error response.
- Batasi akses data KTP.
- Gunakan CAPTCHA atau mekanisme anti-bot pada endpoint yang rentan.
- Terapkan logging tanpa menyimpan data sensitif secara tidak perlu.

---

# 11. ERROR HANDLING AND LOGGING

## 11.1 Error Handling

API harus memiliki format respons yang konsisten.

Contoh:

```json
{
  "success": false,
  "message": "Vehicle is unavailable.",
  "code": "VEHICLE_UNAVAILABLE"
}
```

## 11.2 Logging

Log dapat mencatat:

- Request penting.
- Error aplikasi.
- Perubahan status booking.
- Hasil pemrosesan webhook.
- Aktivitas administrasi.

Jangan mencatat:

- Password.
- Secret key.
- Informasi pembayaran rahasia.
- Nomor KTP secara utuh.

---

# 12. ENVIRONMENT CONFIGURATION

Konfigurasi rahasia disimpan di `.env`.

Contoh `.env.example`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

AUTH_SECRET="replace-with-secure-secret"

PAYMENT_PROVIDER="sandbox"
PAYMENT_SERVER_KEY=""
PAYMENT_CLIENT_KEY=""
PAYMENT_WEBHOOK_SECRET=""

APP_URL="http://localhost:3000"
```

Ketentuan:

- `.env` tidak boleh masuk Git.
- `.env.example` boleh masuk Git.
- Gunakan environment variable server-side untuk secret.
- Jangan menggunakan prefix NEXT*PUBLIC* untuk secret.

---

# 13. DEPLOYMENT ARCHITECTURE

Target deployment:

```text
                INTERNET
                   |
                   v
              WEB HOSTING
                   |
                   v
             NEXT.JS APP
              /       \
             /         \
            v           v
       PostgreSQL    External APIs
                       |
                +------+------+
                |             |
                v             v
             Payment      WhatsApp
             Gateway        API
```

Komponen deployment:

- Next.js application hosting.
- PostgreSQL database hosting.
- Environment configuration.
- Payment gateway sandbox.
- Optional WhatsApp integration.

Development dan production harus menggunakan environment yang berbeda.

---

# 14. FUTURE MOBILE APPLICATION

Arsitektur harus memungkinkan aplikasi mobile menggunakan backend yang sama.

Target konsep:

```text
          WEB CLIENT          MOBILE CLIENT
              |                    |
              +---------+----------+
                        |
                        v
                   NEXT.JS API
                        |
                        v
                  BUSINESS LOGIC
                        |
                        v
                    POSTGRESQL
```

Aplikasi mobile tidak boleh mengakses database secara langsung.

Mobile application hanya berkomunikasi melalui API backend yang memiliki autentikasi dan otorisasi sesuai kebutuhan.

---

# 15. ARCHITECTURE PRINCIPLES

Prinsip yang wajib diikuti:

1. Separation of Concerns: setiap bagian memiliki tanggung jawab yang jelas.
2. Single Responsibility: satu modul memiliki tanggung jawab utama yang terdefinisi.
3. Reusability: hindari duplikasi business logic.
4. Type Safety: gunakan TypeScript untuk menjaga konsistensi tipe data.
5. Server-side Validation: validasi penting harus dilakukan di backend.
6. Database Integrity: gunakan constraint dan transaction.
7. Security by Design: keamanan diperhitungkan sejak awal.
8. Maintainability: kode mudah dibaca, diuji, dan dikembangkan.
9. API Reusability: API dapat digunakan oleh web maupun mobile.
10. Simplicity: jangan menambah kompleksitas tanpa kebutuhan yang jelas.

---

# 16. DOCUMENT REFERENCES

Dokumen arsitektur ini harus dibaca bersama:

- PRD.md
- SRS.md
- DATABASE_DESIGN.md
- AGENTS.md
- TASKS.md

Jika implementasi berbeda dari rancangan, perubahan harus didokumentasikan.

---

**End of System Architecture Specification — RentalKita v1.0.0**
