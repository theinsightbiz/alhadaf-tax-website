import React, { useCallback, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import CustomCursor from './components/CustomCursor.jsx';
import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MarqueeStrip from './components/MarqueeStrip.jsx';
import Services from './components/Services.jsx';
import ServiceDrawer from './components/ServiceDrawer.jsx';
import TaxCalculator from './components/TaxCalculator.jsx';
import ProcessRoadmap from './components/ProcessRoadmap.jsx';
import AboutSection from './components/AboutSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import BookingModal from './components/BookingModal.jsx';
import { COMPANY, SERVICES } from './data/siteData.js';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [modalState, setModalState] = useState({
    open: false,
    topic: 'General UAE Tax Consultation',
  });

  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
  }, []);

  const openModal = useCallback((topic = 'General UAE Tax Consultation') => {
    setModalState({ open: true, topic });
  }, []);

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleSelectServiceById = useCallback((id) => {
    const found = SERVICES.find((s) => s.id === id);
    if (found) setSelectedService(found);
  }, []);

  const waHref = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${COMPANY.legalName}, I would like to discuss UAE tax & advisory services.`
  )}`;

  return (
    <>
      <CustomCursor />
      <Preloader onComplete={handlePreloaderDone} />
      <Navbar onOpenModal={openModal} />

      <main>
        <Hero
          ready={heroReady}
          onOpenModal={openModal}
          onSelectServiceById={handleSelectServiceById}
        />
        <MarqueeStrip />
        <Services onSelectService={setSelectedService} />
        <TaxCalculator onOpenModal={openModal} />
        <ProcessRoadmap onOpenModal={openModal} />
        <AboutSection onOpenModal={openModal} />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer onSelectService={setSelectedService} />

      <ServiceDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestProposal={openModal}
      />

      <BookingModal
        isOpen={modalState.open}
        initialTopic={modalState.topic}
        onClose={closeModal}
      />

      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        data-cursor="CHAT"
      >
        <MessageCircle size={18} />
        <span>WhatsApp Tax Desk</span>
      </a>
    </>
  );
}
