
import React from 'react';
import { Section } from './Section';
import { benefits } from '../constants';
import { Icon } from './Icon';

export const Benefits: React.FC = () => {
  return (
    <Section id="beneficios" title="Benefícios das Nossas Soluções" className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <div key={index} className="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:border-accent hover:shadow-lg transition-all duration-300 flex items-start space-x-4">
            <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
              <Icon name={benefit.icon} className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-primary mb-1">{benefit.title}</h3>
              <p className="text-slate-600 text-sm">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
