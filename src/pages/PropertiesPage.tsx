import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { useSiteUser } from '@/hooks/useSiteUser';
import { LayoutGrid, Loader2 } from 'lucide-react';

export default function PropertiesPage() {
  const { properties, isLoading } = useProperties({ limit: 100 });
  const { site } = useSiteUser();

  const brandName = site?.site_name || 'JG Real Estate';

  return (
    <>
      <Helmet>
        <title>Inventario de Residencias | {brandName}</title>
        <meta
          name="description"
          content={`Explora nuestra cuidada colección de residencias exclusivas y de lujo en Club de Golf Chiluca, Sayavedra y Valle Escondido con ${brandName}.`}
        />
      </Helmet>

      <Navbar />

      <div className="bg-transparent text-white min-h-screen relative overflow-hidden font-sans selection:bg-[#C5A880]/35 selection:text-white">
        {/* Soft radial glow in the background */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C5A880]/[0.03] rounded-full blur-[120px] pointer-events-none" />

        <main className="min-h-screen relative z-10 pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            
            <div className="mb-16 border-b border-white/5 pb-10 flex flex-col items-start gap-2">
              <h1 className="font-serif text-3xl md:text-5xl font-light text-white tracking-tight leading-tight">
                Propiedades <span className="italic font-medium text-gradient-gold">selectas</span>
              </h1>
              <p className="font-sans text-sm text-white/50 max-w-xl leading-relaxed mt-2 font-light">
                Una selección exclusiva de residencias y proyectos boutique con la más alta plusvalía y diseño de autor en Atizapán de Zaragoza.
              </p>
            </div>

            {/* Catalog Content */}
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-3 text-white/40">
                <Loader2 className="w-8 h-8 text-[#C5A880] animate-spin" />
                <span className="text-[10px] uppercase tracking-widest font-bold font-sans">Cargando portafolio...</span>
              </div>
            ) : properties.length === 0 ? (
              <div className="bg-[#121214]/60 backdrop-blur-xl border border-white/5 p-12 rounded-[2rem] text-center flex flex-col items-center justify-center gap-4 max-w-xl mx-auto min-h-[300px] shadow-2xl">
                <LayoutGrid className="w-10 h-10 text-[#C5A880]/40" />
                <h3 className="font-sans font-bold text-lg text-white uppercase tracking-wider">Catálogo en actualización</h3>
                <p className="font-sans text-xs md:text-sm text-white/40 leading-relaxed font-light">
                  Estamos integrando nuevas oportunidades residenciales en Atizapán. Por favor contacta a nuestro asesor para detalles directos o completa la búsqueda inteligente.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map((property) => (
                  <div key={property.id} className="w-full">
                    <PropertyCard property={property} variant="compact" />
                  </div>
                ))}
              </div>
            )}

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
