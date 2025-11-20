
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = 'bg-white' }) => {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className} scroll-mt-32`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">{title}</h2>
          {subtitle && <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
};
