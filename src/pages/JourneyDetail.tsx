import { ArrowLeft, Target, Stethoscope, Calendar, Users, Gauge, DollarSign, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface JourneyDetailProps {
  onNavigate?: (page: string) => void;
}

type StabilityStatus = 'stable' | 'watching' | 'at-risk';

export default function JourneyDetail({ onNavigate }: JourneyDetailProps) {
  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const primaryPlaybooks = [
    {
      id: 'care-model',
      name: 'Care Model & Modality Design',
      description: 'Rebalance treatment modalities to improve clinical efficiency, reduce chair time, and create greater flexibility without compromising outcomes.',
      status: 'Active' as const,
      progress: 65,
      icon: Stethoscope,
      route: 'care-model-design'
    },
    {
      id: 'clinical-cadence',
      name: 'Clinical Cadence & Visit Reduction',
      description: 'Reduce unnecessary visits and treatment duration by optimising cadence, monitoring visit intensity, and aligning delivery patterns to the chosen care model.',
      status: 'Active' as const,
      progress: 55,
      icon: Calendar,
      route: 'clinical-cadence'
    },
    {
      id: 'staffing',
      name: 'Staffing Precision & Role Design',
      description: 'Align staffing levels and role mix to the redesigned care model so efficiency gains translate into sustainable time and cost improvements.',
      status: 'Active' as const,
      progress: 40,
      icon: Users,
      route: 'playbooks'
    }
  ];

  const guardrailPlaybooks = [
    {
      id: 'intensity',
      name: 'Intensity & Throughput Guardrails',
      description: 'Monitor delivery pressure and workload concentration to ensure reclaimed time does not result in hidden intensity or operational strain.',
      status: 'Monitoring' as const,
      stability: 'stable' as StabilityStatus,
      icon: Gauge,
      route: 'playbooks'
    },
    {
      id: 'income',
      name: 'Income Protection & Value Density',
      description: 'Protect revenue, margins, and value per visit as clinical time is reduced, ensuring balance is achieved without economic erosion.',
      status: 'Monitoring' as const,
      stability: 'stable' as StabilityStatus,
      icon: DollarSign,
      route: 'playbooks'
    }
  ];

  const getStabilityBadge = (stability: StabilityStatus) => {
    const configs = {
      'stable': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'Stable', icon: CheckCircle },
      'watching': { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200', label: 'Watching', icon: AlertCircle },
      'at-risk': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'At Risk', icon: AlertCircle }
    };
    const config = configs[stability];
    const Icon = config.icon;
    return (
      <div className={`${config.bg} ${config.border} border rounded-lg px-3 py-1.5 flex items-center gap-1.5`}>
        <Icon className={`w-3.5 h-3.5 ${config.text}`} />
        <span className={`text-xs font-medium ${config.text}`}>{config.label}</span>
      </div>
    );
  };

  const realWorldConfirmations = [
    'Changes to treatment modality mix',
    'Reduction in clinical days',
    'Staffing changes (associate or support roles)',
    'Introduction of new care workflows'
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Journeys" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="journey-detail" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-hidden flex">
          <div className="flex-1 overflow-y-auto px-8 py-8">
            <button
              onClick={() => onNavigate?.('journeys')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Journeys</span>
            </button>

            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-semibold text-gray-900 mb-2">
                    Create more balance between work and personal life
                  </h1>
                  <p className="text-gray-600">
                    Reducing clinical and operational intensity while preserving income and long-term practice value.
                  </p>
                </div>
                <span className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-purple-600 text-white flex-shrink-0">
                  Active
                </span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-8 mb-10 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-purple-100 uppercase tracking-wider mb-2">Journey Intent</div>
                  <p className="text-lg text-white leading-relaxed font-medium">
                    Shift how the practice delivers care so time flexibility improves without creating financial pressure or hidden operational strain.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Journey Progress</h2>
              <p className="text-sm text-gray-600 mb-6">
                Progress reflects how individual playbooks are contributing to the Journey goal. Playbooks can progress in parallel and are not completed sequentially.
              </p>

              <div className="space-y-4 mb-6">
                {primaryPlaybooks.map((playbook) => {
                  const Icon = playbook.icon;
                  return (
                    <div
                      key={playbook.id}
                      className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-all cursor-pointer"
                      onClick={() => onNavigate?.(playbook.route)}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-base font-semibold text-gray-900">
                              {playbook.name}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                              Primary
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              {playbook.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                          <span>Contribution toward Journey goal</span>
                          <span className="font-semibold text-gray-900">{playbook.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className="bg-gradient-to-r from-purple-600 to-purple-500 h-2.5 rounded-full transition-all"
                            style={{ width: `${playbook.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}

                {guardrailPlaybooks.map((playbook) => {
                  const Icon = playbook.icon;
                  return (
                    <div
                      key={playbook.id}
                      className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all cursor-pointer"
                      onClick={() => onNavigate?.(playbook.route)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-base font-semibold text-gray-900">
                                {playbook.name}
                              </h3>
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                Guardrail
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                {playbook.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        {getStabilityBadge(playbook.stability)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  <div>
                    <span className="text-sm text-gray-600">Overall Journey trajectory: </span>
                    <span className="text-sm font-semibold text-gray-900">On track</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="w-96 bg-gradient-to-b from-gray-50 to-white border-l border-gray-200 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">What to focus on right now</h2>
              <p className="text-xs text-gray-500 mt-1">Contextual guidance for this Journey</p>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                <div className="bg-white border border-purple-200 rounded-xl p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        Progress is strongest in care model redesign, with early gains in visit cadence emerging. Staffing alignment remains the main lever to unlock further time flexibility. Guardrail signals remain stable.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Stethoscope className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-semibold text-blue-900 mb-1">Care Model & Modality Design</h4>
                      <p className="text-xs text-blue-800 leading-relaxed">
                        At 65% contribution, this playbook is driving the most significant change. Consider reviewing modality mix decisions to ensure they align with your flexibility goals.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-semibold text-green-900 mb-1">Next priority: Staffing</h4>
                      <p className="text-xs text-green-800 leading-relaxed">
                        Staffing Precision is at 40% contribution. Aligning team structure and roles with your redesigned care model will help translate efficiency gains into actual time savings.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
