import React from 'react';

// Dominican Flag Badge (Banderita Dominicana 🇩🇴)
export const DominicanFlagBadge: React.FC<{ className?: string }> = ({ className = "h-4 w-6" }) => {
  return (
    <span
      className={`inline-flex rounded-xs overflow-hidden shadow-xs border border-slate-300/60 shrink-0 ${className}`}
      title="República Dominicana 🇩🇴"
    >
      <svg viewBox="0 0 36 24" className="w-full h-full">
        {/* Blue top left, Red top right, Red bottom left, Blue bottom right */}
        <rect x="0" y="0" width="16" height="10" fill="#002D62" />
        <rect x="20" y="0" width="16" height="10" fill="#CE1126" />
        <rect x="0" y="14" width="16" height="10" fill="#CE1126" />
        <rect x="20" y="14" width="16" height="10" fill="#002D62" />
        {/* White Cross */}
        <rect x="16" y="0" width="4" height="24" fill="#FFFFFF" />
        <rect x="0" y="10" width="36" height="4" fill="#FFFFFF" />
        {/* Coat of arms mini green center dot */}
        <circle cx="18" cy="12" r="1.5" fill="#006b3c" />
      </svg>
    </span>
  );
};

// Dominican Güira Icon (Instrumento típico de metal calado y peine)
export const GuiraIcon: React.FC<{ className?: string; color?: string }> = ({
  className = "h-6 w-6",
  color = "currentColor"
}) => {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Cylinder body with metallic ridges */}
      <rect x="18" y="10" width="28" height="44" rx="14" fill="none" stroke={color} />
      {/* Handle */}
      <path d="M 46 20 C 56 20, 56 44, 46 44" stroke={color} strokeWidth="3" />
      {/* Textures / Metallic lines */}
      <line x1="24" y1="18" x2="40" y2="18" strokeDasharray="2 2" stroke={color} />
      <line x1="22" y1="26" x2="42" y2="26" strokeDasharray="2 2" stroke={color} />
      <line x1="22" y1="34" x2="42" y2="34" strokeDasharray="2 2" stroke={color} />
      <line x1="24" y1="42" x2="40" y2="42" strokeDasharray="2 2" stroke={color} />
      {/* Scraper / Gancho Peine */}
      <path d="M 8 16 L 22 28" stroke="#f59e0b" strokeWidth="3" />
      <path d="M 6 12 L 10 20" stroke="#f59e0b" strokeWidth="2.5" />
    </svg>
  );
};

// Dominican Tambora Icon (Tambor típico merenguero con baqueta)
export const TamboraIcon: React.FC<{ className?: string; color?: string }> = ({
  className = "h-6 w-6",
  color = "currentColor"
}) => {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Main Wooden Barrel Drum */}
      <ellipse cx="32" cy="16" rx="20" ry="8" fill="none" stroke={color} strokeWidth="3" />
      <path d="M 12 16 L 12 48 C 12 54, 52 54, 52 48 L 52 16" stroke={color} strokeWidth="3" />
      <ellipse cx="32" cy="48" rx="20" ry="8" fill="none" stroke={color} strokeWidth="2.5" />
      {/* Rope lacing zig-zag */}
      <path d="M 14 18 L 22 48 L 32 18 L 42 48 L 50 18" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 1" />
      {/* Drum sticks / Baquetas crossing */}
      <line x1="10" y1="12" x2="44" y2="52" stroke="#dc2626" strokeWidth="3" />
      <circle cx="10" cy="12" r="3" fill="#dc2626" />
    </svg>
  );
};

// Cultural Decorative Header Banner
export const DominicanCulturalAccent: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-3 bg-gradient-to-r from-rose-900/40 via-amber-900/30 to-blue-900/40 px-3.5 py-1.5 rounded-2xl border border-amber-500/30 text-amber-300 text-xs font-extrabold shadow-sm">
      <DominicanFlagBadge className="h-3.5 w-5" />
      <div className="flex items-center gap-1.5 text-amber-200">
        <GuiraIcon className="h-4 w-4 text-amber-400 shrink-0" />
        <span className="hidden sm:inline">Orgullo Dominicano</span>
        <TamboraIcon className="h-4 w-4 text-rose-400 shrink-0" />
      </div>
      <span className="text-[10px] text-emerald-300 font-mono font-bold bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
        Compara & Ahorra en RD
      </span>
    </div>
  );
};
