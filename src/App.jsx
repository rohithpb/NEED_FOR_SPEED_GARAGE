import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CarShowcase } from './components/CarShowcase';
import { AboutCollection } from './components/AboutCollection';
import { Footer } from './components/Footer';
import { GarageView } from './components/GarageView';
import { defenderCar, urusCar, mclarenCar, laFerrariCar } from './data/cars';

export default function App() {
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash.startsWith('#garage') ? 'garage' : 'home';
    }
    return 'home';
  });

  const [activeCategory, setActiveCategory] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash.startsWith('#supercar')) return 'supercar';
      if (hash.startsWith('#hypercar')) return 'hypercar';
      if (hash.startsWith('#suv')) return 'suv';
    }
    return 'all';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#garage')) {
        setCurrentView('garage');
      } else {
        setCurrentView('home');
        if (hash.startsWith('#supercar')) {
          setActiveCategory('supercar');
        } else if (hash.startsWith('#hypercar')) {
          setActiveCategory('hypercar');
        } else if (hash.startsWith('#suv')) {
          setActiveCategory('suv');
        } else if (hash === '' || hash.startsWith('#home')) {
          setActiveCategory('all');
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'garage') {
      window.location.hash = '#garage';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveCategory('all');
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCategorySelect = (category) => {
    if (currentView === 'garage') {
      setCurrentView('home');
    }
    setActiveCategory(category);
    if (category === 'all') {
      window.location.hash = '#home';
      setTimeout(() => {
        const target = document.getElementById('showcase') || document.getElementById('all-cars');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.location.hash = `#${category}`;
      setTimeout(() => {
        const target = document.getElementById(category) || document.getElementById('showcase');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050608] text-white selection:bg-[#ff1379] selection:text-white">
      {/* Navigation (HOME, SUV, SUPERCAR, HYPERCAR, GARAGE) */}
      <Navbar
        currentView={currentView}
        activeCategory={activeCategory}
        onNavigate={handleNavigate}
        onSelectCategory={handleCategorySelect}
      />

      {/* View Architecture: Isolated GARAGE route OR Home Showcase with Category views */}
      {currentView === 'garage' ? (
        <GarageView onBackToHome={() => handleNavigate('home')} />
      ) : (
        <>
          <main>
            {/* Section 1: Opening Hero */}
            <Hero />

            {/* Target anchor for hero scrolling */}
            <div id="showcase" className="scroll-mt-20" />

            {/* When activeCategory === 'all' (HOME clicked): SHOW ALL CARS */}
            {activeCategory === 'all' && (
              <div id="all-cars" className="relative scroll-mt-20">
                {/* 1. Defender OCTA 360 Showcase */}
                <CarShowcase car={defenderCar} sectionId="defender" />

                {/* 2. Lamborghini Urus Performante 360 Showcase */}
                <CarShowcase car={urusCar} sectionId="urus" />

                {/* 3. McLaren 720S 360 Showcase */}
                <CarShowcase car={mclarenCar} sectionId="mclaren" />

                {/* 4. Ferrari LaFerrari 360 Showcase */}
                <CarShowcase car={laFerrariCar} sectionId="laferrari" />
              </div>
            )}

            {/* When activeCategory === 'suv' (SUV clicked): SHOW ONLY DEFENDER & URUS */}
            {activeCategory === 'suv' && (
              <div id="suv" className="relative scroll-mt-20">
                {/* Defender OCTA 360 Showcase */}
                <CarShowcase car={defenderCar} sectionId="defender" />

                {/* Lamborghini Urus Performante 360 Showcase */}
                <CarShowcase car={urusCar} sectionId="urus" />
              </div>
            )}

            {/* When activeCategory === 'supercar' (SUPERCAR clicked): SHOW ONLY MCLAREN 720S */}
            {activeCategory === 'supercar' && (
              <div id="supercar" className="relative scroll-mt-20">
                {/* McLaren 720S 360 Showcase */}
                <CarShowcase car={mclarenCar} sectionId="mclaren" />
              </div>
            )}

            {/* When activeCategory === 'hypercar' (HYPERCAR clicked): SHOW FERRARI LAFERRARI */}
            {activeCategory === 'hypercar' && (
              <div id="hypercar" className="relative scroll-mt-20">
                {/* Ferrari LaFerrari 360 Showcase */}
                <CarShowcase car={laFerrariCar} sectionId="laferrari" />
              </div>
            )}

            {/* Section 4: About The Collection */}
            <AboutCollection />
          </main>

          {/* Section 6: Minimal Footer (Home View Only) */}
          <Footer />
        </>
      )}
    </div>
  );
}
