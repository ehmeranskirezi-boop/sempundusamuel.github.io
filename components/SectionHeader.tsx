
import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<Props> = ({ title, subtitle }) => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 flex items-center gap-4">
        <span className="h-px w-8 bg-blue-500 hidden sm:block"></span>
        {title}
      </h2>
      {subtitle && <p className="text-slate-400 max-w-2xl leading-relaxed">{subtitle}</p>}
    </div>
  );
};
