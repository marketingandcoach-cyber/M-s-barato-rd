import React, { useState } from 'react';
import {
  Bell,
  BellRing,
  CheckCircle2,
  Trash2,
  TrendingDown,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  Mail,
  Smartphone,
  Info,
  DollarSign,
  Tag,
  ArrowDownRight
} from 'lucide-react';
import { Product, PriceAlert, StoreName } from '../types';
import { DominicanFlagBadge, GuiraIcon, TamboraIcon } from './DominicanCultureIcons';
import { getStorePurchaseUrl } from '../App';

interface PriceAlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct: Product | null;
  alerts: PriceAlert[];
  onSaveAlert: (newAlert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  onDeleteAlert: (alertId: string) => void;
  onSimulatePriceDrop: (alertId: string) => void;
  onClearTriggeredAlerts: () => void;
}

export const PriceAlertsModal: React.FC<PriceAlertsModalProps> = ({
  isOpen,
  onClose,
  selectedProduct,
  alerts,
  onSaveAlert,
  onDeleteAlert,
  onSimulatePriceDrop,
  onClearTriggeredAlerts
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'list'>(
    selectedProduct ? 'create' : 'list'
  );

  // Form states for creating alert
  const [targetPrice, setTargetPrice] = useState<number>(() => {
    if (selectedProduct) {
      return Math.round(selectedProduct.price * 0.9); // Default 10% lower threshold
    }
    return 100;
  });
  const [notifyAnyDrop, setNotifyAnyDrop] = useState<boolean>(false);
  const [contactInfo, setContactInfo] = useState<string>('');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentLowestPrice = selectedProduct
    ? Math.min(
        selectedProduct.price,
        ...(selectedProduct.allStorePrices?.map(s => s.price) || [])
      )
    : 0;

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    onSaveAlert({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      productCategory: selectedProduct.category,
      productImage: selectedProduct.image,
      currentPrice: currentLowestPrice,
      currentStore: selectedProduct.store,
      targetPrice: notifyAnyDrop ? currentLowestPrice - 1 : Number(targetPrice),
      contactInfo: contactInfo.trim() || 'Notificaciones en Navegador App',
      notifyAnyDrop
    });

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setActiveTab('list');
    }, 1200);
  };

  const triggeredAlerts = alerts.filter(a => a.triggered);
  const activeAlerts = alerts.filter(a => !a.triggered);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 font-sans">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col justify-between">
        
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 relative z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400">
              <BellRing className="h-6 w-6 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-xl text-white font-display">
                  Alertas Inteligentes de Precios RD
                </h3>
                <DominicanFlagBadge className="h-3.5 w-5" />
              </div>
              <p className="text-xs text-slate-400">
                Notificaciones en tiempo real cuando un producto baje de precio en supermercados
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 relative z-10 shrink-0">
          <button
            onClick={() => setActiveTab('list')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'list'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bell className="h-4 w-4" />
            <span>Mis Alertas Activas ({alerts.length})</span>
            {triggeredAlerts.length > 0 && (
              <span className="bg-rose-600 text-white text-[10px] px-2 py-0.5 rounded-full font-black animate-pulse">
                {triggeredAlerts.length} ¡OFERTA!
              </span>
            )}
          </button>

          {selectedProduct && (
            <button
              onClick={() => setActiveTab('create')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'create'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>Crear Alerta para Producto</span>
            </button>
          )}
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto pr-1 space-y-4 flex-1 scrollbar-thin relative z-10">
          
          {/* CREATE TAB */}
          {activeTab === 'create' && selectedProduct && (
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              
              {/* Product Info Card */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-16 w-16 object-contain bg-white rounded-xl p-1 shrink-0"
                  />
                ) : (
                  <div className="h-16 w-16 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 shrink-0">
                    <Tag className="h-8 w-8" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800">
                    {selectedProduct.category}
                  </span>
                  <h4 className="font-extrabold text-white text-sm mt-1 truncate">
                    {selectedProduct.name}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-xs">
                    <span className="text-slate-400">
                      Precio Actual RD$: <strong className="text-emerald-400 font-mono">RD$ {currentLowestPrice.toLocaleString()}</strong>
                    </span>
                    <span className="text-slate-500">({selectedProduct.store})</span>
                  </div>
                </div>
              </div>

              {/* Price Threshold Target Input */}
              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-3">
                <label className="block text-xs font-bold text-slate-200">
                  ¿A qué precio deseas que te avisemos?
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Option 1: Custom Price */}
                  <div
                    onClick={() => setNotifyAnyDrop(false)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition ${
                      !notifyAnyDrop
                        ? 'bg-amber-950/40 border-amber-500/80 ring-1 ring-amber-500/50'
                        : 'bg-slate-900 border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-white">Precio Umbral Personalizado</span>
                      <input
                        type="radio"
                        checked={!notifyAnyDrop}
                        onChange={() => setNotifyAnyDrop(false)}
                        className="accent-amber-500"
                      />
                    </div>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-400">RD$</span>
                      <input
                        type="number"
                        disabled={notifyAnyDrop}
                        value={targetPrice}
                        onChange={e => setTargetPrice(Number(e.target.value))}
                        min={1}
                        max={currentLowestPrice}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm font-bold text-white font-mono focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2">
                      Te avisamos si baja de <span className="text-amber-300 font-bold">RD$ {targetPrice}</span> (Ahorro de RD$ {(currentLowestPrice - targetPrice) > 0 ? (currentLowestPrice - targetPrice) : 0}).
                    </p>
                  </div>

                  {/* Option 2: Any Drop */}
                  <div
                    onClick={() => setNotifyAnyDrop(true)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition flex flex-col justify-between ${
                      notifyAnyDrop
                        ? 'bg-amber-950/40 border-amber-500/80 ring-1 ring-amber-500/50'
                        : 'bg-slate-900 border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-extrabold text-white flex items-center gap-1">
                          <TrendingDown className="h-3.5 w-3.5 text-emerald-400" />
                          Cualquier Baja de Precio
                        </span>
                        <input
                          type="radio"
                          checked={notifyAnyDrop}
                          onChange={() => setNotifyAnyDrop(true)}
                          className="accent-amber-500"
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                        Avisarme inmediatamente sin importar cuánto baje el precio en cualquier supermercado.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email or Phone field */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Correo electrónico o WhatsApp (Opcional)
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="ejemplo@correo.com o 809-555-0199"
                      value={contactInfo}
                      onChange={e => setContactInfo(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:bg-amber-800 text-slate-950 font-black text-xs sm:text-sm rounded-2xl transition shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                {saveSuccess ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-slate-950" />
                    <span>¡Alerta Guardada con Éxito!</span>
                  </>
                ) : (
                  <>
                    <BellRing className="h-5 w-5" />
                    <span>Activar Alerta de Precio para este Producto</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* LIST TAB */}
          {activeTab === 'list' && (
            <div className="space-y-4">
              
              {/* Triggered Offers Section */}
              {triggeredAlerts.length > 0 && (
                <div className="bg-rose-950/60 border border-rose-500/80 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-rose-300 font-extrabold text-xs uppercase tracking-wider">
                      <Sparkles className="h-4 w-4 text-rose-400 animate-pulse" />
                      <span>¡Ofertas Detectadas en República Dominicana!</span>
                    </div>
                    <button
                      onClick={onClearTriggeredAlerts}
                      className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer"
                    >
                      Limpiar notificadas
                    </button>
                  </div>

                  <div className="space-y-2">
                    {triggeredAlerts.map(alert => (
                      <div
                        key={alert.id}
                        className="bg-slate-900 border border-rose-500/50 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
                            <TrendingDown className="h-5 w-5" />
                          </div>
                          <div>
                            <h5 className="font-extrabold text-white text-xs sm:text-sm">
                              {alert.productName}
                            </h5>
                            <p className="text-xs text-slate-300">
                              Bajó a <strong className="text-emerald-400 font-mono">RD$ {alert.triggeredPrice?.toLocaleString()}</strong> en{' '}
                              <strong className="text-amber-400">{alert.triggeredStore || alert.currentStore}</strong>
                            </p>
                          </div>
                        </div>

                        <a
                          href={getStorePurchaseUrl(alert.triggeredStore || alert.currentStore, alert.productName)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs rounded-xl transition flex items-center justify-center gap-1.5 shrink-0"
                        >
                          <span>Comprar Oferta en {alert.triggeredStore || alert.currentStore}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Watchlist */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-black uppercase text-slate-300 tracking-wider flex items-center gap-2">
                    <GuiraIcon className="h-4 w-4 text-amber-400" />
                    <span>Productos Monitoreados en RD ({activeAlerts.length})</span>
                  </h4>
                  
                  {activeAlerts.length > 0 && (
                    <span className="text-[11px] text-slate-400">
                      Rastreando precios en Sirena, Jumbo, Bravo, etc.
                    </span>
                  )}
                </div>

                {activeAlerts.length === 0 ? (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
                    <div className="inline-flex p-4 bg-slate-900 rounded-full text-amber-400 border border-slate-800">
                      <Bell className="h-8 w-8 text-slate-500" />
                    </div>
                    <h5 className="font-extrabold text-white text-sm">No tienes alertas de precios activas</h5>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      Explora los productos en el comparador y presiona el ícono de la campanita 🔔 para recibir una notificación cuando bajen de precio.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {activeAlerts.map(alert => (
                      <div
                        key={alert.id}
                        className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700 transition"
                      >
                        <div className="flex items-center gap-3">
                          {alert.productImage ? (
                            <img
                              src={alert.productImage}
                              alt={alert.productName}
                              className="h-12 w-12 object-contain bg-white rounded-xl p-1 shrink-0"
                            />
                          ) : (
                            <div className="h-12 w-12 bg-slate-800 rounded-xl flex items-center justify-center text-amber-400 shrink-0">
                              <Bell className="h-6 w-6" />
                            </div>
                          )}

                          <div>
                            <h5 className="font-extrabold text-white text-xs sm:text-sm line-clamp-1">
                              {alert.productName}
                            </h5>
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
                              <span>Precio actual: <strong className="text-slate-200">RD$ {alert.currentPrice}</strong></span>
                              <span>•</span>
                              <span>Objetivo: <strong className="text-amber-400 font-mono">RD$ {alert.targetPrice}</strong></span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center">
                          {/* Simulation button for user testing */}
                          <button
                            onClick={() => onSimulatePriceDrop(alert.id)}
                            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 rounded-xl text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                            title="Simula un descuento real para probar la notificación"
                          >
                            <TrendingDown className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Simular Baja</span>
                          </button>

                          <button
                            onClick={() => onDeleteAlert(alert.id)}
                            className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 rounded-xl transition cursor-pointer"
                            title="Eliminar alerta"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

        {/* Footer Info */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 relative z-10 shrink-0">
          <span className="flex items-center gap-1.5 text-[11px]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>Notificaciones locales 100% privadas y encriptadas</span>
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
