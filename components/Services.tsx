
import React from 'react';
import { Section } from './Section';
import { services } from '../constants';
import { Icon } from './Icon';

export const Services: React.FC = () => {
  return (
    <div id="servicos" className="bg-primary py-24 relative overflow-hidden scroll-mt-20">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      
      {/* Glowing orbs for background ambiance */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">Soluções Tecnológicas</h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Ferramentas avançadas para colocar sua clínica no piloto automático.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="glass-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="flex justify-start items-center mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-lg shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={service.icon} className="h-6 w-6 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
