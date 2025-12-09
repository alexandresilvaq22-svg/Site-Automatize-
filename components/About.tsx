
import React from 'react';
import { Section } from './Section';

export const About: React.FC = () => {
  return (
    <Section id="sobre" title="Nossa Missão">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-left">
           <h3 className="text-2xl font-bold text-slate-900 mb-6">
             Tecnologia de ponta para quem cuida de sorrisos.
           </h3>
           <div className="w-16 h-1 bg-accent mb-6"></div>
           <p className="text-lg text-slate-600 leading-relaxed mb-6">
            A Automatize+ nasceu da necessidade de conectar a odontologia ao futuro digital. Somos especialistas em transformar rotinas administrativas complexas em processos simples e automáticos.
           </p>
           <p className="text-lg text-slate-600 leading-relaxed">
             Nossos agentes de Inteligência Artificial não apenas respondem mensagens; eles entendem o contexto, qualificam pacientes e garantem que sua agenda esteja sempre cheia, enquanto você foca no tratamento clínico.
           </p>
        </div>
        <div className="flex-1 relative">
            <div className="absolute inset-0 bg-accent rounded-2xl transform rotate-3 opacity-10"></div>
            <img 
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2670&auto=format&fit=crop" 
                alt="Tecnologia em clínica" 
                className="relative rounded-2xl shadow-xl border border-slate-100"
            />
        </div>
      </div>
    </Section>
  );
};
