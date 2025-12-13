
import React from 'react';
import { Section } from './Section';
import { benefits } from '../constants';
import { Icon } from './Icon';

export const Benefits: React.FC = () => {
  return (
    <Section id="beneficios" title="Por que Automatizar?" subtitle="Resultados reais para empresas que buscam escalar vendas e atendimento." className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex flex-col items-start p-6 rounded-xl hover:bg-slate-50 transition-colors duration-300 border border-transparent hover:border-slate-100">
            <div className="flex-shrink-0 bg-blue-50 p-3 rounded-lg mb-4">
              <Icon name={benefit.icon} className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
