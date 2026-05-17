export interface Product {
  id: string;
  name: string;
  category: 'Powder' | 'Premium' | 'Bundling';
  price: number;
  description?: string;
  includedItems?: string[];
}

export const VELO_PRODUCTS: Product[] = [
  // Base Products
  { id: 'prod_1', name: 'Coklat Bubuk 250g', category: 'Powder', price: 35000 },
  { id: 'prod_2', name: 'Coklat Bubuk 500g', category: 'Powder', price: 65000 },
  { id: 'prod_3', name: 'Susu Bubuk 250g', category: 'Powder', price: 28000 },
  { id: 'prod_4', name: 'Susu Bubuk 500g', category: 'Powder', price: 50000 },
  { id: 'prod_5', name: 'Susu Coklat Premium 250g', category: 'Premium', price: 45000 },
  { id: 'prod_6', name: 'Susu Coklat Premium 500g', category: 'Premium', price: 85000 },

  // Bundling & Promotional Packages
  { 
    id: 'bundle_1', 
    name: 'Paket Bundling Spesial Velococoa', 
    category: 'Bundling', 
    price: 150000,
    description: 'Paket hemat kombinasi coklat bubuk dan susu premium.',
    includedItems: ['Coklat Bubuk 500g', 'Susu Coklat Premium 500g']
  },
  { 
    id: 'bundle_2', 
    name: 'Hampers Akhir Tahun Korporat', 
    category: 'Bundling', 
    price: 350000,
    description: 'Hampers premium eksklusif untuk klien B2B dan partner.',
    includedItems: ['2x Susu Coklat Premium 500g', '2x Coklat Bubuk 500g', 'Exclusive Box']
  },
  { 
    id: 'bundle_3', 
    name: 'Paket Coklat Premium Velococoa', 
    category: 'Bundling', 
    price: 120000,
    description: 'Paket tester premium untuk Cafe & Hotel.',
    includedItems: ['Susu Coklat Premium 250g', 'Coklat Bubuk 250g', 'Susu Bubuk 250g']
  },
];
