import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function SolicitaInmueble() {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>Búsqueda Inteligente | {user?.nombre_usuario ?? "JG Real Estate"}</title>
        <meta
          name="description"
          content="Completa nuestra solicitud inteligente de 6 pasos para encontrar tu propiedad de lujo ideal. Evaluamos tu estilo de vida para una recomendación perfecta."
        />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-transparent pt-32 pb-20 relative overflow-hidden">
        {/* Soft radial glow for form */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C5A880]/[0.03] rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          {/* Header de la Sección */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-serif text-3xl md:text-5xl text-white font-light tracking-tight leading-tight">
              Búsqueda <span className="italic font-medium text-gradient-gold">inteligente</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-white/50 max-w-xl mx-auto leading-relaxed mt-4 font-light">
              Define tu estilo de vida, presupuesto y expediente. Nuestro motor seleccionará las mejores residencias en Atizapán para ti.
            </p>
          </div>

          {/* Formulario MultiStep */}
          <FormularioMultiStep />
        </div>
      </main>

      <Footer />
    </>
  );
}
