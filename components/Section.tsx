
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = 'bg-slate-50' }) => {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className} scroll-mt-20`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <div className="h-1 w-20 bg-accent mx-auto mt-6 rounded-full"></div>
          {subtitle && <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
};
