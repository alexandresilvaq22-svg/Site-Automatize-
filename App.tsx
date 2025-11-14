
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Benefits } from './components/Benefits';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 text-slate-700 font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
