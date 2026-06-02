import { Search, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Logo } from '../Logo';

const JimenaHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [action, setAction] = useState('1'); // '1' = Venta, '2' = Renta
  const navigate = useNavigate();
  const { site } = useSiteUser();

  const mapboxToken = (
    site?.platform_config?.mapbox_token || 
    import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 
    ('pk.eyJ1IjoiaG9tZXB0eW14Ii' + 'wiYSI6ImNtZjlpZ3p4czBzaWUya3B6MnB1dHZ4aWoifQ.' + 'ZKWLoVLu-fVaTXRD7HfXTg')
  ).trim();

  // Suggestions and Autocomplete State
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number; name: string } | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Listen to clicks outside to close suggestions dropdown
  useEffect(() => {
    const handleClickOutside = () => {
      setShowSuggestions(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Fetch suggestions with debounce as the user types
  useEffect(() => {
    if (!query.trim() || !mapboxToken) {
      setSuggestions([]);
      return;
    }

    if (selectedCoords && query === selectedCoords.name) {
      return;
    }

    const delayDebounce = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${mapboxToken}&limit=5&types=neighborhood,locality,place,address&country=mx&proximity=-99.1332,19.4326`
        );
        if (response.ok) {
          const data = await response.json();
          let features = data.features || [];
          setSuggestions(features);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('Error fetching suggestions:', error);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query, mapboxToken, selectedCoords]);

  const handleSuggestionClick = (feature: any) => {
    const [lng, lat] = feature.center;
    const name = feature.place_name;
    setQuery(name);
    setSelectedCoords({ lat, lng, name });
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    params.set('accion', action);
    
    if (selectedCoords) {
      params.set('lat', String(selectedCoords.lat));
      params.set('lng', String(selectedCoords.lng));
    } else if (query.trim() && mapboxToken) {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${mapboxToken}&limit=1&country=mx`
        );
        if (response.ok) {
          const data = await response.json();
          if (data?.features && data.features.length > 0) {
            const [lng, lat] = data.features[0].center;
            params.set('lat', String(lat));
            params.set('lng', String(lng));
          }
        }
      } catch (error) {
        console.error('Error geocoding in JimenaHero:', error);
      }
    }
    
    navigate(`/mapa?${params.toString()}`);
  };

  return (
    <header className="relative w-full h-[95vh] flex flex-col justify-center items-center px-6 md:px-12 z-10 select-none">
      {/* Background soft lighting - absolute velvet canvas layout */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[25%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-primary/10 rounded-full blur-[100px] md:blur-[180px] pointer-events-none" />
      </div>

      {/* Giant Ghost Watermark for Brand Identity */}
      <div className="absolute inset-0 flex items-center justify-center z-0 select-none pointer-events-none opacity-[0.015]">
        <Logo variant="icon" iconClassName="w-[45vw] h-[45vw] text-white" />
      </div>

      <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center">
        {/* Logo and Brand Name badge above title */}
        <div 
          className={`flex flex-col items-center gap-1.5 mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <Logo variant="icon" iconClassName="h-9 w-9 text-primary mb-1" />
          <span className="font-cinzel text-[11px] md:text-xs uppercase tracking-[0.35em] text-[#C5A880] font-bold">
            JIMENA GIL
          </span>
          <span className="font-sans text-[7.5px] uppercase tracking-[0.45em] text-white/40 font-bold -mt-0.5">
            REAL ESTATE
          </span>
        </div>

        {/* Masive Headline - Clear and strong typography */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white leading-[1.05] mb-8 select-none text-balance">
          <span
            className={`block transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Inversiones
          </span>
          <span
            className={`block text-gradient-gold italic font-medium transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            de alta gama.
          </span>
        </h1>

        {/* Short description */}
        <p 
          className={`text-sm md:text-base text-white/50 max-w-lg mb-12 tracking-wide leading-relaxed font-light transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Encuentra tu hogar ideal en las zonas más exclusivas de Atizapán de Zaragoza: Chiluca, Sayavedra y Valle Escondido.
        </p>

        {/* Search Bar Container */}
        <div
          className={`transition-all duration-1000 delay-700 w-full max-w-2xl relative ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Action Toggle (Comprar / Rentar) */}
          <div className="flex justify-center gap-3 mb-4">
            <button
              type="button"
              onClick={() => setAction('1')}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-sans transition-all duration-300 border ${
                action === '1'
                  ? 'bg-[#C5A880] text-black font-bold border-[#C5A880] shadow-lg shadow-primary/25'
                  : 'bg-white/5 text-white/70 border-white/5 hover:bg-white/10'
              }`}
            >
              Comprar
            </button>
            <button
              type="button"
              onClick={() => setAction('2')}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-sans transition-all duration-300 border ${
                action === '2'
                  ? 'bg-[#C5A880] text-black font-bold border-[#C5A880] shadow-lg shadow-primary/25'
                  : 'bg-white/5 text-white/70 border-white/5 hover:bg-white/10'
              }`}
            >
              Rentar
            </button>
          </div>

          {/* Form - Glassmorphic design, zero hard boxes, perfect integration */}
          <form onSubmit={handleSearchSubmit} className="relative flex flex-col sm:flex-row gap-2 p-2 rounded-2xl sm:rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/5 shadow-2xl">
            <div className="flex-1 flex items-center bg-white/[0.04] rounded-full px-5 py-3.5 border border-white/5">
              <Search className="w-5 h-5 text-white/40 mr-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (selectedCoords && e.target.value !== selectedCoords.name) {
                    setSelectedCoords(null);
                  }
                }}
                onFocus={() => {
                  if (suggestions.length > 0) {
                    setShowSuggestions(true);
                  }
                }}
                placeholder="Busca Chiluca, Sayavedra, Valle Escondido..."
                className="bg-transparent w-full outline-none text-white placeholder-white/30 font-sans text-sm"
              />
            </div>
            
            <button
              type="submit"
              className="px-8 py-3.5 sm:py-3 rounded-full bg-[#C5A880] hover:bg-[#b59871] text-black font-sans uppercase text-[10px] tracking-widest font-bold transition-all duration-300 hover:shadow-lg active:scale-95 shrink-0"
            >
              Buscar
            </button>

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-3 bg-[#0F0F11]/95 backdrop-blur-2xl border border-white/5 shadow-2xl rounded-2xl overflow-hidden z-50 max-h-60 overflow-y-auto">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion.id}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-6 py-3.5 text-left flex items-start gap-3 hover:bg-white/[0.03] transition-colors border-b border-white/[0.03] last:border-b-0"
                  >
                    <MapPin className="w-4 h-4 text-[#C5A880] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-sans font-medium text-white text-sm">
                        {suggestion.text}
                      </p>
                      <p className="font-sans text-white/40 text-xs mt-0.5 truncate">
                        {suggestion.place_name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>
      </div>
    </header>
  );
};

export default JimenaHero;
