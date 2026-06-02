import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const whatsappNumber = user?.telefono_usuario?.replace(/\D/g, '') ?? '';
  const whatsappMsg = property
    ? encodeURIComponent(`Hola, me interesa la propiedad: ${property.nombre}`)
    : '';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen bg-transparent px-6 md:px-12 luxury-container animate-pulse">
          <div className="h-8 bg-white/10 rounded-full w-1/3 mb-8" />
          <div className="aspect-video bg-white/5 rounded-3xl mb-8" />
          <div className="h-10 bg-white/10 rounded-full w-1/2 mb-4" />
          <div className="h-4 bg-white/5 rounded-full w-1/3" />
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen bg-transparent flex items-center justify-center">
          <div className="text-center">
            <p className="font-sans font-bold text-2xl text-white mb-4">Propiedad no encontrada</p>
            <Link to="/mapa" className="text-sm text-[#C5A880] hover:text-white underline transition-colors">
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const mainImage = images[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(', ');

  return (
    <>
      <Helmet>
        <title>{property.nombre} | {user?.nombre_usuario ?? 'JG Real Estate'}</title>
        <meta name="description" content={property.descripcion ?? property.nombre} />
      </Helmet>

      <Navbar />

      <main className="pt-28 min-h-screen bg-transparent">
        {/* Back */}
        <div className="px-6 md:px-12 py-6 luxury-container">
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C5A880]" />
            Ver todas las propiedades
          </Link>
        </div>

        {/* Images */}
        <div className="px-6 md:px-12 luxury-container mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-3xl overflow-hidden border border-white/5">
            <div className="aspect-[4/3] md:aspect-auto md:row-span-2 overflow-hidden">
              <img src={mainImage} alt={property.nombre} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            {images.slice(1, 3).map((img, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden">
                <img src={img.image_url} alt={`${property.nombre} ${i + 2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 md:px-12 luxury-container pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Details */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-[#C5A880] text-black text-[10px] font-sans font-bold uppercase tracking-wider rounded-full">
                  {badge}
                </span>
                {property.tipo && (
                  <span className="px-3 py-1 bg-white/5 text-white/70 text-[10px] font-sans font-bold uppercase tracking-wider rounded-full">
                    {property.tipo}
                  </span>
                )}
              </div>

              <h1 className="font-sans font-black text-3xl md:text-4xl text-white uppercase mb-4 leading-tight">
                {property.nombre}
              </h1>

              {location && (
                <p className="flex items-center gap-1.5 text-white/40 font-sans text-xs tracking-wider uppercase mb-8">
                  <MapPin className="w-4 h-4 text-[#C5A880]" />
                  {location}
                </p>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {property.habitaciones != null && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-4 text-center hover:bg-white/[0.04] transition-all">
                    <Bed className="w-5 h-5 mx-auto mb-2 text-[#C5A880]" />
                    <p className="font-sans font-extrabold text-xl text-white">{property.habitaciones}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-sans">Recámaras</p>
                  </div>
                )}
                {property.banios != null && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-4 text-center hover:bg-white/[0.04] transition-all">
                    <Bath className="w-5 h-5 mx-auto mb-2 text-[#C5A880]" />
                    <p className="font-sans font-extrabold text-xl text-white">{property.banios}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-sans">Baños</p>
                  </div>
                )}
                {property.area != null && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-4 text-center hover:bg-white/[0.04] transition-all">
                    <Square className="w-5 h-5 mx-auto mb-2 text-[#C5A880]" />
                    <p className="font-sans font-extrabold text-xl text-white">{property.area}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-sans">m²</p>
                  </div>
                )}
                {property.estacionamientos != null && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-4 text-center hover:bg-white/[0.04] transition-all">
                    <Car className="w-5 h-5 mx-auto mb-2 text-[#C5A880]" />
                    <p className="font-sans font-extrabold text-xl text-white">{property.estacionamientos}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-sans">Garaje</p>
                  </div>
                )}
              </div>

              {property.descripcion && (
                <div className="border-t border-white/5 pt-8">
                  <h2 className="font-sans font-black text-lg text-white mb-4 uppercase tracking-wider">Descripción</h2>
                  <p className="font-sans text-sm text-white/60 leading-relaxed whitespace-pre-line font-light">
                    {property.descripcion}
                  </p>
                </div>
              )}
            </div>

            {/* Contact Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-[#121214]/60 backdrop-blur-xl border border-white/5 rounded-3xl p-6 shadow-2xl">
                <p className="font-sans font-black text-3xl text-white tracking-tight mb-1">{formatPrice(property.precio)}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest font-sans mb-6">
                  {badge === 'Renta' ? 'por mes' : 'precio total'}
                </p>

                {user && (
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
                    {user.imagen_perfil_usuario ? (
                      <img
                        src={user.imagen_perfil_usuario}
                        alt={user.nombre_usuario}
                        className="w-12 h-12 rounded-full object-cover border border-[#C5A880]/20"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-sans font-bold text-white text-lg">
                        {user.nombre_usuario[0]}
                      </div>
                    )}
                    <div>
                      <p className="font-sans font-bold text-sm text-white">{user.nombre_usuario}</p>
                      <p className="font-sans text-[10px] uppercase tracking-wider text-white/40">Asesor de Autor</p>
                    </div>
                  </div>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-green-950/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contactar por WhatsApp
                </a>

                <div className="my-5 border-t border-white/5" />

                <div className="space-y-4">
                  <h4 className="font-sans font-bold text-xs uppercase text-white tracking-wider">¿No es lo que buscas?</h4>
                  <p className="font-sans text-[11px] text-white/40 leading-relaxed font-light">
                    Si esta propiedad no cumple tus expectativas, completa nuestra solicitud inteligente de 6 pasos para perfilar tu residencia ideal según tu estilo de vida.
                  </p>
                  <Link
                    to="/solicita-inmueble"
                    className="flex items-center justify-center gap-2 w-full py-3.5 border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-black rounded-full font-sans font-bold text-[10px] uppercase tracking-wider transition-all duration-300"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Búsqueda Inteligente
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default PropertyDetail;
