
import React from 'react';
import { Skill } from '../types';

export const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl hover:border-blue-500/50 transition-all group">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">
          {skill.name}
        </h3>
        <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{skill.category}</span>
      </div>
      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full rounded-full transition-all duration-1000 group-hover:bg-blue-400" 
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );
};
