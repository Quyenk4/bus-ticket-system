import React from 'react';

const DashboardStatCard = ({ title, value, icon: Icon, color = 'blue', trend }) => {
  const colorMap = {
    blue: {
      border: 'border-t-4 border-t-primary',
      bg: 'bg-primary-light/10 text-primary',
    },
    gold: {
      border: 'border-t-4 border-t-secondary',
      bg: 'bg-secondary-light/20 text-secondary-dark',
    },
    emerald: {
      border: 'border-t-4 border-t-emerald-500',
      bg: 'bg-emerald-50 text-emerald-600',
    },
    violet: {
      border: 'border-t-4 border-t-violet-500',
      bg: 'bg-violet-50 text-violet-600',
    },
    indigo: {
      border: 'border-t-4 border-t-indigo-500',
      bg: 'bg-indigo-50 text-indigo-600',
    },
    rose: {
      border: 'border-t-4 border-t-rose-500',
      bg: 'bg-rose-50 text-rose-600',
    }
  };

  const style = colorMap[color] || colorMap.blue;

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-200/80 ${style.border} hover:shadow-md hover:-translate-y-1 transition-all duration-300 group`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</span>
        <div className={`w-10 h-10 rounded-xl ${style.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div className="mt-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">{value}</h3>
        {trend && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${
              trend.isPositive 
                ? 'bg-emerald-50 text-emerald-600' 
                : 'bg-rose-50 text-rose-600'
            }`}>
              {trend.isPositive ? '+' : ''}{trend.value}
            </span>
            <span className="text-[11px] font-medium text-gray-400">{trend.label}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardStatCard;
