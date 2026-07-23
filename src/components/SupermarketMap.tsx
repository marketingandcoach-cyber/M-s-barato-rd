import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Navigation,
  Phone,
  Clock,
  ExternalLink,
  Search,
  CheckCircle2,
  SlidersHorizontal,
  Compass,
  Star,
  Layers,
  Sparkles,
  ShoppingBag,
  Info,
  Map,
  LocateFixed
} from 'lucide-react';
import { SupermarketBranch, StoreName } from '../types';
import { dominicanBranches } from '../data/supermarketBranches';
import { DominicanFlagBadge, GuiraIcon, TamboraIcon } from './DominicanCultureIcons';

interface SupermarketMapProps {
  onSelectStoreForFilter?: (storeName: StoreName) => void;
}

export const SupermarketMapSection: React.FC<SupermarketMapProps> = ({
  onSelectStoreForFilter
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('Todos');
  const [selectedStoreType, setSelectedStoreType] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBranch, setActiveBranch] = useState<SupermarketBranch>(
    dominicanBranches[0]
  );
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [mapType, setMapType] = useState<'embed' | 'radar'>('embed');

  // Filter branches based on city, store chain, and text search
  const filteredBranches = useMemo(() => {
    return dominicanBranches.filter(branch => {
      const matchCity =
        selectedCity === 'Todos' || branch.city.toLowerCase().includes(selectedCity.toLowerCase());
      const matchStore =
        selectedStoreType === 'Todas' || branch.store === selectedStoreType;
      const matchSearch =
        !searchQuery ||
        branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        branch.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
        branch.address.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCity && matchStore && matchSearch;
    });
  }, [selectedCity, selectedStoreType, searchQuery]);

  // Request user location via navigator.geolocation
  const handleGetUserLocation = () => {
    if (!navigator.geolocation) {
      alert('La geolocalización no está soportada por su navegador.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      position => {
        setIsLocating(false);
        const userPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(userPos);

        // Calculate distance to all branches and select the closest one
        if (dominicanBranches.length > 0) {
          let closest = dominicanBranches[0];
          let minDistance = 999999;

          dominicanBranches.forEach(b => {
            const dist = getDistanceFromLatLonInKm(
              userPos.lat,
              userPos.lng,
              b.lat,
              b.lng
            );
            b.distanceKm = Number(dist.toFixed(1));
            if (dist < minDistance) {
              minDistance = dist;
              closest = b;
            }
          });

          setActiveBranch(closest);
        }
      },
      error => {
        setIsLocating(false);
        console.warn('Geolocation error or denied:', error);
        alert('No se pudo obtener la ubicación GPS automática. Puedes seleccionar tu ciudad arriba para ubicar tu supermercado.');
      },
      { timeout: 8000 }
    );
  };

  function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function deg2rad(deg: number) {
    return deg * (Math.PI / 180);
  }

  // Construct Google Maps Embed URL for selected activeBranch
  const embedMapUrl = useMemo(() => {
    if (!activeBranch) return '';
    const query = encodeURIComponent(`${activeBranch.name}, ${activeBranch.address}`);
    return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }, [activeBranch]);

  return (
    <section id="mapa-supermercados-rd" className="bg-slate-900 text-white rounded-3xl p-4 sm:p-7 shadow-2xl border border-slate-800 my-8 relative overflow-hidden font-sans">
      {/* Background Decorative Accents */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Dominican Cultural Accents */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/30 text-amber-300 text-xs font-bold mb-2.5 shadow-sm">
            <DominicanFlagBadge className="h-3.5 w-5" />
            <GuiraIcon className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Mapa en Vivo de Supermercados Dominicanos</span>
            <TamboraIcon className="h-4 w-4 text-rose-400 shrink-0" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2 font-display">
            Ubica tu Supermercado y Ahorra en RD
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed max-w-2xl">
            Encuentra las sucursales de Sirena, Jumbo, Bravo, PriceSmart, El Nacional y Olé más cercanas a tu ubicación con mapa de navegación GPS.
          </p>
        </div>

        {/* Top Action Controls */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleGetUserLocation}
            disabled={isLocating}
            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl transition shadow-lg shadow-emerald-500/20 flex items-center gap-2 cursor-pointer disabled:opacity-50"
            title="Activar GPS para encontrar el súper más cercano"
          >
            <LocateFixed className={`h-4 w-4 ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? 'Ubicando GPS...' : 'Mi Ubicación GPS'}</span>
          </button>

          <div className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex items-center gap-1">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'map' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Map className="h-3.5 w-3.5" />
              <span>Mapa</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'list' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Lista ({filteredBranches.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-slate-800/80 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-slate-700/80 mb-6 flex flex-col md:flex-row items-center justify-between gap-3 relative z-10">
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar sucursal o sector (ej: Churchill, Santiago)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
          />
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs text-slate-400 shrink-0 font-bold flex items-center gap-1">
            <DominicanFlagBadge className="h-3 w-4" />
            Ciudad:
          </span>
          {['Todos', 'Santo Domingo', 'Santo Domingo Este', 'Santiago'].map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
                selectedCity === city
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Store Chain Filter Pills */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs text-slate-400 shrink-0 font-bold">Cadena:</span>
          {['Todas', 'Sirena', 'Jumbo', 'Supermercados Bravo', 'PriceSmart RD', 'El Nacional'].map(store => (
            <button
              key={store}
              onClick={() => setSelectedStoreType(store)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition shrink-0 cursor-pointer ${
                selectedStoreType === store
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {store}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'map' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10">
          
          {/* Map Display Box */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-slate-700/80 h-[420px] sm:h-[500px] relative bg-slate-950 shadow-2xl flex flex-col justify-between">
            
            {/* Map Top Status Header */}
            <div className="bg-slate-900/95 backdrop-blur-md px-4 py-2.5 border-b border-slate-800 flex items-center justify-between z-20">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-slate-200">
                  {activeBranch ? activeBranch.name : 'Selecciona una sucursal'}
                </span>
                <span
                  className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md text-white ml-2"
                  style={{ backgroundColor: activeBranch?.storeColor || '#e11d48' }}
                >
                  {activeBranch?.store}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMapType('embed')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    mapType === 'embed' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Google Maps HD
                </button>
                <button
                  onClick={() => setMapType('radar')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    mapType === 'radar' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Radar Sucursales ({filteredBranches.length})
                </button>
              </div>
            </div>

            {/* Map Canvas Content */}
            <div className="relative w-full flex-1 bg-slate-950 overflow-hidden">
              {mapType === 'embed' && activeBranch ? (
                <iframe
                  title={`Mapa de ${activeBranch.name}`}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: 0, filter: 'contrast(1.05) brightness(0.95)' }}
                  src={embedMapUrl}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                /* Interactive Vector Radar Grid */
                <div className="w-full h-full relative bg-slate-950 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] p-4 overflow-y-auto">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredBranches.map(branch => {
                      const isSelected = activeBranch.id === branch.id;
                      return (
                        <button
                          key={branch.id}
                          onClick={() => setActiveBranch(branch)}
                          className={`p-3.5 rounded-xl border text-left transition relative cursor-pointer ${
                            isSelected
                              ? 'bg-rose-950/70 border-rose-500 ring-2 ring-rose-500/50 text-white shadow-xl scale-[1.02]'
                              : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md text-white"
                              style={{ backgroundColor: branch.storeColor }}
                            >
                              {branch.store}
                            </span>
                            {branch.distanceKm && (
                              <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                                {branch.distanceKm} km
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-xs text-white line-clamp-1">{branch.name}</h4>
                          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-rose-500 shrink-0" />
                            {branch.sector}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Map Footer Bar */}
            <div className="bg-slate-900/95 backdrop-blur-md px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 z-20">
              <span className="flex items-center gap-1.5">
                <Info className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Ubicación: <strong>{activeBranch.sector}, {activeBranch.city}</strong></span>
              </span>

              <a
                href={activeBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-lg transition flex items-center gap-1 shadow-sm"
              >
                <span>Navegar en Google Maps App</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

          </div>

          {/* Active Branch Detail Sidebar */}
          <div className="lg:col-span-4 bg-slate-800/90 backdrop-blur-md rounded-2xl p-5 border border-slate-700/80 shadow-xl flex flex-col justify-between h-[420px] sm:h-[500px] overflow-y-auto scrollbar-thin">
            <div className="space-y-4">
              {/* Branch Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-lg text-white inline-block mb-2 shadow-xs"
                    style={{ backgroundColor: activeBranch.storeColor }}
                  >
                    {activeBranch.store}
                  </span>
                  <h3 className="text-xl font-black text-white leading-tight font-display">
                    {activeBranch.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-xl text-amber-400 text-xs font-bold">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{activeBranch.rating}</span>
                </div>
              </div>

              {/* Address & Hours */}
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-700 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-slate-200 font-medium">
                  <MapPin className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{activeBranch.address}</span>
                </div>

                <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{activeBranch.hours}</span>
                  </span>
                  <span className="text-emerald-400 font-bold bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">
                    Abierto
                  </span>
                </div>

                {activeBranch.phone && (
                  <div className="flex items-center gap-1.5 text-slate-400 pt-1 border-t border-slate-800">
                    <Phone className="h-3.5 w-3.5 text-sky-400" />
                    <span>Tel: {activeBranch.phone}</span>
                  </div>
                )}
              </div>

              {/* Services & Facilities */}
              <div>
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Servicios de la Sucursal
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeBranch.features.map((feat, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 text-[11px] font-medium flex items-center gap-1"
                    >
                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2">
                <a
                  href={activeBranch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-black text-xs sm:text-sm rounded-xl transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Ir al Establecimiento (Google Maps)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {onSelectStoreForFilter && (
                  <button
                    onClick={() => onSelectStoreForFilter(activeBranch.store)}
                    className="w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer border border-slate-600"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    <span>Ver Precios & Ahorro en {activeBranch.store}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* List View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
          {filteredBranches.map(branch => (
            <div
              key={branch.id}
              className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80 hover:border-slate-600 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md text-white"
                    style={{ backgroundColor: branch.storeColor }}
                  >
                    {branch.store}
                  </span>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span>{branch.rating}</span>
                  </div>
                </div>

                <h4 className="font-bold text-white text-base leading-snug font-display">{branch.name}</h4>
                <p className="text-xs text-slate-400 mt-1 flex items-start gap-1">
                  <MapPin className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </p>

                <div className="mt-3 pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Clock className="h-3.5 w-3.5" />
                    {branch.hours}
                  </span>
                  {branch.distanceKm && (
                    <span className="font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded">
                      {branch.distanceKm} km
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center gap-2">
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Navegar</span>
                </a>
                <button
                  onClick={() => {
                    setActiveBranch(branch);
                    setViewMode('map');
                  }}
                  className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Ver Mapa
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
