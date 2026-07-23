import React, { useState } from 'react';
import { ShieldCheck, Lock, ExternalLink, CheckCircle2, AlertCircle, Eye, Globe } from 'lucide-react';
import { DominicanFlagBadge } from './DominicanCultureIcons';

export const OFFICIAL_DOMINICAN_STORES = [
  { name: 'Sirena', domain: 'sirena.do', url: 'https://sirena.do/', status: 'Oficial & SSL Encriptado' },
  { name: 'Jumbo', domain: 'jumbo.com.do', url: 'https://jumbo.com.do/', status: 'Oficial & SSL Encriptado' },
  { name: 'Supermercados Bravo', domain: 'bravo.com.do', url: 'https://www.bravo.com.do/', status: 'Oficial & SSL Encriptado' },
  { name: 'PriceSmart RD', domain: 'pricesmart.com', url: 'https://www.pricesmart.com/site/do/es', status: 'Oficial & SSL Encriptado' },
  { name: 'Plaza Lama', domain: 'plazalama.com.do', url: 'https://plazalama.com.do/', status: 'Oficial & SSL Encriptado' },
  { name: 'El Nacional', domain: 'elnacional.com.do', url: 'https://elnacional.com.do/', status: 'Oficial & SSL Encriptado' },
  { name: 'Hipermercados Olé', domain: 'ole.com.do', url: 'https://www.ole.com.do/', status: 'Oficial & SSL Encriptado' },
  { name: 'Garrido', domain: 'garrido.com.do', url: 'https://garrido.com.do/', status: 'Oficial & SSL Encriptado' },
];

export const SecurityBadgeButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-extrabold hover:bg-emerald-900 transition cursor-pointer shadow-xs"
      title="Ver Protocolos de Ciberseguridad & Enlaces Oficiales"
    >
      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
      <span>100% Sitios Oficiales Verificados</span>
      <Lock className="h-3 w-3 text-emerald-400" />
    </button>
  );
};

export const SecurityModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-6 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-xl text-white font-display">
                  Ciberseguridad & Ética Digital
                </h3>
                <DominicanFlagBadge className="h-3.5 w-5" />
              </div>
              <p className="text-xs text-emerald-400 font-semibold mt-0.5">
                Protección al Usuario & Enlaces 100% Directos y Auténticos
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

        {/* Ethics Statement */}
        <div className="space-y-3 text-xs leading-relaxed text-slate-300">
          <p>
            En <strong className="text-white">DomiAhorro RD</strong> la privacidad y seguridad del usuario dominicano es nuestro valor fundamental. Operamos bajo estricta ética digital para garantizar que estés siempre resguardado:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Lock className="h-4 w-4" />
                <span>Navegación Segura (HTTPS)</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Todos los redireccionamientos están encriptados vía SSL y abren en pestañas aisladas con protección `rel="noopener noreferrer"`.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Globe className="h-4 w-4" />
                <span>Webs Oficiales</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Garantizamos que el 100% de los links de compra conducen directamente a los portales oficiales registrados en República Dominicana.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <AlertCircle className="h-4 w-4" />
                <span>Cero Captura de Datos</span>
              </div>
              <p className="text-[11px] text-slate-400">
                No solicitamos tus contraseñas ni datos bancarios. Tus transacciones se ejecutan directamente en la pasarela del supermercado.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Eye className="h-4 w-4" />
                <span>Transparencia Total</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Puedes verificar antes de hacer clic el dominio exacto al que serás redirigido para tu total tranquilidad.
              </p>
            </div>
          </div>
        </div>

        {/* Directory of Verified Official Domains */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Directorio de Dominios Oficiales Verificados</span>
            <span className="text-emerald-400 text-[10px]">8 Cadenas Validadas</span>
          </h4>

          <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
            {OFFICIAL_DOMINICAN_STORES.map(st => (
              <div
                key={st.name}
                className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span className="font-bold text-white">{st.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">({st.domain})</span>
                </div>
                <a
                  href={st.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-bold rounded-lg transition flex items-center gap-1"
                >
                  <span>Visitar Web Oficial</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-black text-xs sm:text-sm rounded-xl transition shadow-lg shadow-emerald-500/20 cursor-pointer"
          >
            Entendido, Continuar Navegando de Forma Segura
          </button>
        </div>

      </div>
    </div>
  );
};
