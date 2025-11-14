
import React from 'react';
import { Section } from './Section';
import { teamMembers } from '../constants';

export const Team: React.FC = () => {
  return (
    <Section id="equipe" title="Nossa Equipe" className="bg-slate-50">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 justify-center">
        {teamMembers.map((member, index) => (
          <div key={index} className="text-center group">
            <div className="relative inline-block">
              <img
                className="h-48 w-48 rounded-full object-cover mx-auto shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                src={member.image}
                alt={`Foto de ${member.name}`}
              />
            </div>
            <h3 className="mt-6 text-xl font-bold text-primary">{member.name}</h3>
            <p className="text-secondary font-medium">{member.role}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
