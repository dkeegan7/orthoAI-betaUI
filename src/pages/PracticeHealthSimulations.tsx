import { ArrowLeft, TrendingUp, Users, Zap, MapPin, Activity, Calendar } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface PracticeHealthSimulationsProps {
  onNavigate?: (page: string) => void;
}

export default function PracticeHealthSimulations({ onNavigate }: PracticeHealthSimulationsProps) {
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
      <Sidebar activePage="Tools" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="tools" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-8 py-12">
            <button
              onClick={() => onNavigate?.('tools')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Scenarios</span>
            </button>

            <div className="mb-10">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Practice Health Simulations</h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Simulations mapped to your Practice Health Diagnostic domains. Toggle Typical / High Performing / Frontier to see benchmark-based outcomes.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10 shadow-sm">
              <div className="flex items-center justify-center gap-3 mb-6">
                <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wide text-center">Practice Profile</h2>
          
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                    <MapPin className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">1</div>
                  <div className="text-sm text-gray-600 mt-1">Locations</div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">1</div>
                  <div className="text-sm text-gray-600 mt-1">Doctors</div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">0.8</div>
                  <div className="text-sm text-gray-600 mt-1">Clinical FTE / 100 Starts</div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                    <Activity className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">28%</div>
                  <div className="text-sm text-gray-600 mt-1">Aligner Treatment Mix</div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">507</div>
                  <div className="text-sm text-gray-600 mt-1">Annual Starts</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-200 flex flex-col">
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Funnel</h3>
                      <p className="text-base text-gray-600 leading-relaxed">Starts demand alignment and conversion drivers</p>
                    </div>
                  </div>
                  <div className="mb-6 flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Simulations (5)</div>
                    <ul className="space-y-2 text-base text-gray-700">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                        Starts Demand Alignment
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                        Demand Generation (Calls)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                        Call → Exam
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                        Exam → Start
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                        Call → Start
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => onNavigate?.('practice-health-funnel')}
                    className="w-full px-6 py-3.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg text-base font-bold hover:from-purple-700 hover:to-purple-800 transition-all shadow-md hover:shadow-lg"
                  >
                    View Funnel Simulations
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-200 flex flex-col">
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Capacity</h3>
                      <p className="text-base text-gray-600 leading-relaxed">Supported starts and staffing throughput constraints</p>
                    </div>
                  </div>
                  <div className="mb-6 flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Simulations (3)</div>
                    <ul className="space-y-2 text-base text-gray-700">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                        Starts vs Expected Capacity
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                        Clinical Staffing Intensity (Starts/FTE)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                        Clinical Throughput (Visits/FTE)
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => onNavigate?.('practice-health-capacity')}
                    className="w-full px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg text-base font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                  >
                    View Capacity Simulations
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-200 flex flex-col">
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Efficiency</h3>
                      <p className="text-base text-gray-600 leading-relaxed">Scheduling, observation pool, repairs, and duration leakage</p>
                    </div>
                  </div>
                  <div className="mb-6 flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Simulations (4)</div>
                    <ul className="space-y-2 text-base text-gray-700">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                        Scheduling Efficiency (No-show %)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                        Observation Pool Efficiency (% Starts from OBS)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                        Repair Burden (% Tx Visits)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                        Treatment Duration Leakage (% Over ECD 60+)
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => onNavigate?.('practice-health-efficiency')}
                    className="w-full px-6 py-3.5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg text-base font-bold hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg"
                  >
                    View Efficiency Simulations
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
