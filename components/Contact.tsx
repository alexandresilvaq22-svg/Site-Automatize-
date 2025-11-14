
import React from 'react';
import { Section } from './Section';
import { WHATSAPP_LINK } from '../constants';

export const Contact: React.FC = () => {
  return (
    <Section id="contato" title="Entre em Contato" className="bg-gradient-to-br from-blue-50 to-sky-100">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-lg text-slate-600 leading-relaxed mb-8">
          Estamos prontos para ajudar sua clínica odontológica a alcançar o próximo nível. Ligue para nós no <span className="font-semibold text-primary">84 97400-9520</span> ou envie uma mensagem para discutirmos como podemos personalizar soluções de IA para você.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-accent text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-primary transform hover:-translate-y-1 transition-all duration-300"
        >
          Ligar Agora
        </a>
      </div>
    </Section>
  );
};
