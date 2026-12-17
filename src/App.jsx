import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { MarketsProvider } from './contexts/MarketsContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Benefits from './components/Benefits';
import ChineseCompanies from './components/ChineseCompanies';
import EurasianCooperation from './components/EurasianCooperation';
import Pricing from './components/Pricing';
import Application from './components/Application';
import Footer from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <MarketsProvider>
        <Navbar />
        <main>
          <Hero />
          <Philosophy />
          <ChineseCompanies />
          <EurasianCooperation />
          <Benefits />
          <Pricing />
          <Application />
        </main>
        <Footer />
      </MarketsProvider>
    </LanguageProvider>
  );
}

export default App;
