import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Heart, Shield } from "lucide-react";

export default function SmartSearchCTA() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-[#C5A880]/3 blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-white/3 blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Columna Texto: Editorial Revista Lujo */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-tight leading-tight">
              Búsqueda <span className="italic font-medium text-gradient-gold">inteligente</span> a tu medida
            </h2>
            
            <p className="font-sans text-sm md:text-base text-white/60 leading-relaxed font-light">
              Deja de buscar propiedades en listas rígidas. A través de nuestro embudo calificado de 6 pasos, define tus necesidades reales, tu presupuesto viable, tus métodos de financiamiento y documentación de forma segura.
            </p>
            
            <p className="font-sans text-xs md:text-sm text-white/40 leading-relaxed font-light">
              Nuestro motor avanzado analiza tu estilo de vida para conectar tu perfil con residencias que realmente potencien tu bienestar.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
              <div className="flex gap-2">
                <Heart className="w-5 h-5 text-[#C5A880] shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-xs text-white">Búsqueda por Rutina</h4>
                  <p className="text-[10px] text-white/40 mt-0.5 font-light">Analizamos tus necesidades familiares e internet.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Shield className="w-5 h-5 text-[#C5A880] shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-xs text-white">Expediente Seguro</h4>
                  <p className="text-[10px] text-white/40 mt-0.5 font-light">Tus documentos protegidos por cifrado central.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/solicita-inmueble"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C5A880] hover:bg-[#b59871] text-black rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl hover:scale-105"
              >
                Comenzar Búsqueda
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Columna Imagen: Luxury Floating Card Mockup */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Imagen Principal */}
            <div className="aspect-[4/3] w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
                alt="Luxury Estate Lifestyle"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Tarjeta Glassmorphic Flotante (Mockup del Funnel) */}
            <div className="absolute -bottom-6 left-6 md:-left-6 max-w-xs bg-[#121214]/85 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl animate-float">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#C5A880] flex items-center justify-center font-sans text-xs text-black font-extrabold">
                  IA
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs text-white">Perfil de Estilo de Vida</h5>
                  <span className="text-[9px] text-white/40 block">Evaluando requerimientos...</span>
                </div>
              </div>

              <p className="font-sans text-[10px] text-white/70 italic leading-relaxed bg-white/[0.03] p-3 rounded-xl border border-white/5">
                &ldquo;Familia con 2 hijos pequeños y mascota. Requiere oficina para home office con internet de alta velocidad, jardín privado amplio y seguridad integral en Sayavedra.&rdquo;
              </p>

              <div className="flex items-center justify-between mt-3 text-[9px] font-sans font-semibold text-[#C5A880]">
                <span>✓ Presupuesto: Apto</span>
                <span>Match: 96%</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
