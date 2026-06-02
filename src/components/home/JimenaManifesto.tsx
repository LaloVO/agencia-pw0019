import { useEffect, useRef, useState } from 'react';

const JimenaManifesto = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '12+', label: 'Años en Lujo' },
    { value: '98%', label: 'Satisfacción' },
    { value: 'Hda. Valle Escondido · Sayavedra · Chiluca', label: 'Zonas Clave' }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-24 md:py-36 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Subtle background light blur */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      </div>

      <div className="luxury-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* Left Column: Bold short manifesto */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <h2 
            className={`font-serif text-5xl md:text-6xl font-light tracking-tight text-white leading-[1.1] transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Valor real.<br />
            <span className="italic font-medium text-gradient-gold">Sin ruido.</span><br />
            Sin excesos.
          </h2>
        </div>

        {/* Right Column: Clean copy and stats */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <p
            className={`font-sans text-lg md:text-xl leading-relaxed text-white/70 font-light transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            El mercado residencial de alta gama no tolera improvisaciones. Requiere visión ejecutiva, discreción absoluta y un conocimiento quirúrgico del territorio. Nos enfocamos exclusivamente en las zonas de mayor plusvalía de Atizapán para asegurar que cada transacción represente un crecimiento patrimonial sólido y seguro.
          </p>

          {/* Stats layout: No borders, no boxes, just floating text */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 mt-16">
            {stats.map((s, idx) => (
              <div 
                key={s.label}
                className={`transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${500 + idx * 100}ms` }}
              >
                <p className="text-3xl md:text-4xl font-extrabold text-[#C5A880] tracking-tight">{s.value}</p>
                <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest font-sans font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default JimenaManifesto;
