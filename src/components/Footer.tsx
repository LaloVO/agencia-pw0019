import { Link } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Logo } from './Logo';

const Footer = () => {
  const { site } = useSiteUser();
  
  return (
    <footer className="bg-transparent pt-24 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="luxury-container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <Link to="/" className="mb-4 block hover:opacity-90 transition-opacity">
              <Logo variant="horizontal" />
            </Link>
            <p className="font-sans text-xs text-white/40 max-w-xs font-light leading-relaxed">
              Asesoría patrimonial boutique y residencias de lujo en Club de Golf Chiluca, Condado de Sayavedra y Valle Escondido.
            </p>
          </div>

          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-sans font-bold">
            <a 
              href="https://www.instagram.com/jimenagil_realestate/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#C5A880] hover:text-white transition-colors"
            >
              Instagram
            </a>
            <Link to="/solicita-inmueble" className="text-[#C5A880] hover:text-white transition-colors">
              Contacto
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-[9px] text-white/30 uppercase tracking-widest flex flex-col sm:flex-row justify-between gap-4 font-sans">
          <span>© {new Date().getFullYear()} {site?.site_name || 'JG Real Estate'}</span>
          <span>Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
