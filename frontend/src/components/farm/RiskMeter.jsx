import React from 'react';

const RiskMeter = ({ score, level }) => {
  const maxScore = 100;
  const pct = Math.min((score / maxScore) * 100, 100);

  const getColor = () => {
    if (score <= 20) return { bar: 'from-green-400 to-green-600', text: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800' };
    if (score <= 50) return { bar: 'from-yellow-400 to-orange-500', text: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-200 dark:border-yellow-800' };
    return { bar: 'from-red-400 to-red-600', text: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800' };
  };

  const c = getColor();

  return (
    <div className={`rounded-2xl border p-5 ${c.bg} ${c.border}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Risk Score</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className={`text-4xl font-black ${c.text}`}>{score}</span>
            <span className="text-gray-400 text-sm">/ 100</span>
          </div>
        </div>
        <div className={`px-4 py-2 rounded-xl font-bold text-sm ${c.text} bg-white dark:bg-gray-900 shadow-sm`}>
          {level}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${c.bar} rounded-full risk-bar shadow-sm`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Scale labels */}
      <div className="flex justify-between text-xs text-gray-400 mt-2">
        <span>0 — Low</span>
        <span>21 — Medium</span>
        <span>51+ — High</span>
      </div>
    </div>
  );
};

export default RiskMeter;
