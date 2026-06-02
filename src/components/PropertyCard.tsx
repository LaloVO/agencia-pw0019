import { Link } from 'react-router-dom';
import { Bed, Bath, Square } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(' • ') || '';

  if (variant === 'compact') {
    return (
      <Link to={`/properties/${property.id}`} className="group block bg-[#121214]/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
          <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-[#C5A880] text-black text-[10px] font-sans font-bold uppercase tracking-wider rounded-full">
              {badge}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-white font-sans font-bold text-lg">
              {formatPrice(property.precio)}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-sans font-bold text-base text-white group-hover:text-[#C5A880] transition-colors mb-1 truncate">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-white/40 mb-3 truncate">{location}</p>
          <div className="flex gap-4 text-xs text-white/40">
            {property.habitaciones != null && (
              <span className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.habitaciones}
              </span>
            )}
            {property.banios != null && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.banios}
              </span>
            )}
            {property.area != null && (
              <span className="flex items-center gap-1">
                <Square className="w-3.5 h-3.5 text-[#C5A880]" />
                {property.area}m²
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/properties/${property.id}`} className="min-w-[85vw] md:min-w-[40vw] group cursor-pointer snap-center block">
      <div className="relative aspect-[4/3] mb-5 overflow-hidden rounded-3xl border border-white/5">
        <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-[#C5A880] text-black text-[10px] font-sans font-bold uppercase tracking-wider rounded-full shadow-lg shadow-black/30">
            {badge}
          </span>
        </div>
      </div>
      <div className="flex justify-between items-start px-2">
        <div>
          <h3 className="font-sans font-bold text-lg md:text-xl text-white mb-1 group-hover:text-[#C5A880] transition-colors duration-300">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-white/50">
            {location}{property.area ? ` • ${property.area}m²` : ''}
          </p>
        </div>
        <span className="font-sans font-bold text-base md:text-lg text-white/90 whitespace-nowrap ml-4">
          {formatPrice(property.precio)}
        </span>
      </div>
    </Link>
  );
};

export default PropertyCard;
