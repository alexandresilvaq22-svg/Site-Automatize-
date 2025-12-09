
import React from 'react';
import { WHATSAPP_LINK } from '../constants';
import { NeuralNetworkBackground } from './NeuralNetworkBackground';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative bg-primary overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Tech Animation */}
      <NeuralNetworkBackground />
      
      {/* Overlay Gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-primary pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase">Inovação em Odontologia</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Otimize sua Clínica com <br />
            <span className="text-gradient">Inteligência Artificial</span>
          </h1>
          
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-slate-300 leading-relaxed">
            Automatize agendamentos, reduza custos e ofereça um atendimento 24/7. A tecnologia do futuro, aplicada hoje no seu negócio.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg shadow-lg shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1"
            >
              Começar Transformação
            </a>
            <a
              href="#servicos"
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg border border-slate-700 hover:border-slate-500 transition-all duration-300"
            >
              Conhecer Soluções
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
