import { useState } from 'react';
import { TrendingUp, TrendingDown, ArrowLeft, Lightbulb, ArrowRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import AssistantSidebar from '../components/AssistantSidebar';

interface PracticePerformanceProps {
  onNavigate?: (page: string) => void;
}

interface KPIData {
  label: string;
  value: string;
  delta: string;
  direction: 'up' | 'down';
  sparkline: number[];
}

const kpiData: KPIData[] = [
  {
    label: 'New Patients',
    value: '247',
    delta: '+12%',
    direction: 'up',
    sparkline: [65, 68, 67, 70, 72, 71, 75, 78]
  },
  {
    label: 'Exams',
    value: '312',
    delta: '+8%',
    direction: 'up',
    sparkline: [70, 72, 71, 73, 75, 76, 78, 80]
  },
  {
    label: 'Starts',
    value: '189',
    delta: '-3%',
    direction: 'down',
    sparkline: [75, 74, 76, 73, 72, 71, 70, 69]
  },
  {
    label: 'Production',
    value: '$287K',
    delta: '+15%',
    direction: 'up',
    sparkline: [60, 65, 68, 72, 75, 78, 82, 85]
  },
  {
    label: 'Collections',
    value: '$251K',
    delta: '+11%',
    direction: 'up',
    sparkline: [62, 64, 67, 70, 73, 76, 79, 82]
  }
];

export default function PracticePerformance({ onNavigate }: PracticePerformanceProps) {
  const [period, setPeriod] = useState<'MTD' | 'Last Month' | 'YTD' | 'SMLY'>('MTD');
  const [scope, setScope] = useState<'Practice' | 'Location'>('Practice');

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'dashboard-multiple') {
      onNavigate?.('multiple-insights');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    } else if (view === 'explore') {
      onNavigate?.('explore');
    } else if (view === 'goals') {
      onNavigate?.('goals');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Explore" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="explore" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-8 py-8">
            <button
              onClick={() => onNavigate?.('explore')}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Explore
            </button>

            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-semibold text-gray-900">
                Practice Performance
              </h1>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1">
                  {(['MTD', 'Last Month', 'YTD', 'SMLY'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                        period === p
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1">
                  {(['Practice', 'Location'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setScope(s)}
                      className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                        scope === s
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-4 mb-8">
              {kpiData.map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-white border border-gray-200 rounded-lg p-5"
                >
                  <div className="text-sm text-gray-600 mb-2">{kpi.label}</div>
                  <div className="text-2xl font-semibold text-gray-900 mb-1">
                    {kpi.value}
                  </div>
                  <div className="flex items-center gap-1 mb-4">
                    {kpi.direction === 'up' ? (
                      <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5 text-orange-500" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        kpi.direction === 'up' ? 'text-green-600' : 'text-orange-500'
                      }`}
                    >
                      {kpi.delta}
                    </span>
                    <span className="text-xs text-gray-500">vs prior</span>
                  </div>

                  <div className="relative" style={{ height: '40px' }}>
                    <svg
                      width="100%"
                      height="100%"
                      className="overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <polyline
                        fill="none"
                        stroke={kpi.direction === 'up' ? '#10b981' : '#fb923c'}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={kpi.sparkline
                          .map((value, index) => {
                            const x = (index / (kpi.sparkline.length - 1)) * 100;
                            const y = 100 - value;
                            return `${x}%,${y}%`;
                          })
                          .join(' ')}
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    Top Insight
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    Your practice is performing well overall, with production and collections both
                    trending up significantly compared to the prior period. However, starts have
                    declined by 3%, suggesting potential conversion challenges from exams to
                    treatment acceptance that may require attention.
                  </p>
                  <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Explore Conversion Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate?.('benchmarks')}
                className="flex-1 bg-white border border-gray-200 rounded-lg px-5 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                Benchmarks
              </button>
              <button
                onClick={() => onNavigate?.('growth-mechanics')}
                className="flex-1 bg-white border border-gray-200 rounded-lg px-5 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                Growth Mechanics
              </button>
              <button
                onClick={() => onNavigate?.('goals-pacing')}
                className="flex-1 bg-white border border-gray-200 rounded-lg px-5 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                Goals / Pacing
              </button>
            </div>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="explore" />
    </div>
  );
}
