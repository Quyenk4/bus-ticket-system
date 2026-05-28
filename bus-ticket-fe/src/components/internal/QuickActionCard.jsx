import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const QuickActionCard = ({ title, description, icon: Icon, onClick, color = 'blue' }) => {
  const colorMap = {
    blue: {
      iconBg: 'bg-primary-light/10 text-primary',
      borderHover: 'hover:border-primary/20',
      arrowColor: 'text-primary/40 group-hover:text-primary',
    },
    gold: {
      iconBg: 'bg-secondary-light/20 text-secondary-dark',
      borderHover: 'hover:border-secondary/20',
      arrowColor: 'text-secondary/40 group-hover:text-secondary-dark',
    },
    emerald: {
      iconBg: 'bg-emerald-50 text-emerald-600',
      borderHover: 'hover:border-emerald-500/20',
      arrowColor: 'text-emerald-500/40 group-hover:text-emerald-600',
    },
    indigo: {
      iconBg: 'bg-indigo-50 text-indigo-600',
      borderHover: 'hover:border-indigo-500/20',
      arrowColor: 'text-indigo-500/40 group-hover:text-indigo-600',
    }
  };

  const style = colorMap[color] || colorMap.blue;

  return (
    <button
      onClick={onClick}
      className={`bg-white text-left p-5 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4 transition-all duration-300 ${style.borderHover} hover:shadow-md group`}
    >
      <div className={`w-11 h-11 rounded-xl ${style.iconBg} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
        <Icon className="w-5.5 h-5.5" />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-gray-800 text-sm tracking-tight">{title}</h4>
          <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${style.arrowColor}`} />
        </div>
        <p className="text-gray-400 text-xs mt-1 leading-normal line-clamp-2">
          {description}
        </p>
      </div>
    </button>
  );
};

export default QuickActionCard;
