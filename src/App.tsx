import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  ShoppingCart, 
  Sparkles, 
  Plus, 
  Minus, 
  Trash2, 
  Search, 
  Store, 
  CheckCircle2, 
  ArrowRight, 
  Coins, 
  Info, 
  RefreshCw, 
  FileText, 
  Check,
  ChevronRight,
  TrendingDown,
  Truck,
  MapPin,
  Utensils,
  Flame,
  Award,
  Filter,
  ExternalLink,
  ShieldCheck,
  Tag,
  PiggyBank,
  Compass,
  Map,
  Bell,
  BellRing
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem, StoreCart, GeminiOptimizationResult, StoreName, ProductCategory, PriceAlert } from './types';
import { mockProducts, dominicanBundles } from './productsData';
import { SupermarketMapSection } from './components/SupermarketMap';
import { DominicanFlagBadge, GuiraIcon, TamboraIcon, DominicanCulturalAccent } from './components/DominicanCultureIcons';
import { SecurityBadgeButton, SecurityModal } from './components/SecurityNotice';
import { PriceAlertsModal } from './components/PriceAlertsModal';
import { SavingsComparisonChart } from './components/SavingsComparisonChart';

// Helper for direct store purchase links in Dominican Republic
export const getStorePurchaseUrl = (store: StoreName, query?: string, customUrl?: string): string => {
  if (customUrl) return customUrl;
  const q = query ? encodeURIComponent(query.trim()) : '';

  switch (store) {
    case 'Sirena':
      return q ? `https://sirena.do/search?q=${q}` : 'https://sirena.do/';
    case 'Jumbo':
      return q ? `https://jumbo.com.do/catalogsearch/result/?q=${q}` : 'https://jumbo.com.do/';
    case 'Supermercados Bravo':
      return q ? `https://www.bravo.com.do/catalogsearch/result/?q=${q}` : 'https://www.bravo.com.do/';
    case 'PriceSmart RD':
      return q ? `https://www.pricesmart.com/site/do/es/busqueda?q=${q}` : 'https://www.pricesmart.com/site/do/es';
    case 'Plaza Lama':
      return q ? `https://plazalama.com.do/search?q=${q}` : 'https://plazalama.com.do/';
    case 'El Nacional':
      return 'https://elnacional.com.do/';
    case 'Hipermercados Olé':
      return 'https://www.ole.com.do/';
    case 'Aprecio':
      return 'https://sirena.do/';
    case 'Garrido':
      return 'https://garrido.com.do/';
    case 'MercaJumbo':
      return 'https://jumbo.com.do/';
    default:
      return 'https://google.com.do';
  }
};

export default function App() {
  // State variables
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('domiahorro_cart_items');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Dominican Republic Location State
  const [selectedCity, setSelectedCity] = useState<string>('Santo Domingo (Distrito Nacional)');

  // View Navigation: 'comparator' | 'optimizer' | 'bundles' | 'map' | 'cart'
  const [activeView, setActiveView] = useState<'comparator' | 'optimizer' | 'bundles' | 'map' | 'cart'>('comparator');

  // Comparison Matrix state
  const [comparatorSearch, setComparatorSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedProductForComparison, setSelectedProductForComparison] = useState<Product | null>(null);

  // AI Optimization states
  const [aiInput, setAiInput] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<GeminiOptimizationResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Cart Tab state
  const [checkoutCompleted, setCheckoutCompleted] = useState(false);
  const [cartFilterStore, setCartFilterStore] = useState<'all' | StoreName>('all');
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);

  // Price Alerts state
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>(() => {
    const saved = localStorage.getItem('domiahorro_price_alerts');
    if (saved) {
      try { return JSON.parse(saved); } catch { return []; }
    }
    return [
      {
        id: 'alert-demo-1',
        productId: 'p-1',
        productName: 'Arroz Súper Selecto Campo (10 lbs)',
        productCategory: 'Canasta Básica',
        currentPrice: 245,
        currentStore: 'Sirena',
        targetPrice: 230,
        notifyAnyDrop: false,
        createdAt: new Date().toISOString(),
        triggered: false
      },
      {
        id: 'alert-demo-2',
        productId: 'p-2',
        productName: 'Aceite Vegetal Crisol (1 Galón)',
        productCategory: 'Canasta Básica',
        currentPrice: 510,
        currentStore: 'Jumbo',
        targetPrice: 480,
        notifyAnyDrop: true,
        createdAt: new Date().toISOString(),
        triggered: false
      }
    ];
  });

  const [isPriceAlertModalOpen, setIsPriceAlertModalOpen] = useState(false);
  const [selectedProductForAlert, setSelectedProductForAlert] = useState<Product | null>(null);
  const [activeToastAlert, setActiveToastAlert] = useState<PriceAlert | null>(null);

  useEffect(() => {
    localStorage.setItem('domiahorro_price_alerts', JSON.stringify(priceAlerts));
  }, [priceAlerts]);

  const handleSaveAlert = (newAlertData: Omit<PriceAlert, 'id' | 'createdAt'>) => {
    const newAlert: PriceAlert = {
      ...newAlertData,
      id: `alert-${Date.now()}`,
      createdAt: new Date().toISOString(),
      triggered: false
    };
    setPriceAlerts(prev => [newAlert, ...prev]);
  };

  const handleDeleteAlert = (alertId: string) => {
    setPriceAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  const handleSimulatePriceDrop = (alertId: string) => {
    setPriceAlerts(prev => prev.map(a => {
      if (a.id === alertId) {
        const droppedPrice = Math.max(10, Math.round(a.currentPrice * 0.85));
        const updatedAlert: PriceAlert = {
          ...a,
          triggered: true,
          triggeredPrice: droppedPrice,
          triggeredStore: a.currentStore === 'Sirena' ? 'Jumbo' : 'Sirena'
        };
        setActiveToastAlert(updatedAlert);
        return updatedAlert;
      }
      return a;
    }));
  };

  const handleClearTriggeredAlerts = () => {
    setPriceAlerts(prev => prev.map(a => ({ ...a, triggered: false })));
  };

  // Load products on mount
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        if (data.length > 0) {
          setSelectedProductForComparison(data[0]);
        }
      })
      .catch(err => {
        console.error('Failed to fetch products from API, using local mock data', err);
        setProducts(mockProducts);
        setSelectedProductForComparison(mockProducts[0]);
      });
  }, []);

  // Sync cart to local storage
  useEffect(() => {
    localStorage.setItem('domiahorro_cart_items', JSON.stringify(cart));
  }, [cart]);

  // Handle adding product to cart
  const addToCart = (product: Product, quantity = 1, customStore?: StoreName, customPrice?: number) => {
    const targetProduct: Product = customStore || customPrice ? {
      ...product,
      store: customStore || product.store,
      price: customPrice || product.price
    } : product;

    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === targetProduct.id && item.product.store === targetProduct.store);
      if (existing) {
        return prevCart.map(item => 
          item.product.id === targetProduct.id && item.product.store === targetProduct.store
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prevCart, { product: targetProduct, quantity }];
    });
  };

  // Add bundle items to cart
  const loadBundleToCart = (bundleId: string) => {
    const bundle = dominicanBundles.find(b => b.id === bundleId);
    if (!bundle) return;

    bundle.items.forEach(bItem => {
      const prod = products.find(p => p.id === bItem.productId);
      if (prod) {
        addToCart(prod, bItem.qty);
      }
    });

    setActiveView('cart');
  };

  // Remove product or decrease quantity
  const updateQuantity = (productId: string, store: StoreName, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId && item.product.store === store) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const removeFromCart = (productId: string, store: StoreName) => {
    setCart(prevCart => prevCart.filter(item => !(item.product.id === productId && item.product.store === store)));
  };

  const clearCart = () => {
    setCart([]);
    setOptimizationResult(null);
  };

  // Run Gemini AI Optimizer
  const handleAIOptimize = async (textToOptimize: string) => {
    const text = textToOptimize || aiInput;
    if (!text.trim()) {
      setAiError('Por favor, escribe algunos artículos de tu compra para optimizar.');
      return;
    }

    setIsOptimizing(true);
    setAiError(null);
    try {
      const response = await fetch('/api/gemini/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listText: text }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al conectar con la Inteligencia Artificial.');
      }

      const result: GeminiOptimizationResult = await response.json();
      setOptimizationResult(result);
    } catch (err: any) {
      console.error('Optimization error:', err);
      setAiError(err.message || 'Error de conexión. Inténtalo de nuevo.');
    } finally {
      setIsOptimizing(false);
    }
  };

  // Add a single AI item to cart
  const addSingleAIItemToCart = (item: GeminiOptimizationResult['analyzedItems'][0], index: number) => {
    const origPrice = item.alternativePrice && item.alternativePrice > item.estimatedPrice
      ? item.alternativePrice
      : (item.itemSavings ? item.estimatedPrice + item.itemSavings : item.estimatedPrice * 1.15);

    if (item.matchedProductId) {
      const matched = products.find(p => p.id === item.matchedProductId);
      if (matched) {
        addToCart(matched, 1, item.suggestedStore, item.estimatedPrice);
      } else {
        const fallbackProduct: Product = {
          id: item.matchedProductId,
          name: item.originalQuery,
          price: item.estimatedPrice,
          originalPrice: Number(origPrice.toFixed(2)),
          store: item.suggestedStore,
          category: 'Canasta Básica',
          rating: 4.8,
          description: item.reason
        };
        addToCart(fallbackProduct, 1);
      }
    } else {
      const virtualProduct: Product = {
        id: `ai-virtual-${Date.now()}-${index}`,
        name: item.originalQuery.charAt(0).toUpperCase() + item.originalQuery.slice(1),
        price: item.estimatedPrice,
        originalPrice: Number(origPrice.toFixed(2)),
        store: item.suggestedStore,
        category: 'Canasta Básica',
        rating: 4.5,
        description: `Sugerido por IA: ${item.reason}`
      };
      addToCart(virtualProduct, 1);
    }
  };

  // Automatically add all AI suggested items to the cart
  const addAllAIResultToCart = () => {
    if (!optimizationResult) return;
    
    optimizationResult.analyzedItems.forEach((item, index) => {
      addSingleAIItemToCart(item, index);
    });

    setAiInput('');
    setActiveView('cart');
  };

  // Dominican preset list templates
  const dominicanPresets = [
    {
      title: "Mangú con Tres Golpes 🇩🇴",
      text: "6 plátanos verdes barahona, 1.5 lb salami induveca, 1 lb queso de freir, 1 cartón de huevos frescos, 1 galón aceite crisol"
    },
    {
      title: "La Comprita de la Semana 🧺",
      text: "10 lbs arroz campos, 1 galón aceite crisol, 2 fundas habichuelas rojas goya, 1 lb café santo domingo, 4 lbs pollo fresco, 3 litros leche rica"
    },
    {
      title: "Sancocho de Fin de Semana 🍲",
      text: "8 plátanos verdes, 3 lbs yuca mocana, 3 lbs pollo fresco, 2 lbs carne de res molida magra, 2 aguacates grandes"
    },
    {
      title: "Higiene y Limpieza del Hogar 🧹",
      text: "1 kg detergente arcoíris, 850 ml suavitel primavera, pasta de tomate victorina, spaghetti milano"
    }
  ];

  // Dominican Stores list
  const allStores: StoreName[] = [
    'Sirena', 
    'Jumbo', 
    'Supermercados Bravo', 
    'El Nacional', 
    'Hipermercados Olé', 
    'Plaza Lama', 
    'Aprecio', 
    'Garrido', 
    'MercaJumbo', 
    'PriceSmart RD'
  ];

  // Group cart items by store
  const getStoreCartDetails = (storeName: StoreName): StoreCart => {
    const storeItems = cart.filter(item => item.product.store === storeName);
    const subtotal = storeItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    return {
      store: storeName,
      items: storeItems,
      shippingFee: 0,
      subtotal,
      total: subtotal
    };
  };

  const storeCarts: Record<string, StoreCart> = {};
  allStores.forEach(s => {
    storeCarts[s] = getStoreCartDetails(s);
  });

  // Calculated totals in RD$
  const totalSubtotal = Object.values(storeCarts).reduce((acc, c) => acc + c.subtotal, 0);
  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Simulated Savings in RD$
  const totalOriginalPrice = cart.reduce((acc, item) => {
    const orig = item.product.originalPrice || (item.product.price * 1.18);
    return acc + (orig * item.quantity);
  }, 0);
  const savedAmount = Math.max(0, totalOriginalPrice - totalSubtotal);

  // Filtered product list for comparator
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(comparatorSearch.toLowerCase()) ||
                          p.description.toLowerCase().includes(comparatorSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Store Brand Badge color classes
  const getStoreBadgeColor = (store: StoreName) => {
    switch (store) {
      case 'Sirena':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Jumbo':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Supermercados Bravo':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'El Nacional':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Hipermercados Olé':
        return 'bg-yellow-100 text-yellow-900 border-yellow-300';
      case 'Plaza Lama':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'Aprecio':
        return 'bg-sky-100 text-sky-800 border-sky-300';
      case 'Garrido':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'MercaJumbo':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'PriceSmart RD':
        return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Top Banner Dominican Branding */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-rose-950 text-white text-xs py-2 px-4 shadow-sm border-b border-white/10 font-sans">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <DominicanFlagBadge className="h-4 w-6" />
            <div className="flex items-center gap-1.5 text-amber-300 font-extrabold text-[11px]">
              <GuiraIcon className="h-4 w-4 text-amber-400" />
              <span>DOMINICANA AHORRA</span>
              <TamboraIcon className="h-4 w-4 text-rose-400" />
            </div>
            <span className="hidden sm:inline text-slate-300 text-[11px]">
              — Monitoreo diario de precios reales en supermercados en RD
            </span>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => {
                setSelectedProductForAlert(selectedProductForComparison);
                setIsPriceAlertModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 text-[11px] font-extrabold hover:bg-amber-500/20 transition cursor-pointer relative shadow-xs"
              title="Ver y Gestionar Alertas de Precios"
            >
              <Bell className="h-3.5 w-3.5 text-amber-400" />
              <span>Alertas ({priceAlerts.length})</span>
              {priceAlerts.some(a => a.triggered) && (
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping absolute -top-0.5 -right-0.5" />
              )}
            </button>
            <SecurityBadgeButton onClick={() => setIsSecurityModalOpen(true)} />
            <div className="flex items-center gap-1 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-rose-400" />
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent text-white border-0 text-xs font-semibold focus:ring-0 cursor-pointer underline decoration-dotted"
              >
                <option value="Santo Domingo (Distrito Nacional)" className="bg-slate-900 text-white">Santo Domingo (DN)</option>
                <option value="Santo Domingo Este" className="bg-slate-900 text-white">Santo Domingo Este</option>
                <option value="Santiago de los Caballeros" className="bg-slate-900 text-white">Santiago de los Caballeros</option>
                <option value="San Cristóbal" className="bg-slate-900 text-white">San Cristóbal</option>
                <option value="La Vega" className="bg-slate-900 text-white">La Vega</option>
                <option value="Puerto Plata" className="bg-slate-900 text-white">Puerto Plata</option>
                <option value="La Romana" className="bg-slate-900 text-white">La Romana</option>
                <option value="Higüey / Punta Cana" className="bg-slate-900 text-white">Higüey / Punta Cana</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveView('comparator')}>
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-blue-700 via-rose-600 to-amber-500 p-0.5 shadow-md flex items-center justify-center">
              <div className="h-full w-full bg-slate-900 rounded-[14px] flex items-center justify-center relative">
                <ShoppingBag className="h-5 w-5 text-rose-400" />
                <div className="absolute -bottom-1 -right-1">
                  <DominicanFlagBadge className="h-2.5 w-4" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-xl tracking-tight text-slate-900 font-display">
                  DOMI<span className="text-rose-600">AHORRO</span>
                </h1>
                <DominicanFlagBadge className="h-3.5 w-5" />
              </div>
              <p className="text-[11px] font-semibold text-slate-500 hidden sm:flex items-center gap-1">
                <span>Comparador de Precios en RD</span>
                <GuiraIcon className="h-3.5 w-3.5 text-amber-500 inline" />
              </p>
            </div>
          </div>

          {/* Nav View Tabs */}
          <nav className="hidden md:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveView('comparator')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'comparator'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Search className="h-3.5 w-3.5 text-blue-600" />
              Comparador de Precios
            </button>

            <button
              onClick={() => setActiveView('optimizer')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'optimizer'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-rose-600 animate-pulse" />
              Optimizador IA
            </button>

            <button
              onClick={() => setActiveView('bundles')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'bundles'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Utensils className="h-3.5 w-3.5 text-amber-600" />
              Canastas Dominicanas
            </button>

            <button
              onClick={() => setActiveView('map')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'map'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-rose-600" />
              Mapa Súper RD
            </button>

            <button
              onClick={() => setActiveView('cart')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer relative ${
                activeView === 'cart'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PiggyBank className="h-4 w-4 text-emerald-600" />
              <span>Ahorro RD$</span>
              {savedAmount > 0 && (
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-1.5 py-0.5 rounded-full border border-emerald-300">
                  +RD${savedAmount > 999 ? Math.round(savedAmount) : savedAmount.toFixed(0)}
                </span>
              )}
            </button>
          </nav>

          {/* Header Action Summary (Ahorro Symbol + Cart Total) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('cart')}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-900 via-slate-900 to-blue-900 text-white px-3.5 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition border border-emerald-600/40 cursor-pointer group"
              title="Ver tu Ahorro Acumulado y resumen de carrito"
            >
              <div className="relative p-1.5 bg-emerald-500/20 rounded-xl border border-emerald-400/30 group-hover:scale-105 transition">
                <PiggyBank className="h-5 w-5 text-emerald-400" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-rose-600 text-white text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center border border-white">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <div className="text-left hidden sm:block">
                <div className="flex items-center gap-1">
                  <span className="text-[9px] text-emerald-300 font-bold uppercase tracking-wide">Ahorro Acumulado:</span>
                </div>
                <span className="font-mono text-sm font-extrabold text-amber-300 leading-tight block">
                  RD$ {savedAmount.toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </button>
          </div>

        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="md:hidden flex border-t border-slate-100 bg-slate-50 px-2 py-1.5 gap-1 justify-around text-xs overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveView('comparator')}
            className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-bold text-center ${
              activeView === 'comparator' ? 'bg-blue-700 text-white' : 'text-slate-600'
            }`}
          >
            Comparador
          </button>
          <button
            onClick={() => setActiveView('optimizer')}
            className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-bold text-center ${
              activeView === 'optimizer' ? 'bg-rose-600 text-white' : 'text-slate-600'
            }`}
          >
            IA Ahorro
          </button>
          <button
            onClick={() => setActiveView('bundles')}
            className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-bold text-center ${
              activeView === 'bundles' ? 'bg-amber-600 text-white' : 'text-slate-600'
            }`}
          >
            Canastas
          </button>
          <button
            onClick={() => setActiveView('map')}
            className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-bold text-center ${
              activeView === 'map' ? 'bg-purple-700 text-white' : 'text-slate-600'
            }`}
          >
            Mapa Súper
          </button>
          <button
            onClick={() => setActiveView('cart')}
            className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-bold text-center relative ${
              activeView === 'cart' ? 'bg-emerald-700 text-white' : 'text-slate-600'
            }`}
          >
            🐷 Ahorro
          </button>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-8">

        {/* VIEW 1: COMPARADOR DIRECTO DE PRECIOS POR SUPERMERCADO */}
        {activeView === 'comparator' && (
          <div className="space-y-6">
            
            {/* Hero Banner for Dominican Savings */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-64 h-64 bg-rose-600/10 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-amber-400/30">
                  <DominicanFlagBadge className="h-3.5 w-5" />
                  <GuiraIcon className="h-4 w-4 text-amber-400" />
                  <span>Garantía de Menor Precio en República Dominicana</span>
                  <TamboraIcon className="h-4 w-4 text-rose-400" />
                </div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight font-display">
                  Encuentra exactamente en cuál supermercado de RD está más barato tu producto.
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Compara precios consolidados de <strong className="text-white">Sirena, Jumbo, Supermercados Bravo, El Nacional, Hipermercados Olé, Plaza Lama, Aprecio, Garrido, MercaJumbo y PriceSmart RD</strong>.
                </p>
              </div>

              {/* Live Store Chips */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto scrollbar-none text-[11px]">
                <span className="text-slate-400 font-bold shrink-0 flex items-center gap-1">
                  <DominicanFlagBadge className="h-3 w-4" />
                  Supermercados monitoreados:
                </span>
                {allStores.map(st => (
                  <span key={st} className="shrink-0 px-2.5 py-1 rounded-lg bg-white/10 text-white font-medium border border-white/10 flex items-center gap-1">
                    <Store className="h-3 w-3 text-amber-400" />
                    {st}
                  </span>
                ))}
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar producto dominicano (ej: Arroz Campos, Salami Induveca, Aceite Crisol, Plátanos, Café Santo Domingo)..."
                    value={comparatorSearch}
                    onChange={(e) => setComparatorSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="h-4 w-4 text-slate-400 shrink-0" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full sm:w-auto bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                  >
                    <option value="Todas">Todas las Categorías</option>
                    <option value="Canasta Básica">Canasta Básica</option>
                    <option value="Carnes y Embutidos">Carnes y Embutidos</option>
                    <option value="Víveres y Frescos">Víveres y Frescos</option>
                    <option value="Lácteos y Huevos">Lácteos y Huevos</option>
                    <option value="Bebidas y Licores">Bebidas y Licores</option>
                    <option value="Limpieza y Cuidado">Limpieza y Cuidado</option>
                    <option value="Electro y Hogar">Electro y Hogar</option>
                  </select>
                </div>
              </div>
            </div>

            {/* PRODUCT COMPARISON GRID & SIDE-BY-SIDE MATRIX */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Product Catalog List (Left Col) */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                  <span>Productos Disponibles ({filteredProducts.length})</span>
                  <span className="text-[10px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-semibold">Selecciona uno para ver comparativa</span>
                </h3>

                <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
                  {filteredProducts.map(prod => {
                    const isSelected = selectedProductForComparison?.id === prod.id;
                    const lowestPriceInStores = prod.allStorePrices?.find(sp => sp.isLowestPrice)?.price || prod.price;

                    return (
                      <div
                        key={prod.id}
                        onClick={() => setSelectedProductForComparison(prod)}
                        className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected 
                            ? 'bg-blue-50/80 border-blue-600 shadow-xs ring-1 ring-blue-600' 
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm truncate">{prod.name}</span>
                            {prod.unit && (
                              <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded">
                                {prod.unit}
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${getStoreBadgeColor(prod.store)}`}>
                              MÁS BARATO EN: {prod.store}
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="block font-mono text-sm font-extrabold text-emerald-700">
                            RD$ {lowestPriceInStores.toFixed(2)}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {prod.allStorePrices ? `${prod.allStorePrices.length} tiendas` : 'Mejor oferta'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Side-by-Side Supermarket Matrix (Right Col) */}
              <div className="lg:col-span-7 space-y-4">
                {selectedProductForComparison ? (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-6">
                    
                    {/* Header of selected product */}
                    <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                            {selectedProductForComparison.category}
                          </span>
                          {selectedProductForComparison.unit && (
                            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                              Formato: {selectedProductForComparison.unit}
                            </span>
                          )}
                        </div>
                        <h2 className="text-xl font-black text-slate-900 mt-1">
                          {selectedProductForComparison.name}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {selectedProductForComparison.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0 w-full sm:w-auto">
                        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-center w-full sm:w-auto">
                          <span className="block text-[10px] font-bold text-emerald-800 uppercase tracking-wide">Mejor Opción RD$</span>
                          <span className="font-mono text-lg font-black text-emerald-700">
                            RD$ {selectedProductForComparison.price.toFixed(2)}
                          </span>
                          <span className="block text-[10px] text-emerald-800 font-semibold">
                            en {selectedProductForComparison.store}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap sm:flex-nowrap justify-end">
                          <button
                            onClick={() => {
                              setSelectedProductForAlert(selectedProductForComparison);
                              setIsPriceAlertModalOpen(true);
                            }}
                            className="px-3 py-1.5 bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-900 text-xs font-extrabold rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                            title="Establecer alerta de baja de precio para este producto"
                          >
                            <BellRing className="h-3.5 w-3.5 text-amber-600" />
                            <span>Crear Alerta 🔔</span>
                          </button>

                          <a
                            href={getStorePurchaseUrl(selectedProductForComparison.store, selectedProductForComparison.name, selectedProductForComparison.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs"
                            title={`Ir a comprar ${selectedProductForComparison.name} en ${selectedProductForComparison.store}`}
                          >
                            <span>Comprar en {selectedProductForComparison.store}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Stores Side-by-Side Comparison Grid */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                        <span>Comparativa por Supermercado en RD</span>
                        <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                          <TrendingDown className="h-3 w-3" />
                          Precios Verificados Hoy
                        </span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedProductForComparison.allStorePrices ? (
                          selectedProductForComparison.allStorePrices.map(sp => {
                            const isLowest = sp.isLowestPrice || sp.store === selectedProductForComparison.store;
                            const highestPriceInGroup = Math.max(...(selectedProductForComparison.allStorePrices?.map(x => x.price) || [selectedProductForComparison.price]));
                            const diffWithHighest = highestPriceInGroup - sp.price;

                            return (
                              <div 
                                key={sp.store}
                                className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 transition ${
                                  isLowest 
                                    ? 'bg-emerald-50/60 border-emerald-500 ring-1 ring-emerald-500' 
                                    : 'bg-slate-50 border-slate-200'
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${getStoreBadgeColor(sp.store)}`}>
                                      {sp.store}
                                    </span>
                                    {isLowest && (
                                      <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                                        ¡MÁS BARATO!
                                      </span>
                                    )}
                                  </div>

                                  {diffWithHighest > 0 ? (
                                    <span className="block text-[10px] text-emerald-700 font-bold">
                                      Ahorras RD$ {diffWithHighest.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="block text-[10px] text-slate-400">
                                      Precio habitual
                                    </span>
                                  )}
                                </div>

                                <div className="text-right flex flex-col items-end gap-1.5">
                                  <span className={`font-mono text-sm font-extrabold ${isLowest ? 'text-emerald-800' : 'text-slate-800'}`}>
                                    RD$ {sp.price.toFixed(2)}
                                  </span>

                                  <div className="flex items-center gap-1">
                                    <a
                                      href={getStorePurchaseUrl(sp.store, selectedProductForComparison.name, sp.url)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-lg text-[10px] font-bold transition flex items-center gap-1"
                                      title={`Abrir página de ${sp.store}`}
                                    >
                                      <span>Ir a Tienda</span>
                                      <ExternalLink className="h-2.5 w-2.5 text-slate-500" />
                                    </a>

                                    <button
                                      onClick={() => addToCart(selectedProductForComparison, 1, sp.store, sp.price)}
                                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer flex items-center gap-1 ${
                                        isLowest
                                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                          : 'bg-slate-800 hover:bg-slate-900 text-white'
                                      }`}
                                    >
                                      <Plus className="h-3 w-3" />
                                      Añadir
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <div className="col-span-2 p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
                            Información consolidada disponible para {selectedProductForComparison.store}.
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quick Call to Action */}
                    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                      <span className="text-xs text-slate-500">¿Quieres añadir este producto a tu carrito de compras?</span>
                      <button
                        onClick={() => addToCart(selectedProductForComparison, 1)}
                        className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        Añadir Mejor Oferta (RD$ {selectedProductForComparison.price.toFixed(2)})
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-400">
                    Selecciona un producto del catálogo para ver su tabla comparativa.
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: OPTIMIZADOR INTELIGENTE POR IA */}
        {activeView === 'optimizer' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-rose-900 via-slate-900 to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-md border border-slate-800">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full text-xs font-bold border border-rose-500/30">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  Inteligencia Artificial Especializada en Supermercados RD
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  Escribe tu lista de compras y la IA te dirá dónde comprar cada artículo más barato.
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm">
                  Usa términos dominicanos cotidianos como "mangú, salami induveca, arroz campos, aceite crisol, plátano verde, leche rica, cervezas presidente". La IA calculará el total exacto y tu ahorro en RD$.
                </p>
              </div>
            </div>

            {/* AI Optimizer Input Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Escribe o pega tus productos para la compra
              </label>

              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ejemplo: 10 lbs arroz campos, 1 galon aceite crisol, 1 tubo salami induveca, 6 platanos verdes, 1 cafe santo domingo..."
                className="w-full h-28 p-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-600 bg-slate-50 leading-relaxed"
              />

              {/* Dominican Presets */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold text-slate-500">¿No quieres escribir? Carga una lista prediseñada dominicana:</span>
                <div className="flex flex-wrap gap-2">
                  {dominicanPresets.map((pr, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setAiInput(pr.text);
                        handleAIOptimize(pr.text);
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 transition cursor-pointer"
                    >
                      {pr.title}
                    </button>
                  ))}
                </div>
              </div>

              {aiError && (
                <div className="bg-rose-50 text-rose-700 border border-rose-200 p-3 rounded-xl text-xs font-semibold">
                  ⚠️ {aiError}
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => handleAIOptimize(aiInput)}
                  disabled={isOptimizing}
                  className="bg-gradient-to-r from-rose-600 to-blue-700 hover:from-rose-700 hover:to-blue-800 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isOptimizing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Analizando supermercados en RD...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Optimizar Compra con IA en RD$
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* AI RESULT DISPLAY */}
            {optimizationResult && (
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full inline-block mb-1">
                      Resultado de Optimización IA
                    </span>
                    <h3 className="text-xl font-black text-white">
                      Distribución Óptima Recomendada por Tienda
                    </h3>
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-2xl text-right">
                    <span className="block text-[10px] font-bold text-emerald-400 uppercase">Ahorro Total Estimado</span>
                    <span className="font-mono text-2xl font-black text-emerald-300">
                      RD$ {optimizationResult.totalSavingsEstimate.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Analyzed Items Grid */}
                <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
                  {optimizationResult.analyzedItems.map((item, idx) => {
                    const itemSave = item.itemSavings || (item.alternativePrice && item.alternativePrice > item.estimatedPrice ? item.alternativePrice - item.estimatedPrice : 0);

                    return (
                      <div key={idx} className="bg-slate-800/90 border border-slate-700 p-4 rounded-2xl text-xs space-y-2">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div>
                            <span className="font-extrabold text-white text-sm">{item.originalQuery}</span>
                            <div className="mt-1 flex items-center gap-2 flex-wrap">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[11px] border ${getStoreBadgeColor(item.suggestedStore)}`}>
                                <Store className="h-3 w-3" />
                                {item.suggestedStore}
                              </span>
                              <span className="text-slate-500">|</span>
                              <span className="font-mono text-emerald-400 font-extrabold text-sm">
                                RD$ {item.estimatedPrice.toFixed(2)}
                              </span>
                              {itemSave > 0 && (
                                <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">
                                  <TrendingDown className="h-3 w-3" />
                                  Ahorras RD$ {itemSave.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {item.alternativeStore && (
                              <div className="text-right text-[10px] text-slate-400 border-l border-slate-700 pl-3">
                                <span className="block text-slate-500">En {item.alternativeStore}:</span>
                                <span className="line-through">RD$ {item.alternativePrice?.toFixed(2)}</span>
                              </div>
                            )}

                            <a
                              href={getStorePurchaseUrl(item.suggestedStore, item.originalQuery)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-600 text-[11px] font-bold rounded-xl transition flex items-center gap-1 cursor-pointer"
                              title={`Ir a comprar en ${item.suggestedStore}`}
                            >
                              <span>Ir a {item.suggestedStore}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>

                            <button
                              onClick={() => addSingleAIItemToCart(item, idx)}
                              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold rounded-xl transition flex items-center gap-1 cursor-pointer shadow-xs"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Añadir
                            </button>
                          </div>
                        </div>

                        <p className="text-slate-300 leading-relaxed bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 text-[11px]">
                          💡 {item.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {optimizationResult.overallAdvice && (
                  <div className="bg-blue-950/60 border border-blue-800 p-4 rounded-2xl text-xs text-blue-200">
                    <strong className="block text-blue-300 font-bold mb-1">📌 Recomendación Estratégica Dominharro:</strong>
                    {optimizationResult.overallAdvice}
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={addAllAIResultToCart}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-6 py-3 rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Añadir Toda la Lista Optimizada al Carrito
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: CANASTAS Y BUNDLES DOMINICANOS */}
        {activeView === 'bundles' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-amber-500/30">
                  <DominicanFlagBadge className="h-3.5 w-5" />
                  <GuiraIcon className="h-4 w-4 text-amber-400" />
                  <span>Kits Tradicionales de la Canasta Dominicana</span>
                  <TamboraIcon className="h-4 w-4 text-rose-400" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white font-display">
                  Combos listos para tu hogar con comparativa automática de precio.
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm">
                  Carga en un solo clic todos los ingredientes para un Mangú con Tres Golpes, la Comprita Quincenal o un Sancocho Familiar en el supermercado más económico.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dominicanBundles.map(bundle => (
                <div key={bundle.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                        <DominicanFlagBadge className="h-2.5 w-3.5" />
                        {bundle.badge}
                      </span>
                      <div className="flex items-center gap-1">
                        <GuiraIcon className="h-4 w-4 text-amber-600" />
                        <TamboraIcon className="h-4 w-4 text-rose-600" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-black text-slate-900 text-lg font-display">{bundle.title}</h3>
                      <span className="text-xs font-semibold text-slate-500 block">{bundle.subtitle}</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                      {bundle.description}
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <span className="text-[11px] font-bold text-slate-700 block">Incluye:</span>
                      <ul className="text-xs text-slate-600 space-y-1">
                        {bundle.items.map((it, idx) => {
                          const p = products.find(x => x.id === it.productId);
                          return (
                            <li key={idx} className="flex items-center justify-between text-[11px] border-b border-slate-100 pb-1">
                              <span>• {p?.name || 'Producto del kit'}</span>
                              <span className="font-mono text-slate-900 font-bold">x{it.qty}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => loadBundleToCart(bundle.id)}
                    className="w-full py-2.5 bg-slate-900 hover:bg-amber-600 text-white font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Plus className="h-4 w-4" />
                    Añadir Canasta al Carrito
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: MAPA EN VIVO DE SUPERMERCADOS DOMINICANOS */}
        {activeView === 'map' && (
          <SupermarketMapSection
            onSelectStoreForFilter={(storeName) => {
              setComparatorSearch(storeName);
              setActiveView('comparator');
            }}
          />
        )}

        {/* VIEW 5: CARRITO Y AHORRO ACUMULADO DESGLOSADO */}
        {activeView === 'cart' && (
          <div className="space-y-6">
            {/* Savings Symbol Hero Card */}
            <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
              <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold">
                    <PiggyBank className="h-4 w-4 text-emerald-400" />
                    <span>Insignia de Ahorro Acumulado República Dominicana</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                    Resumen de Ahorro Neto & Comprita Inteligente
                  </h2>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Comprando en las tiendas sugeridas en lugar de pagar el precio de mercado más alto en {selectedCity}, estás ahorrando significativamente en tu presupuesto familiar.
                  </p>
                </div>

                {/* Símbolo de Ahorro Acumulado Highlight Card */}
                <div className="bg-gradient-to-tr from-emerald-950 via-slate-900 to-emerald-900/90 border-2 border-emerald-500/50 p-5 rounded-2xl shadow-2xl text-center w-full md:w-72 shrink-0 relative group">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <PiggyBank className="h-8 w-8 text-emerald-400 animate-bounce" />
                    <Coins className="h-6 w-6 text-amber-400" />
                  </div>
                  <span className="block text-[11px] text-emerald-300 font-extrabold uppercase tracking-widest">
                    Ahorro Total Acumulado
                  </span>
                  <span className="font-mono text-3xl font-black text-amber-300 block my-1">
                    RD$ {savedAmount.toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <div className="inline-block bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full text-[11px] font-bold text-emerald-200 mt-1">
                    {totalSubtotal > 0
                      ? `~ ${Math.round((savedAmount / (totalSubtotal + savedAmount)) * 100)}% de Ahorro Directo`
                      : '0% de Ahorro'}
                  </div>
                </div>
              </div>
            </div>

            {/* Recharts Savings Bar Chart: Most Expensive vs Cheapest Store */}
            <SavingsComparisonChart cart={cart} allStores={allStores} />

            {cart.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
                <ShoppingCart className="h-12 w-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-slate-800">Tu carrito de compras está vacío</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Agrega productos desde el comparador de precios, usa la Inteligencia Artificial o selecciona una Canasta Dominicana prediseñada.
                </p>
                <button
                  onClick={() => setActiveView('comparator')}
                  className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Search className="h-4 w-4" />
                  Ir al Comparador de Precios
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Store Carts (Left Col) */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Store Filter Tabs */}
                  <div className="flex border-b border-slate-200 overflow-x-auto pb-2 gap-2 scrollbar-none text-xs">
                    <button
                      onClick={() => setCartFilterStore('all')}
                      className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap cursor-pointer ${
                        cartFilterStore === 'all'
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      Todas las Tiendas ({cart.length})
                    </button>
                    {allStores.map(st => {
                      const count = cart.filter(i => i.product.store === st).length;
                      if (count === 0) return null;
                      return (
                        <button
                          key={st}
                          onClick={() => setCartFilterStore(st)}
                          className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap cursor-pointer ${
                            cartFilterStore === st
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-slate-600 border border-slate-200'
                          }`}
                        >
                          {st} ({count})
                        </button>
                      );
                    })}
                  </div>

                  {/* Individual Store Cards */}
                  <div className="space-y-6">
                    {allStores.map(storeName => {
                      const storeCart = storeCarts[storeName];
                      if (cartFilterStore !== 'all' && cartFilterStore !== storeName) return null;
                      if (storeCart.items.length === 0) return null;

                      const storeSavings = storeCart.items.reduce((acc, item) => 
                        acc + ((item.product.originalPrice && item.product.originalPrice > item.product.price ? (item.product.originalPrice - item.product.price) : 0) * item.quantity), 0);

                      return (
                        <div key={storeName} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                          {/* Store Card Header */}
                          <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-black border ${getStoreBadgeColor(storeName)}`}>
                                {storeName}
                              </span>
                              <span className="text-xs font-semibold text-slate-500">
                                ({storeCart.items.length} {storeCart.items.length === 1 ? 'producto' : 'productos'})
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="font-mono text-sm font-extrabold text-slate-900">
                                Subtotal: RD$ {storeCart.subtotal.toFixed(2)}
                              </span>
                              {storeSavings > 0 && (
                                <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1">
                                  <TrendingDown className="h-3 w-3" />
                                  Ahorro: -RD$ {storeSavings.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Items List */}
                          <div className="p-5 divide-y divide-slate-100">
                            {storeCart.items.map(item => (
                              <div key={item.product.id} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="font-bold text-slate-900 text-sm truncate">{item.product.name}</h4>
                                    <a
                                      href={getStorePurchaseUrl(storeName, item.product.name, item.product.url)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-blue-600 hover:text-blue-800 transition text-[11px] font-bold inline-flex items-center gap-0.5 shrink-0"
                                      title={`Ir al producto en ${storeName}`}
                                    >
                                      <span>Ver en {storeName}</span>
                                      <ExternalLink className="h-2.5 w-2.5" />
                                    </a>
                                  </div>
                                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                                    <span className="text-slate-500 font-mono text-xs">
                                      RD$ {item.product.price.toFixed(2)} / unidad
                                    </span>
                                    {item.product.originalPrice && item.product.originalPrice > item.product.price && (
                                      <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                                        🔥 Ahorras RD$ {((item.product.originalPrice - item.product.price) * item.quantity).toFixed(2)}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {/* Quantity Counter */}
                                <div className="flex items-center gap-2 shrink-0">
                                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                                    <button
                                      onClick={() => updateQuantity(item.product.id, storeName, -1)}
                                      className="p-1.5 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
                                    >
                                      <Minus className="h-3.5 w-3.5" />
                                    </button>
                                    <span className="px-3 font-mono font-extrabold text-xs text-slate-900">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() => updateQuantity(item.product.id, storeName, 1)}
                                      className="p-1.5 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
                                    >
                                      <Plus className="h-3.5 w-3.5" />
                                    </button>
                                  </div>

                                  <span className="font-mono font-extrabold text-slate-900 w-20 text-right">
                                    RD$ {(item.product.price * item.quantity).toFixed(2)}
                                  </span>

                                  <button
                                    onClick={() => removeFromCart(item.product.id, storeName)}
                                    className="text-slate-400 hover:text-rose-600 transition p-1 cursor-pointer"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Footer per Store Cart */}
                          <div className="bg-slate-50/50 border-t border-slate-100 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                              <span>
                                Ir al establecimiento en {selectedCity}:
                              </span>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
                              <span className="font-mono font-black text-slate-900 text-sm">
                                Subtotal Tienda: RD$ {storeCart.subtotal.toFixed(2)}
                              </span>

                              <button
                                onClick={() => {
                                  setComparatorSearch(storeName);
                                  setActiveView('map');
                                }}
                                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-xl transition flex items-center gap-1 shadow-xs cursor-pointer shrink-0"
                              >
                                <Compass className="h-3.5 w-3.5" />
                                <span>Ubicación en Mapa</span>
                              </button>

                              <a
                                href={getStorePurchaseUrl(storeName)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
                                title={`Abrir web oficial de ${storeName}`}
                              >
                                <span>Ir a {storeName}</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <button
                      onClick={clearCart}
                      className="text-xs text-rose-600 hover:text-rose-800 font-bold transition flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Vaciar Lista
                    </button>

                    <button
                      onClick={() => setActiveView('comparator')}
                      className="text-xs text-blue-700 font-bold hover:underline cursor-pointer"
                    >
                      + Seguir Agregando Productos
                    </button>
                  </div>

                </div>

                {/* Physical Shopping Route Summary Card (Right Col) */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-6 sticky top-28">
                    <h3 className="text-lg font-black tracking-tight text-white flex items-center justify-between">
                      <span>Resumen de tu Ahorro</span>
                      <PiggyBank className="h-6 w-6 text-emerald-400" />
                    </h3>

                    <div className="space-y-3 text-xs border-b border-slate-800 pb-4">
                      <div className="flex justify-between text-slate-300">
                        <span>Total estimado ({totalItemsCount} art.):</span>
                        <span className="font-mono font-bold text-white">RD$ {totalSubtotal.toFixed(2)}</span>
                      </div>

                      {savedAmount > 0 && (
                        <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center justify-between text-emerald-300">
                          <span className="font-extrabold flex items-center gap-1">
                            <Coins className="h-4 w-4 text-amber-400" />
                            Ahorro Estimado Conseguido:
                          </span>
                          <span className="font-mono font-black text-sm text-amber-300">-RD$ {savedAmount.toFixed(2)}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => setActiveView('map')}
                        className="w-full py-3.5 bg-gradient-to-r from-rose-600 to-emerald-600 hover:from-rose-700 hover:to-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Compass className="h-4 w-4" />
                        Ver Ruta y Mapa de Supermercados
                      </button>

                      <button
                        onClick={() => window.print()}
                        className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer border border-slate-700"
                      >
                        <span>Imprimir / Llevar Lista al Supermercado</span>
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-400 text-center leading-normal pt-2 border-t border-slate-800">
                      📍 DomiAhorro compara los precios oficiales y te guía al establecimiento o tienda online para comprar directamente al mejor precio.
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* SIEMPRE VISIBLE AL FINAL DE LA PÁGINA (Antes de la última sección/footer) */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <SupermarketMapSection
            onSelectStoreForFilter={(storeName) => {
              setComparatorSearch(storeName);
              setActiveView('comparator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>

      </main>

      {/* Security & Ethics Modal */}
      <SecurityModal isOpen={isSecurityModalOpen} onClose={() => setIsSecurityModalOpen(false)} />

      {/* Price Alerts Modal */}
      <PriceAlertsModal
        isOpen={isPriceAlertModalOpen}
        onClose={() => setIsPriceAlertModalOpen(false)}
        selectedProduct={selectedProductForAlert || selectedProductForComparison}
        alerts={priceAlerts}
        onSaveAlert={handleSaveAlert}
        onDeleteAlert={handleDeleteAlert}
        onSimulatePriceDrop={handleSimulatePriceDrop}
        onClearTriggeredAlerts={handleClearTriggeredAlerts}
      />

      {/* Real-time Simulated Price Drop Toast Banner */}
      <AnimatePresence>
        {activeToastAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-16 right-4 z-50 max-w-md bg-slate-900 border-2 border-emerald-500 text-white rounded-2xl p-4 shadow-2xl flex items-start gap-3"
          >
            <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl shrink-0">
              <BellRing className="h-6 w-6 animate-bounce" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1">
                  <DominicanFlagBadge className="h-2.5 w-3.5" />
                  ¡ALERTA DE DESCUENTO EN RD!
                </span>
                <button
                  onClick={() => setActiveToastAlert(null)}
                  className="text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <h4 className="font-extrabold text-white text-xs mt-1 truncate">
                {activeToastAlert.productName}
              </h4>
              <p className="text-[11px] text-slate-300 mt-1">
                ¡El precio bajó a <strong className="text-emerald-400 font-mono">RD$ {activeToastAlert.triggeredPrice?.toLocaleString()}</strong> en <strong className="text-amber-300">{activeToastAlert.triggeredStore || activeToastAlert.currentStore}</strong>!
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <a
                  href={getStorePurchaseUrl(activeToastAlert.triggeredStore || activeToastAlert.currentStore, activeToastAlert.productName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-[11px] rounded-lg transition flex items-center gap-1 shadow-sm"
                >
                  <span>Comprar Oferta</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  onClick={() => {
                    setIsPriceAlertModalOpen(true);
                    setActiveToastAlert(null);
                  }}
                  className="px-2.5 py-1.5 bg-slate-800 text-slate-300 text-[11px] font-bold rounded-lg hover:bg-slate-700 transition cursor-pointer"
                >
                  Ver Alertas
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-8 mt-12 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1.5">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="font-black text-white text-sm font-display">
                DOMI<span className="text-rose-500">AHORRO</span> SHOP
              </span>
              <DominicanFlagBadge className="h-3.5 w-5" />
              <GuiraIcon className="h-4 w-4 text-amber-400" />
              <TamboraIcon className="h-4 w-4 text-rose-400" />
            </div>
            <p className="text-[11px] text-slate-400">
              Plataforma dominicana para comparar y ahorrar en supermercados en tiempo real.
            </p>
          </div>

          <div className="text-[11px] text-slate-500 flex items-center gap-1.5 flex-wrap justify-center sm:justify-end">
            <span>Sirena • Jumbo • Bravo • El Nacional • Olé • Plaza Lama • Aprecio • Garrido • MercaJumbo • PriceSmart RD</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
