
import React from 'react';
import { Section } from './Section';
import { services } from '../constants';
import { Icon } from './Icon';

export const Services: React.FC = () => {
  return (
    <Section id="servicos" title="Nossos Serviços" className="bg-slate-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <div className="flex justify-center items-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Icon name={service.icon} className="h-8 w-8 text-accent" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
            <p className="text-slate-600">{service.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
