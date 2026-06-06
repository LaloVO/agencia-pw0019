import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AgentHero from '@/components/home/AgentHero';
import AgentManifesto from '@/components/home/AgentManifesto';
import PropertiesSection from '@/components/home/PropertiesSection';
import AgentServices from '@/components/home/AgentServices';
import SmartSearchCTA from '@/components/home/SmartSearchCTA';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Asesor Demo | Agencia - Residencias de Lujo en Atizapán</title>
        <meta
          name="description"
          content="Encuentra tu propiedad ideal en Club de Golf Chiluca, Sayavedra y Valle Escondido con la asesoría boutique de Asesor Demo."
        />
      </Helmet>

      <Navbar />

      <main className="relative">
        <AgentHero />
        <AgentManifesto />
        <PropertiesSection />
        <SmartSearchCTA />
        <AgentServices />
      </main>

      <Footer />
    </>
  );
};

export default Index;
