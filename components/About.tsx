
import React from 'react';
import { Section } from './Section';

export const About: React.FC = () => {
  return (
    <Section id="sobre" title="Nossa Missão">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-left">
           <h3 className="text-2xl font-bold text-slate-900 mb-6">
             Tecnologia que impulsiona resultados reais.
           </h3>
           <div className="w-16 h-1 bg-accent mb-6"></div>
           <p className="text-lg text-slate-600 leading-relaxed mb-6">
            A Automatize+ nasceu com o propósito de libertar empresas das tarefas repetitivas. Somos especialistas em transformar o WhatsApp, o aplicativo mais usado do Brasil, em uma poderosa ferramenta de negócios.
           </p>
           <p className="text-lg text-slate-600 leading-relaxed">
             Nossos agentes de Inteligência Artificial não apenas respondem mensagens; eles entendem o contexto, qualificam leads e garantem que nenhuma oportunidade de venda seja perdida, permitindo que você foque na estratégia enquanto nós cuidamos da operação.
           </p>
        </div>
        <div className="flex-1 relative">
            <div className="absolute inset-0 bg-accent rounded-2xl transform rotate-3 opacity-10"></div>
            <img 
                src="https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=2670&auto=format&fit=crop" 
                alt="Equipe analisando dados em tablet" 
                className="relative rounded-2xl shadow-xl border border-slate-100"
            />
        </div>
      </div>
    </Section>
  );
};
