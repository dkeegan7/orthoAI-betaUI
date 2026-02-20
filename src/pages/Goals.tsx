import { Target, TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import AssistantSidebar from '../components/AssistantSidebar';

interface GoalsProps {
  onNavigate?: (page: string) => void;
}

interface Metric {
  name: string;
  current: string;
  target: string;
  progress: number;
  trend: 'up' | 'down' | 'stable';
  explorePath: string;
}

interface Goal {
  id: string;
  title: string;
  timeHorizon: string;
  status: 'on-track' | 'at-risk' | 'off-track';
  trajectoryText: string;
  metrics: Metric[];
}

const goals: Goal[] = [
  {
    id: 'profitability',
    title: 'Improve profitability without expanding capacity',
    timeHorizon: '3–5 years',
    status: 'on-track',
    trajectoryText: 'At the current pace, this goal is expected to be achieved within the intended timeframe.',
    metrics: [
      {
        name: 'Net Income',
        current: '$487K',
        target: '$550K',
        progress: 89,
        trend: 'up',
        explorePath: 'financial'
      },
      {
        name: 'Revenue per FTE',
        current: '$142K',
        target: '$160K',
        progress: 89,
        trend: 'up',
        explorePath: 'financial'
      },
      {
        name: 'Total Overhead %',
        current: '58%',
        target: '55%',
        progress: 60,
        trend: 'down',
        explorePath: 'financial'
      }
    ]
  },
  {
    id: 'flexibility',
    title: 'Increase flexibility and reduce intensity',
    timeHorizon: '12–24 months',
    status: 'at-risk',
    trajectoryText: 'Progress is trending positively, but at the current pace this goal may extend beyond the intended timeframe.',
    metrics: [
      {
        name: 'Clinical Days',
        current: '156 days',
        target: '140 days',
        progress: 43,
        trend: 'stable',
        explorePath: 'capacity'
      },
      {
        name: 'Avg Visits / Completed Braces Tx',
        current: '18.2',
        target: '16.5',
        progress: 54,
        trend: 'down',
        explorePath: 'treatment-efficiency'
      },
      {
        name: 'Aligner SOC %',
        current: '43%',
        target: '55%',
        progress: 78,
        trend: 'up',
        explorePath: 'treatment-efficiency'
      }
    ]
  },
  {
    id: 'maintain-starts',
    title: 'Maintain starts while improving efficiency',
    timeHorizon: '12 months',
    status: 'on-track',
    trajectoryText: 'At the current pace, this goal is expected to be achieved within the intended timeframe.',
    metrics: [
      {
        name: 'Total Starts',
        current: '284',
        target: '280',
        progress: 101,
        trend: 'stable',
        explorePath: 'growth-funnel'
      },
      {
        name: 'Conversion Rate %',
        current: '68.9%',
        target: '65%',
        progress: 106,
        trend: 'up',
        explorePath: 'growth-funnel'
      },
      {
        name: 'Clinical Staff Capacity Utilisation',
        current: '78%',
        target: '75%',
        progress: 96,
        trend: 'stable',
        explorePath: 'capacity'
      }
    ]
  },
  {
    id: 'controlled-growth',
    title: 'Grow starts intentionally without overloading the system',
    timeHorizon: '18 months',
    status: 'off-track',
    trajectoryText: 'Based on current trends, this goal is unlikely to be achieved without changes to execution.',
    metrics: [
      {
        name: 'Total Starts',
        current: '284',
        target: '320',
        progress: 89,
        trend: 'down',
        explorePath: 'growth-funnel'
      },
      {
        name: 'New Patient Calls',
        current: '412',
        target: '480',
        progress: 86,
        trend: 'down',
        explorePath: 'growth-funnel'
      },
      {
        name: 'Conversion Rate %',
        current: '68.9%',
        target: '70%',
        progress: 98,
        trend: 'down',
        explorePath: 'growth-funnel'
      }
    ]
  }
];

const statusConfig = {
  'on-track': {
    label: 'On Track',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dotColor: 'bg-emerald-500'
  },
  'at-risk': {
    label: 'At Risk',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    dotColor: 'bg-amber-500'
  },
  'off-track': {
    label: 'Off Track',
    color: 'text-red-700',
    bg: 'bg-red-50',
    border: 'border-red-200',
    dotColor: 'bg-red-500'
  }
};

export default function Goals({ onNavigate }: GoalsProps) {
  const handleExploreClick = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-emerald-600" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'dashboard-multiple') {
      onNavigate?.('multiple-insights');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    } else if (view === 'explore') {
      onNavigate?.('explore');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Goals" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="goals" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-8 py-12">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-3">
                <Target className="w-8 h-8 text-gray-700" />
                <h1 className="text-4xl font-semibold text-gray-900">Goals</h1>
              </div>
              <p className="text-lg text-gray-600">
                Track progress toward your practice goals
              </p>
            </div>

            <div className="space-y-6">
              {goals.map((goal) => {
                const config = statusConfig[goal.status];
                return (
                  <div
                    key={goal.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
                  >
                    <div className="p-6 border-b border-gray-100">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <h2 className="text-xl font-semibold text-gray-900 mb-2">
                            {goal.title}
                          </h2>
                          <p className="text-sm text-gray-600">
                            Time horizon: {goal.timeHorizon}
                          </p>
                        </div>
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${config.border} ${config.bg}`}>
                          <span className={`w-2 h-2 rounded-full ${config.dotColor}`}></span>
                          <span className={`text-sm font-medium ${config.color}`}>
                            {config.label}
                          </span>
                        </div>
                      </div>
                      <div className={`${config.bg} ${config.border} border rounded-lg p-4`}>
                        <p className={`text-sm ${config.color} leading-relaxed`}>
                          {goal.trajectoryText}
                        </p>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">
                        Key Drivers
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {goal.metrics.map((metric, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleExploreClick(metric.explorePath)}
                            className="bg-gray-50 rounded-lg p-5 hover:bg-gray-100 transition-colors text-left group border border-transparent hover:border-gray-200"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <p className="text-sm font-medium text-gray-700 flex-1">
                                {metric.name}
                              </p>
                              {getTrendIcon(metric.trend)}
                            </div>

                            <div className="mb-3">
                              <p className="text-2xl font-semibold text-gray-900 mb-1">
                                {metric.current}
                              </p>
                              <p className="text-xs text-gray-500">
                                Target: {metric.target}
                              </p>
                            </div>

                            <div className="mb-3">
                              <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-gray-600">Progress</span>
                                <span className={`font-semibold ${
                                  metric.progress >= 100 ? 'text-emerald-700' :
                                  metric.progress >= 80 ? 'text-blue-700' :
                                  metric.progress >= 60 ? 'text-amber-700' :
                                  'text-red-700'
                                }`}>
                                  {metric.progress}%
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className={`h-1.5 rounded-full transition-all ${
                                    metric.progress >= 100 ? 'bg-emerald-500' :
                                    metric.progress >= 80 ? 'bg-blue-500' :
                                    metric.progress >= 60 ? 'bg-amber-500' :
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${Math.min(metric.progress, 100)}%` }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center gap-1 text-xs text-gray-500 group-hover:text-gray-700 pt-2 border-t border-gray-200">
                              <span>View in Explore</span>
                              <ArrowRight className="w-3 h-3" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="goals" />
    </div>
  );
}
