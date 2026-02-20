import { Sparkles, Plus, TrendingUp, Wrench, Stethoscope, Calendar, Users, Gauge, DollarSign, Map } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface PlaybooksProps {
  onNavigate?: (page: string) => void;
}

export default function Playbooks({ onNavigate }: PlaybooksProps) {
  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Playbooks" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="playbooks" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-8 py-12">
            <div className="mb-12">
              <h1 className="text-4xl font-semibold text-gray-900 mb-3">
                Playbooks
              </h1>
              <p className="text-lg text-gray-600">
                Playbooks are generated from diagnostics and guide coordinated action over time.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Diagnostic Playbooks</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                  onClick={() => onNavigate?.('funnel-optimisation')}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all text-left group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Funnel Optimisation
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Playbook generated from the Funnel diagnostic to improve demand flow and conversion.
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    View Funnel Playbook
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </button>

                <button
                  onClick={() => onNavigate?.('capacity-optimisation')}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all text-left group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Capacity Optimisation
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Playbook generated from the Capacity diagnostic to align staffing, throughput, and starts.
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    View Capacity Playbook
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </button>

                <button
                  onClick={() => onNavigate?.('treatment-efficiency')}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all text-left group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Wrench className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Efficiency Optimisation
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Playbook generated from the Efficiency diagnostic to improve treatment delivery and coordination.
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    View Efficiency Playbook
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Other Playbooks</h2>
              <div className="flex gap-4">
                <button
                  onClick={() => onNavigate?.('custom-playbook')}
                  className="flex-1 px-5 py-3 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create Custom Playbook
                </button>
                <button
                  onClick={() => onNavigate?.('funnel-optimisation')}
                  className="flex-1 px-5 py-3 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Start from Insight
                </button>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Playbook Library</h2>
              <p className="text-sm text-gray-600 mb-8">
                Durable, reusable operating assets that can be activated and orchestrated by journeys.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Playbooks</h3>
              <button
                onClick={() => onNavigate?.('funnel-optimisation')}
                className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition-all text-left group mb-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Funnel Optimisation
                        </h3>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Active
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Improve conversion from calls to exams, exams to starts, and observation to starts.
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-purple-600 group-hover:text-purple-700 flex items-center gap-1 flex-shrink-0">
                    Open
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </button>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">Available Playbooks</h3>
              <p className="text-sm text-gray-600 mb-4">
                Playbooks available in your library but not currently active.
              </p>

              <div className="space-y-4">
                <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Stethoscope className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Care Model & Modality Design
                          </h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            Not Active
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Rebalance treatment modalities to improve clinical efficiency, reduce chair time, and create greater flexibility without compromising outcomes.
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-purple-600">
                          <Map className="w-3.5 h-3.5" />
                          <span>Used in Journey: Create more balance between work and personal life</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate?.('care-model-design')}
                      className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 flex-shrink-0 transition-colors"
                    >
                      View Playbook
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>

                <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Clinical Cadence & Visit Reduction
                          </h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            Not Active
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Reduce unnecessary visits and treatment duration by optimising cadence, monitoring visit intensity, and aligning delivery patterns to the chosen care model.
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-purple-600">
                          <Map className="w-3.5 h-3.5" />
                          <span>Used in Journey: Create more balance between work and personal life</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate?.('clinical-cadence')}
                      className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 flex-shrink-0 transition-colors"
                    >
                      View Playbook
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>

                <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Staffing Precision & Role Design
                          </h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            Not Active
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Align staffing levels and role mix to the redesigned care model so efficiency gains translate into sustainable time and cost improvements.
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-purple-600">
                          <Map className="w-3.5 h-3.5" />
                          <span>Used in Journey: Create more balance between work and personal life</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 flex-shrink-0 transition-colors">
                      View Playbook
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>

                <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Gauge className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Intensity & Throughput Guardrails
                          </h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            Not Active
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Monitor delivery pressure and workload concentration to ensure reclaimed time does not result in hidden intensity or operational strain.
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-purple-600">
                          <Map className="w-3.5 h-3.5" />
                          <span>Used in Journey: Create more balance between work and personal life</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 flex-shrink-0 transition-colors">
                      View Playbook
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>

                <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <DollarSign className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Income Protection & Value Density
                          </h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            Not Active
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Protect revenue, margins, and value per visit as clinical time is reduced, ensuring balance is achieved without economic erosion.
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-purple-600">
                          <Map className="w-3.5 h-3.5" />
                          <span>Used in Journey: Create more balance between work and personal life</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 flex-shrink-0 transition-colors">
                      View Playbook
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
