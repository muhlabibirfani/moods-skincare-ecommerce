export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: 'new' | 'sale' | 'bestseller';
  skinTypes: string[];
  concerns: string[];
  description: string;
  ingredients: string[];
  howToUse: string;
  stock: number;
  reviews_list?: Review[];
  pairsWith?: string[];
  // BPOM Compliance
  bpomNumber: string;
  bpomVerifiedAt?: string;
  bpomStatus: 'verified' | 'pending' | 'unverified';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  image?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

export interface QuizAnswer {
  skinType?: string;
  concern?: string;
  routineLevel?: string;
  budget?: string;
}

export const products: Product[] = [
  {
    id: 'product-1',
    name: 'Gentle Cleanser',
    tagline: 'pH-balanced cleansing milk',
    price: 89000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    rating: 4.8,
    reviews: 124,
    badge: 'bestseller',
    skinTypes: ['dry', 'sensitive', 'combination'],
    concerns: ['acne', 'dull'],
    description: 'Gentle cleansing milk yang membersihkan tanpa merusak skin barrier. Cocok untuk semua jenis kulit, terutama yang sensitif.',
    ingredients: ['Aloe Vera', 'Chamomile', 'Glycerin', 'Panthenol'],
    howToUse: 'Gunakan pagi dan malam. Aplikasikan pada wajah basah, massage lembut, bilas dengan air hangat.',
    stock: 45,
    bpomNumber: 'NA18211240001',
    bpomVerifiedAt: '2024-06-15',
    bpomStatus: 'verified',
    reviews_list: [
      {
        id: 'rev-1',
        author: 'Sarah',
        rating: 5,
        text: 'Produk terbaik untuk kulit sensitif saya! Tidak terasa perih.',
      },
      {
        id: 'rev-2',
        author: 'Lia',
        rating: 4.5,
        text: 'Bersih tanpa ketat. Rekomendasi!',
      },
    ],
    pairsWith: ['product-2', 'product-3'],
  },
  {
    id: 'product-2',
    name: 'Hydrating Toner',
    tagline: 'Essence toner untuk hidrasi maksimal',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 98,
    badge: 'new',
    skinTypes: ['dry', 'combination'],
    concerns: ['dull', 'aging'],
    description: 'Toner dengan formula lightweight yang meresap cepat. Mengandung hyaluronic acid untuk hidrasi dalam.',
    ingredients: ['Hyaluronic Acid', 'Glycerin', 'Rose Water', 'Niacinamide'],
    howToUse: 'Setelah membersihkan wajah, gunakan cotton pad atau tuang di tangan. Pat ke wajah hingga meresap.',
    stock: 32,
    bpomNumber: 'NA18211240002',
    bpomVerifiedAt: '2024-06-10',
    bpomStatus: 'verified',
    pairsWith: ['product-1', 'product-4'],
  },
  {
    id: 'product-3',
    name: 'Clear Serum',
    tagline: 'Anti-acne serum dengan salicylic acid',
    price: 165000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    rating: 4.6,
    reviews: 156,
    skinTypes: ['oily', 'combination'],
    concerns: ['acne', 'pori'],
    description: 'Serum dengan 2% salicylic acid untuk mengatasi jerawat dan memperkecil pori-pori.',
    ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Niacinamide', 'Zinc'],
    howToUse: 'Gunakan 1-2x sehari pada area yang berjerawat. Gunakan sunscreen di pagi hari.',
    stock: 28,
    bpomNumber: 'NA18211240003',
    bpomVerifiedAt: '2024-06-12',
    bpomStatus: 'verified',
    pairsWith: ['product-1', 'product-5'],
  },
  {
    id: 'product-4',
    name: 'Peptide Eye Cream',
    tagline: 'Krim mata anti-aging dengan peptide',
    price: 189000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    rating: 4.9,
    reviews: 87,
    badge: 'bestseller',
    skinTypes: ['all'],
    concerns: ['aging'],
    description: 'Krim mata dengan peptide dan retinol untuk mengatasi kerutan halus dan kantung mata.',
    ingredients: ['Peptides', 'Retinol', 'Caffeine', 'Vitamin K'],
    howToUse: 'Gunakan pagi dan malam dengan jari manis. Tepuk-tepuk lembut hingga meresap.',
    stock: 19,
    bpomNumber: 'NA18211240004',
    bpomVerifiedAt: '2024-06-08',
    bpomStatus: 'verified',
    pairsWith: ['product-2', 'product-6'],
  },
  {
    id: 'product-5',
    name: 'Glow Moisturizer',
    tagline: 'Pelembab ringan dengan niacinamide',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    rating: 4.8,
    reviews: 142,
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['dull'],
    description: 'Moisturizer gel-cream yang tidak meninggalkan rasa lengket. Bikin kulit cerah dan sehat.',
    ingredients: ['Niacinamide', 'Hyaluronic Acid', 'Vitamin C', 'Green Tea Extract'],
    howToUse: 'Gunakan pagi dan malam setelah serum. Massage ke wajah dan leher.',
    stock: 51,
    bpomNumber: 'NA18211240005',
    bpomVerifiedAt: '2024-06-13',
    bpomStatus: 'verified',
    pairsWith: ['product-1', 'product-2'],
  },
  {
    id: 'product-6',
    name: 'Sunscreen SPF50+',
    tagline: 'Broad spectrum UV protection',
    price: 135000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 203,
    badge: 'bestseller',
    skinTypes: ['all'],
    concerns: ['aging'],
    description: 'Sunscreen dengan formula ringan, matte finish. Melindungi dari UVA & UVB.',
    ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Vitamin E', 'Aloe Vera'],
    howToUse: 'Aplikasikan 15 menit sebelum outdoor. Gunakan 1/4 teaspoon untuk wajah. Reapply setiap 2 jam.',
    stock: 67,
    bpomNumber: 'NA18211240006',
    bpomVerifiedAt: '2024-06-14',
    bpomStatus: 'verified',
    pairsWith: ['product-4', 'product-5'],
  },
];

export const publicProducts = products.filter((product) => product.bpomStatus === 'verified');

export const concerns = [
  { id: 'acne', label: 'Acne-Prone', icon: 'Zap' },
  { id: 'dry', label: 'Dry Skin', icon: 'Droplet' },
  { id: 'aging', label: 'Anti-Aging', icon: 'Star' },
  { id: 'dull', label: 'Dull Skin', icon: 'Sun' },
  { id: 'pori', label: 'Pore Care', icon: 'Circle' },
];

export const skinTypes = [
  { id: 'oily', label: 'Oily' },
  { id: 'dry', label: 'Dry' },
  { id: 'combination', label: 'Combination' },
  { id: 'sensitive', label: 'Sensitive' },
  { id: 'normal', label: 'Normal' },
];

export const budgetRanges = [
  { id: 'under-100', label: 'Under 100K', min: 0, max: 100000 },
  { id: '100-250', label: '100K - 250K', min: 100000, max: 250000 },
  { id: 'over-250', label: 'Over 250K', min: 250000, max: 999999 },
];
