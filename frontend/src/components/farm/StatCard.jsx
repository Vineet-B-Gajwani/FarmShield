import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'green', subtitle, trend }) => {
  const colors = {
    green: {
      bg: 'from-green-500 to-emerald-600',
      light: 'bg-green-50 dark:bg-green-900/20',
      text: 'text-green-600 dark:text-green-400',
      badge: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
    },
    blue: {
      bg: 'from-blue-500 to-cyan-600',
      light: 'bg-blue-50 dark:bg-blue-900/20',
      text: 'text-blue-600 dark:text-blue-400',
      badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
    },
    yellow: {
      bg: 'from-yellow-500 to-orange-500',
      light: 'bg-yellow-50 dark:bg-yellow-900/20',
      text: 'text-yellow-600 dark:text-yellow-400',
      badge: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400',
    },
    red: {
      bg: 'from-red-500 to-rose-600',
      light: 'bg-red-50 dark:bg-red-900/20',
      text: 'text-red-600 dark:text-red-400',
      badge: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
    },
    purple: {
      bg: 'from-purple-500 to-violet-600',
      light: 'bg-purple-50 dark:bg-purple-900/20',
      text: 'text-purple-600 dark:text-purple-400',
      badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
    },
  };

  const c = colors[color] || colors.green;

  return (
    <div className="card card-hover group cursor-default">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            {title}
          </p>
          <p className="text-3xl font-black text-gray-800 dark:text-gray-100 leading-none">
            {value?.toLocaleString() ?? '—'}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{subtitle}</p>
          )}
          {trend && (
            <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full font-semibold ${c.badge}`}>
              {trend}
            </span>
          )}
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.bg} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="text-white text-2xl" />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
