import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Logo } from './Logo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { site } = useSiteUser();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/propiedades', label: 'Propiedades' },
    { href: '/mapa', label: 'Explorar Mapa' },
    { href: '/solicita-inmueble', label: 'Búsqueda Inteligente' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-40 px-6 py-5 md:px-12 flex justify-between items-center transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0B0C]/85 backdrop-blur-md border-b border-white/[0.04] shadow-lg py-4'
            : 'bg-transparent'
        }`}
      >
        <Link
          to="/"
          className="hover:opacity-90 transition-opacity"
        >
          <Logo variant="horizontal" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-sans font-medium text-white/80">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`hover:text-white transition-colors relative py-1 ${
                  isActive ? 'text-white font-semibold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-fade-in" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden text-white/90 hover:text-white transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Menu (Slide-out Glass Drawer) */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-45 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-[300px] bg-[#0F0F11]/95 backdrop-blur-2xl border-l border-white/5 z-50 p-8 flex flex-col gap-8 transition-transform duration-300 ease-out md:hidden transform ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <span className="font-sans font-bold tracking-widest text-white uppercase text-sm">Menú</span>
          <button 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="text-white/60 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-sans text-lg tracking-wide transition-colors ${
                  isActive ? 'text-primary font-medium' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navbar;
