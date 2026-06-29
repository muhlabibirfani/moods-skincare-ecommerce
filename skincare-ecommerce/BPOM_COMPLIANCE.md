# BPOM Compliance & Verification Guide

## Overview
Moods adalah platform e-commerce skincare yang mematuhi regulasi **BPOM (Badan Pengawas Obat dan Makanan)** Indonesia. Setiap produk harus terdaftar dan terverifikasi di BPOM sebelum dapat dijual.

## Important Note ⚠️
**BPOM tidak menyediakan API publik** untuk auto-fetch data produk secara real-time. Portal `cekbpom.pom.go.id` adalah pencarian manual, bukan API terbuka.

**JANGAN SCRAPING** data BPOM langsung (berisiko melanggar Terms of Service & tidak reliable).

## Data Model

Setiap produk memiliki 3 field BPOM tambahan:

```typescript
interface Product {
  // ... fields lain ...
  
  // BPOM Compliance
  bpomNumber: string;        // e.g., "NA18211240001"
  bpomVerifiedAt?: string;   // e.g., "2024-06-15"
  bpomStatus: 'verified' | 'pending' | 'unverified';
}
```

### Field Explanations

- **bpomNumber**: Nomor registrasi BPOM
  - Format: `NA` + 14 digits (contoh: `NA18211240001`)
  - Wajib diisi (tidak boleh kosong atau dummy)
  - Harus valid sesuai database BPOM resmi

- **bpomVerifiedAt**: Tanggal terakhir admin melakukan verifikasi manual
  - Format: `YYYY-MM-DD` (ISO 8601)
  - Optional, tapi recommended untuk audit trail

- **bpomStatus**: Status verifikasi produk
  - `verified` - Sudah dicek & valid, boleh dijual
  - `pending` - Sedang menunggu verifikasi admin
  - `unverified` - Belum diverifikasi (tidak tampil di katalog publik)

## UI/UX Implementation

### Product Detail Page
Menampilkan BPOM information secara prominent:

```
┌─────────────────────────────────────┐
│ [BPOM Terdaftar ✓]  [New] [Bestseller]│
│                                       │
│ Gentle Cleanser                       │
│ pH-balanced cleansing milk            │
│                                       │
│ ★★★★★ 4.8 (124 reviews)             │
│ Rp 89.000                             │
│                                       │
│ ... product details ...               │
│                                       │
├─────────────────────────────────────┤
│ ✓ Dermatologically Tested             │
│ ✓ Cruelty-Free                        │
│ ✓ BPOM Approved                       │
│                                       │
│ Nomor BPOM: NA 18211240001            │
│ [Cek Keaslian di BPOM →]              │
└─────────────────────────────────────┘
```

### Product Listing / Catalog
Menampilkan BPOM badge di sudut kiri atas kartu produk:

```
┌──────────────────────────┐
│ [BPOM ✓] [Bestseller]    │ ← green badge
│                          │
│  [Product Image Area]    │
│                          │
│ Gentle Cleanser          │
│ ★★★★★ (124)            │
│ Rp 89.000                │
│ [Lihat Detail]           │
└──────────────────────────┘
```

### Filtering & Visibility
- ✅ Hanya produk dengan `bpomStatus === 'verified'` yang ditampilkan di katalog publik
- ✅ Produk dengan status `pending` atau `unverified` TIDAK tampil (level filtering di data/API, bukan UI hide)
- ✅ Admin interface (dashboard) bisa lihat semua status untuk management

## Admin Interface Checklist

Ketika admin menambah produk baru, form harus include:

- [ ] **Nomor BPOM** field (required, text input)
  - Validasi format: `NA` + 14 digits menggunakan regex: `/^NA\d{14}$/`
  - Show error jika format salah
  
- [ ] **Status BPOM** dropdown (default: `pending`)
  - Options: Verified, Pending, Unverified
  
- [ ] **Verified Date** field (optional, date picker)
  - Pre-populate dengan hari ini jika admin set status ke `verified`
  
- [ ] **Reminder text** yang jelas:
  ```
  ⚠️ Pastikan nomor BPOM sudah dicek manual di cekbpom.pom.go.id 
     sebelum set status jadi "Verified" dan produk dipublish.
  ```
  
- [ ] **Link ke BPOM Search**
  - Button/link "Cek di BPOM" → buka `https://cekbpom.pom.go.id` di tab baru

## Manual Verification Process

**Step-by-step untuk admin:**

1. Admin input nomor BPOM produk dari dokumen resmi manufacturer
2. Admin buka `cekbpom.pom.go.id` di browser terpisah
3. Admin search nomor BPOM tersebut di portal BPOM
4. Admin compare hasil search dengan data produk (nama, bahan, dll harus match)
5. Jika match ✓, admin set status menjadi `verified` + input tanggal
6. Jika tidak match ✗, admin reject / set status `unverified`
7. Save & publish produk

## Utility Functions

### `isValidBPOMNumber(bpomNumber: string): boolean`
Validate format BPOM number.

```typescript
import { isValidBPOMNumber } from '@/lib/utils';

isValidBPOMNumber('NA18211240001'); // true
isValidBPOMNumber('NA000000000000'); // true (format valid tapi isi belum dicheck)
isValidBPOMNumber('NA1234567'); // false (terlalu pendek)
```

### `formatBPOMNumber(bpomNumber: string): string`
Format BPOM number untuk display dengan spasi.

```typescript
import { formatBPOMNumber } from '@/lib/utils';

formatBPOMNumber('NA18211240001'); // "NA 18211240001"
```

### `getBPOMVerificationURL(): string`
Get URL ke portal BPOM.

```typescript
import { getBPOMVerificationURL } from '@/lib/utils';

const url = getBPOMVerificationURL(); // "https://cekbpom.pom.go.id"
window.open(url, '_blank');
```

## DO's ✅

- ✅ Wajibkan field nomor BPOM saat admin input produk baru
- ✅ Tampilkan badge "BPOM Terdaftar ✓" jelas di product detail & listing
- ✅ Sediakan link manual ke `cekbpom.pom.go.id` untuk transparansi customer
- ✅ Filter/sembunyikan dari katalog publik produk yang `bpomStatus` belum verified
- ✅ Simpan `bpomVerifiedAt` date untuk audit trail
- ✅ Gunakan regex validation untuk format BPOM number
- ✅ Tampilkan BPOM number dengan clear formatting (e.g., "NA 18211240001")
- ✅ Provide reminder/warning di admin form tentang manual verification

## DON'Ts ❌

- ❌ JANGAN build fitur "auto cek BPOM" yang scraping `cekbpom.pom.go.id`
- ❌ JANGAN tampilkan produk ke customer sebelum nomor BPOM-nya verified oleh admin
- ❌ JANGAN izinkan nomor BPOM dummy/placeholder di production (e.g., "NA000000000000")
- ❌ JANGAN skip field BPOM number saat input produk
- ❌ JANGAN embed BPOM data dari scraping otomatis (not reliable + against TOS)
- ❌ JANGAN forget to validate BPOM number format di backend + frontend

## Testing Checklist

- [ ] Produk dengan `bpomStatus='verified'` tampil di public catalog
- [ ] Produk dengan `bpomStatus='pending'` atau `'unverified'` TIDAK tampil di public catalog
- [ ] BPOM badge tampil dengan benar di product card & detail page
- [ ] Link "Cek Keaslian di BPOM" buka `cekbpom.pom.go.id` di tab baru
- [ ] Nomor BPOM ditampilkan dengan format rapi (e.g., "NA 18211240001")
- [ ] Admin form validate BPOM number format (regex check)
- [ ] Admin tidak bisa publish produk tanpa BPOM number
- [ ] Verified date auto-fill jika status diubah ke "verified"

## Reference Links

- **BPOM Official Portal**: https://cekbpom.pom.go.id
- **BPOM Number Format**: NA + 14 digits (contoh: NA18211240001)
- **Type of BPOM Registration**: 
  - NA = Notification Number (untuk kosmetika)
  - R = Registration Number (untuk obat)

## Future Enhancements

- [ ] Integrate dengan BPOM API (jika mereka release public API di masa depan)
- [ ] Implement automatic alerts jika produk mendekati expired registration
- [ ] Add batch import untuk multiple BPOM numbers
- [ ] Create admin dashboard untuk monitor BPOM compliance status
- [ ] Add email notification ke admin saat ada update BPOM status
- [ ] Implement audit logging untuk semua BPOM verifications

---

**Last Updated**: 2024-06-23  
**Version**: 1.0
