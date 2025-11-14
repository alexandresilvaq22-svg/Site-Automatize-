
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative bg-gradient-to-br from-blue-50 to-sky-100 pt-32 pb-20 sm:pt-40 sm:pb-28 text-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tighter">
          Transforme Sua Clínica Odontológica com Automatizações Inteligentes
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-secondary">
          Na Automatize+, criamos soluções de IA personalizadas para otimizar processos e elevar a eficiência no setor odontológico.
        </p>
        <div className="mt-10">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-primary transform hover:-translate-y-1 transition-all duration-300"
          >
            Entre em Contato Agora
          </a>
        </div>
      </div>
    </section>
  );
};
