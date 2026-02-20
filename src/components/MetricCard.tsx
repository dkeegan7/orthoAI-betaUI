import { TrendingUp, TrendingDown, Target } from 'lucide-react';

interface MetricCardProps {
  title: string;
  status: 'excellent' | 'on-track' | 'off-track' | 'near' | 'ahead' | 'behind';
  goalLabel?: string;
  goalValue?: string | number;
  currentLabel?: string;
  currentValue?: string | number;
  benchmarkLabel?: string;
  benchmarkValue?: string | number;
  chartData?: number[];
  comparison?: {
    value: string;
    type: 'vs goal' | 'vs benchmark';
    direction?: 'up' | 'down';
  };
  showChart?: boolean;
}

export default function MetricCard({
  title,
  status,
  goalLabel = 'Goal',
  goalValue,
  currentLabel = 'Current',
  currentValue,
  benchmarkLabel = 'Benchmark',
  benchmarkValue,
  chartData = [65, 68, 67, 70, 72, 71, 75, 78],
  comparison,
  showChart = true
}: MetricCardProps) {
  const statusConfig = {
    excellent: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-gradient-to-r from-green-100 to-emerald-100' },
    'on-track': { bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-gradient-to-r from-yellow-100 to-amber-100' },
    'off-track': { bg: 'bg-orange-50', text: 'text-orange-700', badge: 'bg-gradient-to-r from-orange-100 to-red-100' },
    near: { bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-gradient-to-r from-yellow-100 to-amber-100' },
    ahead: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-gradient-to-r from-green-100 to-emerald-100' },
    behind: { bg: 'bg-red-50', text: 'text-red-700', badge: 'bg-gradient-to-r from-red-100 to-rose-100' }
  };

  const style = statusConfig[status];
  const chartColor = {
    excellent: '#10b981',
    'on-track': '#f59e0b',
    'off-track': '#fb923c',
    near: '#f59e0b',
    ahead: '#10b981',
    behind: '#ef4444'
  }[status];

  const minValue = Math.min(...chartData);
  const maxValue = Math.max(...chartData);
  const range = maxValue - minValue;

  const normalizeValue = (value: number) => {
    if (range === 0) return 50;
    return ((value - minValue) / range) * 60 + 20;
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50/50 border-2 border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-purple-300 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg">
            <Target className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
        </div>
        <span className={`${style.badge} ${style.text} px-2.5 py-1 rounded-md text-xs font-medium capitalize shadow-sm`}>
          {status.replace('-', ' ')}
        </span>
      </div>

      <div className="flex items-baseline justify-between mb-4">
        <div>
          <div className="text-xs text-gray-500 mb-0.5">{goalLabel || benchmarkLabel}</div>
          <div className="text-2xl font-bold text-gray-900">{goalValue || benchmarkValue}</div>
        </div>
        {currentValue && (
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-0.5">{currentLabel}</div>
            <div className="text-2xl font-bold text-gray-900">{currentValue}</div>
          </div>
        )}
      </div>

      {showChart && (
        <div className="mb-3 relative pb-5 overflow-hidden" style={{ height: '100px' }}>
          <svg width="100%" height="100%" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`gradient-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={chartColor} stopOpacity="0.1" />
                <stop offset="100%" stopColor={chartColor} stopOpacity="0" />
              </linearGradient>
            </defs>
            {goalValue && (
              <line
                x1="0"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="#d1d5db"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}
            <polyline
              fill="none"
              stroke={chartColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 4"
              points={chartData.map((value, index) => {
                const x = (index / (chartData.length - 1)) * 100;
                const y = 100 - normalizeValue(value);
                return `${x}%,${y}%`;
              }).join(' ')}
              style={{
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            {chartData.map((value, index) => {
              const x = (index / (chartData.length - 1)) * 100;
              const y = 100 - normalizeValue(value);
              return (
                <circle
                  key={index}
                  cx={`${x}%`}
                  cy={`${y}%`}
                  r="2.5"
                  fill="white"
                  stroke={chartColor}
                  strokeWidth="2"
                  style={{
                    transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                    transitionDelay: `${index * 0.05}s`
                  }}
                />
              );
            })}
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400">
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
            <span>Jan</span>
          </div>
        </div>
      )}

      {comparison && (
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            {comparison.direction === 'up' ? (
              <TrendingUp className="w-3.5 h-3.5 text-green-600" />
            ) : comparison.direction === 'down' ? (
              <TrendingDown className="w-3.5 h-3.5 text-orange-500" />
            ) : (
              <Target className="w-3.5 h-3.5 text-gray-400" />
            )}
            <span className={`text-sm font-medium ${
              comparison.direction === 'up' ? 'text-green-600' :
              comparison.direction === 'down' ? 'text-orange-500' :
              'text-gray-600'
            }`}>
              {comparison.value}
            </span>
            <span className="text-xs text-gray-500">{comparison.type}</span>
          </div>
          <button className="text-gray-300 hover:text-gray-500 transition-colors">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="1.5" />
              <circle cx="19" cy="12" r="1.5" />
              <circle cx="5" cy="12" r="1.5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
