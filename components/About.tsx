
import React from 'react';
import { Section } from './Section';

export const About: React.FC = () => {
  return (
    <Section id="sobre" title="Sobre a Automatize+">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-lg text-slate-600 leading-relaxed">
          A Automatize+ é uma empresa inovadora especializada em automações e agentes de IA projetados exclusivamente para o setor odontológico. Fundada por profissionais experientes, nossa missão é ajudar clínicas e consultórios a economizarem tempo, reduzirem custos e melhorarem o atendimento ao paciente através de tecnologias avançadas. Com foco em soluções personalizadas, integramos IA para automatizar tarefas rotineiras, permitindo que você se concentre no que realmente importa: o cuidado com seus pacientes.
        </p>
      </div>
    </Section>
  );
};
