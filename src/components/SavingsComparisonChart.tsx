import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from 'recharts';
import { CartItem, StoreName } from '../types';
import { TrendingDown, PiggyBank, ArrowDownRight, Award, Building2, BarChart3, Info } from 'lucide-react';
import { DominicanFlagBadge, GuiraIcon, TamboraIcon } from './DominicanCultureIcons';

interface SavingsComparisonChartProps {
  cart: CartItem[];
  allStores: StoreName[];
}

export const SavingsComparisonChart: React.FC<SavingsComparisonChartProps> = ({ cart, allStores }) => {
  const [chartMode, setChartMode] = useState<'summary' | 'all_stores'>('summary');

  // Compute cost stats
  const {
    mostExpensiveTotal,
    cheapestTotal,
    netSavings,
    savingsPercentage,
    storeTotals,
    itemCount
  } = useMemo(() => {
    if (cart.length === 0) {
      // Demo data when cart is empty so user sees how it works
      const demoExpensive = 4850;
      const demoCheapest = 3720;
      const demoSavings = demoExpensive - demoCheapest;
      return {
        mostExpensiveTotal: demoExpensive,
        cheapestTotal: demoCheapest,
        netSavings: demoSavings,
        savingsPercentage: Math.round((demoSavings / demoExpensive) * 100),
        storeTotals: [
          { store: 'Supermercado Más Caro', cost: demoExpensive, fill: '#f43f5e', isHighest: true },
          { store: 'Sirena', cost: 4120, fill: '#3b82f6' },
          { store: 'Jumbo', cost: 3980, fill: '#eab308' },
          { store: 'Bravo', cost: 3850, fill: '#8b5cf6' },
          { store: 'El Nacional', cost: 4300, fill: '#64748b' },
          { store: 'Supermercado Más Barato', cost: demoCheapest, fill: '#10b981', isLowest: true }
        ],
        itemCount: 0
      };
    }

    let maxTotal = 0;
    let minTotal = 0;

    // Calculate per-store totals for the user's exact cart items
    const totalsByStore: Record<string, number> = {};
    allStores.forEach(st => { totalsByStore[st] = 0; });

    cart.forEach(item => {
      const basePrice = item.product.price;
      const allPrices = item.product.allStorePrices || [];
      
      // Max & Min for this item across known prices
      const itemPrices = [basePrice, ...allPrices.map(p => p.price)];
      const maxItemPrice = Math.max(...itemPrices);
      const minItemPrice = Math.min(...itemPrices);

      maxTotal += maxItemPrice * item.quantity;
      minTotal += minItemPrice * item.quantity;

      // Add to store-specific totals
      allStores.forEach(st => {
        const storeMatch = allPrices.find(p => p.store === st);
        const storeItemPrice = storeMatch ? storeMatch.price : (item.product.store === st ? basePrice : minItemPrice * 1.05);
        totalsByStore[st] = (totalsByStore[st] || 0) + (storeItemPrice * item.quantity);
      });
    });

    const diff = maxTotal - minTotal;
    const pct = maxTotal > 0 ? Math.round((diff / maxTotal) * 100) : 0;

    // Map store totals for chart
    const storeChartData = Object.entries(totalsByStore)
      .map(([store, cost]) => ({
        store,
        cost: Math.round(cost * 100) / 100,
        fill: '#3b82f6'
      }))
      .sort((a, b) => b.cost - a.cost);

    // Identify highest and lowest store
    if (storeChartData.length > 0) {
      storeChartData[0].fill = '#e11d48'; // Rose for highest
      storeChartData[storeChartData.length - 1].fill = '#10b981'; // Emerald for lowest
    }

    // Summary data comparing Most Expensive vs Cheapest
    const summaryData = [
      {
        category: 'Supermercado Más Caro',
        cost: Math.round(maxTotal * 100) / 100,
        fill: '#f43f5e',
        label: 'Costo Máximo'
      },
      {
        category: 'Supermercado Más Barato',
        cost: Math.round(minTotal * 100) / 100,
        fill: '#10b981',
        label: 'Costo Mínimo (Ahorro)'
      }
    ];

    return {
      mostExpensiveTotal: maxTotal,
      cheapestTotal: minTotal,
      netSavings: diff,
      savingsPercentage: pct,
      storeTotals: chartMode === 'summary' ? summaryData : storeChartData,
      itemCount: cart.reduce((sum, i) => sum + i.quantity, 0)
    };
  }, [cart, allStores, chartMode]);

  // Custom tooltip for recharts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-white text-xs space-y-1">
          <p className="font-extrabold text-amber-300 flex items-center gap-1">
            <DominicanFlagBadge className="h-2.5 w-3.5" />
            {data.category || data.store}
          </p>
          <p className="font-mono text-sm font-black text-emerald-400">
            RD$ {Number(data.cost).toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          {data.category === 'Supermercado Más Barato' && (
            <p className="text-[10px] text-emerald-300 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
              ¡Ahorro directo de RD$ {netSavings.toLocaleString('es-DO', { minimumFractionDigits: 2 })}!
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
              <BarChart3 className="h-5 w-5" />
            </span>
            <h3 className="font-black text-lg text-slate-900 font-display">
              Gráfico de Ahorro Neto: Más Caro vs Más Barato
            </h3>
            <DominicanFlagBadge className="h-3.5 w-5" />
          </div>
          <p className="text-xs text-slate-500">
            Comparativa visual en Recharts de la costo total de tu lista de productos en supermercados dominicanos.
          </p>
        </div>

        {/* Chart View Selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setChartMode('summary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              chartMode === 'summary'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Más Caro vs Barato
          </button>
          <button
            onClick={() => setChartMode('all_stores')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              chartMode === 'all_stores'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Todas las Cadenas
          </button>
        </div>
      </div>

      {/* KPI Cards Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Most Expensive Store */}
        <div className="bg-rose-50/70 border border-rose-200/80 p-4 rounded-2xl space-y-1">
          <span className="text-[10px] font-black uppercase text-rose-700 tracking-wider flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5 text-rose-600" />
            Súper Más Caro
          </span>
          <span className="font-mono text-xl sm:text-2xl font-black text-slate-900 block">
            RD$ {mostExpensiveTotal.toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-[11px] text-rose-800 font-semibold block">
            Costo máximo estimado sin optimización
          </span>
        </div>

        {/* Most Economical Store */}
        <div className="bg-emerald-50/70 border border-emerald-200/80 p-4 rounded-2xl space-y-1">
          <span className="text-[10px] font-black uppercase text-emerald-800 tracking-wider flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-emerald-600" />
            Súper Más Barato
          </span>
          <span className="font-mono text-xl sm:text-2xl font-black text-slate-900 block">
            RD$ {cheapestTotal.toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-[11px] text-emerald-800 font-bold block">
            Costo mínimo garantizado
          </span>
        </div>

        {/* Net Savings Badge */}
        <div className="bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 p-4 rounded-2xl space-y-1 shadow-md relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider flex items-center gap-1 text-slate-950">
              <PiggyBank className="h-4 w-4 text-slate-950" />
              Ahorro Neto Obtenido
            </span>
            <span className="bg-slate-950 text-amber-300 font-black text-[10px] px-2 py-0.5 rounded-full">
              -{savingsPercentage}%
            </span>
          </div>
          <span className="font-mono text-xl sm:text-2xl font-black text-slate-950 block">
            RD$ {netSavings.toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-[11px] font-bold text-slate-900 block">
            ¡Dinero que se queda en tu bolsillo!
          </span>
        </div>
      </div>

      {/* Empty cart warning note if applicable */}
      {cart.length === 0 && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-2 text-amber-900 text-xs">
          <Info className="h-4 w-4 text-amber-600 shrink-0" />
          <span>
            <strong>Ejemplo ilustrativo:</strong> Agrega productos a tu carrito para calcular en vivo el ahorro exacto con los precios actuales.
          </span>
        </div>
      )}

      {/* Recharts Visual Bar Chart */}
      <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 text-white space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="font-bold flex items-center gap-1.5">
            <GuiraIcon className="h-4 w-4 text-amber-400" />
            <span>Comparativa en Valores Reales RD$</span>
          </span>
          <span className="text-[11px] text-slate-400">
            {itemCount > 0 ? `${itemCount} unidades en lista` : 'Demostración con Canasta Básica'}
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={storeTotals}
              margin={{ top: 20, right: 20, left: 10, bottom: 25 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis
                dataKey={chartMode === 'summary' ? 'category' : 'store'}
                stroke="#94a3b8"
                tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 700 }}
                interval={0}
                tickLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickFormatter={(val) => `RD$${val}`}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="cost" radius={[8, 8, 0, 0]} barSize={chartMode === 'summary' ? 64 : 36}>
                {storeTotals.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-800 text-xs text-slate-400 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500 inline-block" />
            <span>Supermercado Más Caro</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-emerald-500 inline-block" />
            <span>Supermercado Más Barato / Optimizada</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-500 inline-block" />
            <span>Otras Cadenas en RD</span>
          </div>
        </div>
      </div>

    </div>
  );
};
