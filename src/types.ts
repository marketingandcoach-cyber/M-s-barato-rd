export type StoreName = 
  | 'Sirena' 
  | 'Jumbo' 
  | 'Supermercados Bravo' 
  | 'El Nacional' 
  | 'Hipermercados Olé' 
  | 'Plaza Lama' 
  | 'Aprecio' 
  | 'Garrido' 
  | 'MercaJumbo' 
  | 'PriceSmart RD';

export type ProductCategory = 
  | 'Canasta Básica' 
  | 'Carnes y Embutidos' 
  | 'Víveres y Frescos' 
  | 'Lácteos y Huevos' 
  | 'Bebidas y Licores' 
  | 'Limpieza y Cuidado' 
  | 'Electro y Hogar';

export interface StorePriceComparison {
  store: StoreName;
  price: number;
  inStock: boolean;
  isLowestPrice?: boolean;
  url?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  store: StoreName;
  category: ProductCategory;
  image?: string;
  rating: number;
  description: string;
  originalPrice?: number; // Precio promedio de mercado o de la tienda más cara
  unit?: string; // e.g., '10 lbs', '1 Galón', '1 lb', 'Unidad', '6-Pack'
  allStorePrices?: StorePriceComparison[]; // Comparación directa en múltiples supermercados RD
  url?: string; // Enlace directo opcional al producto
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreCart {
  store: StoreName;
  items: CartItem[];
  shippingFee: number;
  subtotal: number;
  total: number;
}

export interface UnifiedCartState {
  items: CartItem[];
}

export interface GeminiOptimizationResult {
  analyzedItems: {
    originalQuery: string;
    matchedProductId?: string;
    suggestedStore: StoreName;
    estimatedPrice: number;
    reason: string;
    alternativeStore?: string;
    alternativePrice?: number;
    itemSavings?: number;
  }[];
  totalSavingsEstimate: number;
  overallAdvice: string;
}

export interface SavedList {
  id: string;
  name: string;
  date: string;
  items: CartItem[];
  total: number;
}

export interface DominicanBundle {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  badge: string;
  description: string;
  items: {
    productId: string;
    qty: number;
  }[];
}

export interface PriceAlert {
  id: string;
  productId: string;
  productName: string;
  productCategory: ProductCategory;
  productImage?: string;
  currentPrice: number;
  currentStore: StoreName;
  targetPrice: number;
  contactInfo?: string; // Email o WhatsApp opcional
  notifyAnyDrop: boolean;
  createdAt: string;
  triggered?: boolean;
  triggeredPrice?: number;
  triggeredStore?: StoreName;
}

export interface SupermarketBranch {
  id: string;
  name: string;
  store: StoreName;
  city: string; // e.g. 'Santo Domingo - DN', 'Santiago', 'Santo Domingo Este', 'Punta Cana'
  sector: string; // e.g. 'Piantini', 'Naco', 'Luperón', 'Winston Churchill'
  address: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string;
  isOpen: boolean;
  distanceKm?: number;
  features: string[]; // e.g. ['Delivery', 'Parqueo Gratis', 'Farmacia', 'Cajeros', 'Panadería']
  rating: number;
  storeColor: string;
  mapsUrl: string;
}

