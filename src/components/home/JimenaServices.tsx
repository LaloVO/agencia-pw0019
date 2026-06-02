import { useEffect, useRef, useState } from 'react';

const JimenaServices = () => {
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

  const servicios = [
    {
      num: '01',
      title: 'Consultoría Patrimonial',
      desc: 'Análisis de plusvalía y proyecciones de inversión en fraccionamientos residenciales exclusivos.'
    },
    {
      num: '02',
      title: 'Comercialización Premium',
      desc: 'Estrategias de staging digital premium y posicionamiento segmentado para captar compradores idóneos.'
    },
    {
      num: '03',
      title: 'Negociación Ejecutiva',
      desc: 'Gestión y cierre bajo estrictos protocolos de confidencialidad, seguridad legal y rapidez financiera.'
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-24 md:py-36 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Soft background light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] bg-[#C5A880]/[0.02] rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="luxury-container relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <h2
            className={`font-serif text-4xl md:text-5xl font-light text-white tracking-tight leading-[1.1] transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Servicios <span className="italic font-medium text-gradient-gold">exclusivos</span> a tu medida.
          </h2>
        </div>

        {/* 3-Column Services: No lines, no borders, no separated boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {servicios.map((s, idx) => (
            <div
              key={s.num}
              className={`group flex flex-col items-start transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + idx * 150}ms` }}
            >
              {/* Massive index number that glows on hover */}
              <span className="font-sans text-6xl md:text-7xl font-black text-white/5 group-hover:text-[#C5A880]/20 transition-all duration-500 leading-none mb-4 block select-none">
                {s.num}
              </span>
              
              <h3 className="font-serif text-xl font-medium text-white mb-3 group-hover:text-[#C5A880] transition-colors duration-300">
                {s.title}
              </h3>
              
              <p className="font-sans text-sm text-white/50 leading-relaxed font-light">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default JimenaServices;
