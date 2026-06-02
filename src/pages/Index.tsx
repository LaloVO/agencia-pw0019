import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JimenaHero from '@/components/home/JimenaHero';
import JimenaManifesto from '@/components/home/JimenaManifesto';
import PropertiesSection from '@/components/home/PropertiesSection';
import JimenaServices from '@/components/home/JimenaServices';
import SmartSearchCTA from '@/components/home/SmartSearchCTA';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Jimena Gil | JG Real Estate - Residencias de Lujo en Atizapán</title>
        <meta
          name="description"
          content="Encuentra tu propiedad ideal en Club de Golf Chiluca, Sayavedra y Valle Escondido con la asesoría boutique de Jimena Gil."
        />
      </Helmet>

      <Navbar />

      <main className="relative">
        <JimenaHero />
        <JimenaManifesto />
        <PropertiesSection />
        <SmartSearchCTA />
        <JimenaServices />
      </main>

      <Footer />
    </>
  );
};

export default Index;
