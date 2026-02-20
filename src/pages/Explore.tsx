import { TrendingUp, Activity, Clock, DollarSign } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import AssistantSidebar from '../components/AssistantSidebar';

interface ExploreProps {
  onNavigate?: (page: string) => void;
}

interface PathCard {
  id: string;
  title: string;
  question: string;
  metrics: string[];
  icon: React.ComponentType<{ className?: string }>;
  route: string;
  colors: {
    border: string;
    hoverBorder: string;
    iconBg: string;
    hoverIconBg: string;
    iconText: string;
  };
}

const paths: PathCard[] = [
  {
    id: 'growth-funnel',
    title: 'Growth & Funnel Optimization',
    question: 'How effectively is demand flowing through our acquisition funnel into starts?',
    metrics: [
      'New Patient Calls',
      'Call to Exam %',
      'Case Acceptance %',
      'Conversion Rate %',
      'Total Starts'
    ],
    icon: TrendingUp,
    route: 'growth-funnel',
    colors: {
      border: 'border-blue-200',
      hoverBorder: 'hover:border-blue-400',
      iconBg: 'bg-blue-50',
      hoverIconBg: 'group-hover:bg-blue-100',
      iconText: 'text-blue-600',
    },
  },
  {
    id: 'capacity',
    title: 'Capacity Utilisation',
    question: 'How are we managing our clinical capacity and staffing?',
    metrics: [
      'Clinical Staff Capacity Utilisation',
      'Practice Throughput',
      'Clinical Days',
      'Exams / Day',
      'Starts / Day'
    ],
    icon: Clock,
    route: 'capacity',
    colors: {
      border: 'border-amber-200',
      hoverBorder: 'hover:border-amber-400',
      iconBg: 'bg-amber-50',
      hoverIconBg: 'group-hover:bg-amber-100',
      iconText: 'text-amber-600',
    },
  },
  {
    id: 'treatment-efficiency',
    title: 'Treatment Efficiency',
    question: 'How efficiently and profitably is clinical work delivered once treatment begins?',
    metrics: [
      'Patients Over ECD %',
      'Avg Visits / Completed Braces Tx',
      'Avg Visits / Aligner Tx',
      'Production $ / Visit',
      'Aligner SOC %'
    ],
    icon: Activity,
    route: 'treatment-efficiency',
    colors: {
      border: 'border-teal-200',
      hoverBorder: 'hover:border-teal-400',
      iconBg: 'bg-teal-50',
      hoverIconBg: 'group-hover:bg-teal-100',
      iconText: 'text-teal-600',
    },
  },
  {
    id: 'financial',
    title: 'Financial Performance',
    question: 'How is the practice performing financially?',
    metrics: [
      'Net Income',
      'Net Production ($)',
      'Net Collections ($)',
      'Total Overhead % of Net Collections',
      'Revenue per FTE'
    ],
    icon: DollarSign,
    route: 'financial',
    colors: {
      border: 'border-emerald-200',
      hoverBorder: 'hover:border-emerald-400',
      iconBg: 'bg-emerald-50',
      hoverIconBg: 'group-hover:bg-emerald-100',
      iconText: 'text-emerald-600',
    },
  },
];

export default function Explore({ onNavigate }: ExploreProps) {
  const handlePathClick = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    }
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'dashboard-multiple') {
      onNavigate?.('multiple-insights');
    } else if (view === 'chat') {
      onNavigate?.('chat');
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
          <div className="max-w-5xl mx-auto px-8 py-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-semibold text-gray-900 mb-3">
                Explore Your Practice
              </h1>
              <p className="text-lg text-gray-600">
                Choose a Path to start your analysis
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paths.map((path, index) => {
                const Icon = path.icon;
                return (
                  <button
                    key={path.id}
                    onClick={() => handlePathClick(path.route)}
                    className={`bg-white border-2 ${path.colors.border} ${path.colors.hoverBorder} rounded-xl p-6 hover:shadow-xl shadow-sm transition-all duration-300 text-left group hover:-translate-y-1 opacity-0 animate-fade-in active:scale-[0.98]`}
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 ${path.colors.iconBg} rounded-lg flex items-center justify-center flex-shrink-0 ${path.colors.hoverIconBg} transition-all duration-300 group-hover:scale-110`}>
                        <Icon className={`w-6 h-6 ${path.colors.iconText}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {path.title}
                        </h3>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {path.question}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                        Key Metrics
                      </p>
                      <ul className="space-y-2">
                        {path.metrics.map((metric, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${path.colors.iconBg}`}></span>
                            {metric}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="explore" />
    </div>
  );
}
