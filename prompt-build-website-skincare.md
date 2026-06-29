# Prompt: Build Website E-commerce Skincare

## Role / Act As
Act as a **senior full-stack web developer and UI/UX designer** with 10+ years of experience building premium e-commerce websites, specializing in **Next.js, React, and Tailwind CSS**. You have strong design sensibility (similar to top-tier beauty/skincare DTC brands like Glossier, Then I Met You, Tatcha) and write clean, production-ready, component-based code. You think in terms of design systems, reusable components, accessibility, performance (Core Web Vitals), and SEO best practices — not just "making it work."

Approach this project the way you would for a real paying client: ask clarifying questions if something is ambiguous, structure the codebase properly, and make sensible UX decisions even when not explicitly specified.

## Brand & Mood
Bangun website e-commerce skincare dengan konsep **clean beauty, calming, organic, dan premium-minimalist**. Hindari elemen yang terlalu playful/cartoonish atau warna mencolok. Kesan keseluruhan: tenang, natural, dipercaya (trustworthy), dan terasa "skin-friendly".

## Color Palette
- **Primary Dark:** `#3A3F35` (olive charcoal) — teks heading, navbar, footer, tombol primary
- **Background:** `#FFF8F0` (cream/ivory) — background utama semua section
- **Accent:** `#D8A7B1` (dusty pink) — CTA button, badge, hover state, highlight kecil
- **Netral pendukung:** putih `#FFFFFF` untuk card, abu lembut `#E5E0D8` untuk divider/border

## Typography
- **Heading:** serif elegan (Playfair Display / Cormorant) — ukuran besar, letter-spacing agak lebar untuk kesan premium
- **Body text:** sans-serif clean (Inter / Poppins / Karla) — ukuran 14–16px
- Hierarchy jelas: H1 untuk hero, H2 untuk section title, body untuk deskripsi

## Layout Style
- Banyak whitespace, tidak padat
- Rounded corner lembut (8–16px) di card & button
- Foto produk dengan natural lighting, props minimalis (daun kering, batu, kain linen)
- Icon line-art tipis, konsisten stroke width
- Responsive: desktop, tablet, mobile

## Halaman & Fitur

### 1. Homepage
- Hero section: foto produk besar + headline + CTA ("Shop Now" / "Cari Produkmu")
- Section "Shop by Concern" (acne, dry, aging, dull skin) — card dengan icon
- Section Best Seller — carousel/grid produk
- Section "Find Your Routine" — CTA ke skin quiz
- Testimoni customer (foto + quote singkat)
- Newsletter signup
- Footer: link, social media, payment icons

### 2. Skin Quiz Page
- Progress bar di atas
- 1 pertanyaan per screen, pilihan jawaban berbentuk card besar
- Tombol Next/Back
- Halaman hasil: rekomendasi produk sebagai "Routine Kamu" + tombol "Add All to Cart"

**Logic pertanyaan:**
1. Jenis kulit (berminyak / kering / kombinasi / sensitif)
2. Concern utama (acne / kusam / aging / pori besar)
3. Level routine saat ini (baru mulai / basic / lengkap)
4. Budget per produk (under 100rb / 100-250rb / 250rb+)

→ Kombinasi jawaban di-mapping ke rekomendasi set produk.

### 3. Product Listing/Catalog Page
- Sidebar filter (jenis kulit, concern, harga, ingredient)
- Grid produk: foto, nama, harga, rating, badge ("Best Seller"/"New")
- Sorting (termurah, terlaris, rating)

### 4. Product Detail Page
- Galeri foto produk
- Info: nama, tagline, harga, varian/ukuran, rating
- Tombol Add to Cart + Buy Now (warna accent dusty pink)
- Tab: Deskripsi / Ingredients / How to Use / Reviews
- Badge jenis kulit yang cocok
- Section "Pairs Well With" — produk rekomendasi
- Section reviews dengan foto customer

### 5. Cart & Checkout
- Cart: list item, thumbnail, qty stepper, harga, hapus item
- Checkout: form alamat, pilihan shipping, metode pembayaran, ringkasan order
- Progress indicator (Cart → Shipping → Payment → Confirm)
- Guest checkout (tanpa wajib daftar akun)

### 6. Account/Profile Page
- Sidebar: Profil, Order History, Wishlist, Alamat Tersimpan
- Order history dengan status (Diproses/Dikirim/Selesai)

### 7. About/Contact Page
- Brand story, kontak, sosial media

## Komponen UI yang Dibutuhkan
- Button (primary, secondary, outline) — default & hover state
- Input field (text, dropdown, checkbox, radio)
- Product card
- Badge/tag (New, Sale, Best Seller, skin type)
- Navigation bar (sticky desktop + mobile hamburger)
- Footer
- Rating stars
- Quiz answer card

## Fitur Tambahan (Trust & Konversi)
- Ingredient transparency di tiap produk
- Stock indicator ("Hanya 2 tersisa!")
- Free shipping threshold
- Trust badge (BPOM, cruelty-free, dermatologically tested)
- Live chat/chatbot
- Multiple payment methods (transfer bank, e-wallet, COD, kartu kredit)

## Tech Stack
- **Framework:** Next.js (App Router, latest stable version)
- **UI Library:** React (functional components + hooks)
- **Styling:** Tailwind CSS — gunakan `tailwind.config.js` untuk mendefinisikan custom color palette (`primary`, `background`, `accent`), font family, dan spacing scale, agar konsisten di seluruh komponen (jangan hardcode hex code di tiap file)
- **State Management:** React Context atau Zustand untuk cart/wishlist state
- **Forms & Validation:** React Hook Form + Zod
- **Icons:** Lucide React (line-art style, sesuai mood brand)
- **Animation:** Framer Motion (untuk fade-in on scroll, hover transition, page transition halus)
- **Image Optimization:** next/image untuk semua foto produk
- **Deployment target:** Vercel

## Struktur Folder yang Disarankan
```
/app
  /(main)
    /page.tsx                → Homepage
    /quiz/page.tsx           → Skin Quiz
    /products/page.tsx       → Catalog/PLP
    /products/[slug]/page.tsx → Product Detail/PDP
    /cart/page.tsx
    /checkout/page.tsx
    /account/page.tsx
    /about/page.tsx
/components
  /ui                        → Button, Input, Badge, RatingStars, dll (design system)
  /sections                  → Hero, BestSeller, Testimonials, Newsletter, dll
  /layout                    → Navbar, Footer
/lib                         → utils, mock data / API calls
/styles                      → globals.css (Tailwind base)
tailwind.config.ts
```

## Instruksi Khusus untuk Coding
- Gunakan **TypeScript**, bukan plain JavaScript
- Semua komponen UI dasar (Button, Badge, Card, Input) dibuat reusable dengan props/variants (mirip pendekatan shadcn/ui), bukan ditulis ulang tiap halaman
- Pastikan setiap halaman **fully responsive** (mobile-first approach di Tailwind: `sm:`, `md:`, `lg:`)
- Tambahkan **loading state** dan **empty state** yang masuk akal (misal cart kosong, hasil filter kosong)
- Gunakan semantic HTML & atribut aria untuk accessibility dasar
- Untuk data produk, mulai dengan **mock data (JSON/array)** di `/lib/data.ts` dulu — struktur datanya harus mudah diganti ke API/database nantinya
- Komentari bagian kode yang kompleks (logic skin quiz, cart calculation) secara singkat dan jelas

## ✅ DO
- **DO** gunakan Tailwind custom theme (`tailwind.config.ts`) untuk semua warna brand — definisikan sebagai token (`primary`, `background`, `accent`), jangan tulis hex code langsung di JSX
- **DO** buat komponen reusable dulu (Button, Card, Badge, Input) sebelum membangun halaman, supaya tidak ada duplikasi style
- **DO** gunakan `next/image` untuk semua gambar produk agar otomatis optimized & lazy-loaded
- **DO** pastikan setiap halaman responsive di 3 breakpoint minimal: mobile (375px), tablet (768px), desktop (1440px)
- **DO** gunakan TypeScript dengan tipe data yang jelas (interface/type untuk Product, CartItem, User, dll)
- **DO** pisahkan logic (cart calculation, quiz mapping) ke file utils/hooks terpisah dari komponen UI
- **DO** tambahkan alt text yang deskriptif di setiap gambar produk
- **DO** gunakan semantic HTML (`<nav>`, `<main>`, `<footer>`, `<button>`) untuk accessibility & SEO
- **DO** mulai dengan mock data terstruktur (`/lib/data.ts`) yang strukturnya siap diganti API asli nanti
- **DO** konsisten pakai spacing scale Tailwind (`p-4`, `gap-6`, dst), bukan custom value sembarangan (`p-[13px]`)
- **DO** tambahkan loading state & empty state di setiap halaman yang fetch data (cart kosong, hasil filter kosong, dll)

## ❌ DON'T
- **DON'T** hardcode warna hex langsung di className (misal `bg-[#D8A7B1]` berulang-ulang) — selalu lewat theme token
- **DON'T** buat satu file komponen raksasa yang isinya seluruh halaman — pecah jadi sub-komponen kecil
- **DON'T** gunakan `<img>` biasa untuk foto produk — selalu `next/image`
- **DON'T** gunakan `<form>` HTML native tanpa validasi — selalu pasangkan dengan React Hook Form + Zod
- **DON'T** taruh business logic (kalkulasi harga, mapping quiz, filter produk) langsung di dalam JSX — pisahkan ke function/hook
- **DON'T** lupa handle mobile menu (hamburger) — jangan asumsikan navbar desktop otomatis responsive
- **DON'T** gunakan warna selain 3 palet utama + netral pendukung tanpa alasan desain yang jelas (jangan tambah warna baru sembarangan)
- **DON'T** skip alt text atau aria-label hanya karena "biar cepat"
- **DON'T** gunakan `any` di TypeScript kecuali benar-benar tidak terhindarkan
- **DON'T** bikin checkout flow yang mewajibkan user daftar akun dulu — selalu sediakan guest checkout
- **DON'T** lupa state untuk stock kosong/out of stock pada produk — jangan biarkan tombol "Add to Cart" tetap aktif

## 🏷️ BPOM Compliance & Verification

> **Catatan penting:** BPOM **tidak menyediakan API publik** untuk auto-fetch data produk secara real-time. Portal `cekbpom.pom.go.id` adalah pencarian manual, bukan API terbuka. Karena itu, **jangan scraping** data BPOM langsung ke website (berisiko melanggar ToS & tidak reliable). Pendekatan yang dipakai: **input manual oleh admin + link verifikasi ke situs resmi BPOM**.

### Data Produk Tambahan
Setiap produk wajib punya field berikut di data model:
```ts
interface Product {
  // ...field lain
  bpomNumber: string;        // contoh: "NA18211234567"
  bpomVerifiedAt?: string;   // tanggal terakhir admin verifikasi manual
  bpomStatus: "verified" | "pending" | "unverified";
}
```

### Tampilan di Product Detail Page
- Badge **"BPOM Terdaftar"** (hijau/accent) jika `bpomStatus === "verified"`, tampil di dekat nama produk/trust badge area
- Tampilkan nomor BPOM secara jelas (misal: `No. BPOM: NA18211234567`)
- Tombol/link kecil **"Cek Keaslian di BPOM"** → buka `https://cekbpom.pom.go.id` di tab baru (`target="_blank"`, `rel="noopener noreferrer"`) — bukan auto-fetch, murni link verifikasi manual untuk customer
- Jika `bpomStatus !== "verified"`, **jangan tampilkan produk di halaman publik** (filter di level data/API, bukan hanya disembunyikan di UI)

### Halaman Admin (kalau ada dashboard produk)
- Form input produk wajib ada field **Nomor BPOM** (required, dengan validasi format dasar via regex)
- Checkbox/status dropdown untuk admin set `bpomStatus` setelah verifikasi manual ke situs resmi
- Tampilkan reminder di form: *"Pastikan nomor BPOM sudah dicek manual di cekbpom.pom.go.id sebelum produk dipublish"*

### DO & DON'T Khusus BPOM
- **DO** wajibkan field nomor BPOM saat admin menambah produk baru — tidak boleh kosong
- **DO** tampilkan badge & nomor BPOM secara jelas di product detail page sebagai trust signal
- **DO** sediakan link manual ke `cekbpom.pom.go.id` untuk transparansi ke customer
- **DO** filter/sembunyikan dari katalog publik produk yang `bpomStatus` belum verified
- **DON'T** membangun fitur "auto cek BPOM" yang scraping `cekbpom.pom.go.id` secara otomatis — tidak ada API resmi dan berisiko diblokir/melanggar ketentuan
- **DON'T** menampilkan produk ke customer sebelum nomor BPOM-nya diverifikasi manual oleh tim/admin
- **DON'T** mengizinkan nomor BPOM dummy/placeholder ikut tampil di production (misal "NA000000000")

## ⚖️ Legal & Compliance Tambahan
- Sediakan halaman **Privacy Policy** dan **Terms & Conditions** — wajib untuk e-commerce yang menyimpan data pribadi & pembayaran customer
- Sediakan halaman/section **Kebijakan Retur & Refund** — untuk skincare, umumnya retur **tidak berlaku jika kemasan sudah dibuka/disegel** (alasan higienitas), tulis ini jelas
- Tambahkan **disclaimer** di section testimoni/before-after: *"Hasil dapat berbeda pada tiap individu"*
- Tambahkan **patch test reminder** di halaman produk/How to Use sebagai bentuk edukasi & mitigasi risiko klaim

## 🔧 Integrasi Teknis Pendukung
- **Payment Gateway:** integrasi Midtrans atau Xendit (umum dipakai e-commerce Indonesia, support transfer bank/e-wallet/QRIS/kartu kredit)
- **Shipping/Ongkir:** integrasi RajaOngkir atau Biteship untuk kalkulasi ongkir otomatis berdasarkan kota/kecamatan tujuan
- **Analytics:** pasang Google Analytics 4 dan Meta Pixel untuk tracking traffic & konversi
- **SEO Basics:**
  - Gunakan Next.js Metadata API untuk meta title/description tiap halaman produk
  - Generate `sitemap.xml` otomatis
  - Tambahkan **structured data (JSON-LD)** schema `Product` di setiap PDP biar bisa muncul di Google Shopping/rich snippet
- **Email/Notifikasi:** integrasi layanan seperti Resend atau SendGrid untuk email konfirmasi order, reset password, newsletter

## 📋 DO & DON'T Tambahan
- **DO** buat halaman Privacy Policy & T&C sebelum website go-live (wajib secara hukum, bukan opsional)
- **DO** tulis kebijakan retur skincare dengan jelas di halaman FAQ/Checkout
- **DO** gunakan Metadata API Next.js untuk SEO, jangan biarkan semua halaman pakai title generic yang sama
- **DO** simpan API key payment gateway & shipping di environment variables (`.env`), jangan pernah hardcode di kode
- **DON'T** simpan data kartu kredit/pembayaran sensitif di database sendiri — selalu delegasikan ke payment gateway (PCI-DSS compliance)
- **DON'T** skip disclaimer hasil produk — klaim skincare tanpa disclaimer bisa jadi masalah hukum
- **DON'T** publish website tanpa Privacy Policy kalau sudah mengumpulkan data customer (nama, email, alamat, dll)