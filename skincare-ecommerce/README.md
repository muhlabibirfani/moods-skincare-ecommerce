# Moods - Premium Skincare E-Commerce

Sebuah website e-commerce skincare premium yang dibangun dengan Next.js, React, dan Tailwind CSS. Website ini menampilkan konsep clean beauty dengan design minimalist yang elegan.

## 🎨 Features

### Pages
- **Homepage** - Hero section, produk terbaik, testimonial pelanggan
- **Product Catalog** - Filter berdasarkan skin type, concern, harga, dengan sorting
- **Product Detail** - Galeri produk, ingredients, how-to-use, reviews
- **Skin Quiz** - 4 pertanyaan untuk merekomendasikan routine yang cocok
- **Shopping Cart** - Kelola item, quantity, kalkulasi total
- **Checkout** - Multi-step checkout (shipping, payment, confirm)
- **Account** - Profile, order history, wishlist, saved addresses
- **About & Contact** - Informasi brand dan form kontak

### Components & Features
- ✅ Reusable UI components (Button, Badge, Card, Input, Select, RatingStars)
- ✅ Responsive design (mobile-first)
- ✅ Smooth animations dengan Framer Motion
- ✅ State management dengan Zustand (cart & wishlist)
- ✅ Advanced product filtering & sorting
- ✅ Multi-step checkout flow
- ✅ Skin quiz dengan rekomendasi produk
- ✅ Product recommendations ("Pairs Well With")
- ✅ TypeScript untuk type safety
- ✅ Tailwind CSS dengan custom theme colors

## 🎨 Design System

### Color Palette
- **Primary Dark**: `#3A3F35` (olive charcoal)
- **Background**: `#FFF8F0` (cream/ivory)
- **Accent**: `#D8A7B1` (dusty pink)
- **Neutral**: Gradasi abu-abu lembut

### Typography
- **Display**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Components
- Soft rounded corners (8-16px)
- Generous whitespace
- Light shadows & hover effects
- Mobile-responsive grid system

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

1. **Navigate to project folder**
```bash
cd skincare-ecommerce
```

2. **Install dependencies**
```bash
npm install
# atau
yarn install
```

3. **Run development server**
```bash
npm run dev
# atau
yarn dev
```

4. **Open browser**
Buka [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## Backend API

Backend ringan sudah tersedia lewat Next.js Route Handlers, jadi tetap bisa deploy langsung ke Vercel.

### Endpoints
- `GET /api/products` - daftar produk publik yang BPOM verified
- `GET /api/products/:id` - detail produk publik
- `POST /api/orders` - membuat order demo dari checkout
- `POST /api/payments/midtrans` - membuat transaksi Midtrans Snap dari checkout
- `POST /api/payments/midtrans/notification` - menerima webhook status pembayaran Midtrans
- `POST /api/contact` - menerima pesan contact form
- `POST /api/newsletter` - menerima signup newsletter
- `POST /api/admin/products/validate` - validasi payload produk admin, termasuk nomor BPOM

### Catatan Backend
- Validasi request memakai Zod di `lib/api-schemas.ts`.
- Order calculation dan stock check demo ada di `lib/backend.ts`.
- Data belum disimpan ke database permanen; endpoint saat ini siap menjadi layer API sebelum integrasi Prisma/PostgreSQL, Supabase, atau backend service lain.
- Midtrans Snap sudah dipanggil saat `MIDTRANS_SERVER_KEY` diisi. Shipping dan email provider masih disiapkan lewat `.env.example`, tetapi belum memanggil RajaOngkir/Biteship/Resend secara real.

### Midtrans
Checkout menggunakan Midtrans Snap untuk metode transfer, e-wallet, dan kartu. COD tetap memakai order endpoint lokal.

Environment yang diperlukan:
```env
PAYMENT_PROVIDER=midtrans
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=SB-Mid-server-...
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Webhook notification URL di dashboard Midtrans:
```text
https://domainkamu.com/api/payments/midtrans/notification
```

## 📁 Project Structure

```
skincare-ecommerce/
├── app/
│   ├── (main)/
│   │   ├── page.tsx                    # Homepage
│   │   ├── products/
│   │   │   ├── page.tsx               # Product listing
│   │   │   └── [slug]/page.tsx        # Product detail
│   │   ├── quiz/page.tsx              # Skin quiz
│   │   ├── cart/page.tsx              # Shopping cart
│   │   ├── checkout/page.tsx          # Checkout flow
│   │   ├── account/page.tsx           # User account
│   │   ├── about/page.tsx             # About page
│   │   └── contact/page.tsx           # Contact page
│   └── layout.tsx                      # Root layout
├── components/
│   ├── ui/                             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── RatingStars.tsx
│   ├── sections/                       # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── ShopByConcern.tsx
│   │   ├── BestSellerSection.tsx
│   │   ├── QuizCTASection.tsx
│   │   └── TestimonialSection.tsx
│   └── layout/                         # Layout components
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   ├── data.ts                         # Mock product data
│   ├── store.ts                        # Zustand stores
│   └── utils.ts                        # Utility functions
├── styles/
│   └── globals.css                     # Global styles
├── tailwind.config.ts                  # Tailwind config
├── next.config.js                      # Next.js config
└── package.json
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Language**: TypeScript

## 📦 Dependencies

```json
{
  "next": "^14.0.0",
  "react": "^18.2.0",
  "tailwindcss": "^3.3.0",
  "framer-motion": "^10.16.4",
  "zustand": "^4.4.1",
  "lucide-react": "^0.292.0",
  "react-hook-form": "^7.48.0",
  "zod": "^3.22.4"
}
```

## 🎯 Key Features Explained

### 1. Product Filtering
- Filter berdasarkan jenis kulit, concern, dan harga
- Real-time filtering dengan sorting options
- Reset filter button

### 2. Skin Quiz
- 4 pertanyaan progresif
- Progress bar visual
- Rekomendasi produk berdasarkan jawaban
- Add all to cart functionality

### 3. Shopping Cart
- State management dengan Zustand
- Real-time cart count di navbar
- Quantity stepper
- Auto-calculate total & shipping

### 4. Checkout Flow
- 3-step process: Shipping → Payment → Confirm
- Form validation
- Order summary sidebar
- Multiple payment methods

### 5. Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hamburger menu untuk mobile
- Touch-friendly buttons & inputs

## 🎨 Customization

### Change Color Theme
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#YOUR_COLOR',
  accent: '#YOUR_COLOR',
  background: '#YOUR_COLOR',
}
```

### Add New Products
Edit `lib/data.ts` dan tambahkan ke `products` array.

### Modify Font
Edit `tailwind.config.ts` untuk mengubah `fontFamily`.

## 🚀 Deployment

### Deploy ke Vercel (Recommended)

1. Push code ke GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import project
4. Vercel akan auto-detect Next.js
5. Deploy!

```bash
npm run build  # Local testing
npm start      # Run production build
```

## 📝 Notes

- Mock data digunakan untuk products - siap diganti API real
- Cart data tersimpan di browser (Zustand) - integrate dengan database nanti
- Images adalah placeholders - replace dengan actual product images
- Checkout tidak benar-benar process pembayaran - integrate payment gateway nanti

## 🔄 Next Steps untuk Production

1. **Backend Integration**
   - Connect to real database (Prisma/MongoDB/PostgreSQL)
   - Build API endpoints

2. **Payment Gateway**
   - Integrate Stripe, Midtrans, atau payment provider lain

3. **Authentication**
   - Add NextAuth.js untuk login/register
   - User sessions management

4. **Image Optimization**
   - Replace placeholder dengan real product images
   - Use Next.js Image component

5. **Email**
   - Order confirmation emails
   - Newsletter functionality

6. **Analytics**
   - Google Analytics integration
   - Conversion tracking

7. **SEO**
   - Meta tags optimization
   - Sitemap
   - robots.txt

## 📞 Support

Untuk pertanyaan atau support, hubungi tim development.

## 📄 License

MIT License - Feel free to use for personal & commercial projects.

---

**Created with ❤️ for clean beauty lovers**
