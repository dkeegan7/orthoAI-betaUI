import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import AssistantSidebar from '../components/AssistantSidebar';
import { ArrowRight, Sparkles, Lightbulb } from 'lucide-react';

interface InsightsViewProps {
  onNavigate?: (page: string) => void;
}

export default function InsightsView({ onNavigate }: InsightsViewProps) {
  const hasActivePlaybook = false;
  const playbookStatus = 'not improving';

  const handleExplore = () => {
    console.log('Navigate to Improve PBECD playbook');
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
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
      <Sidebar activePage="Dashboard" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="dashboard-insights" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <div className="mb-10 text-center">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Top Insight</h1>
                <p className="text-sm text-gray-600">Based on current practice signals</p>
              </div>

              <div className="mb-8 w-full max-w-md">
                <div className="border-2 border-orange-400 rounded-xl overflow-hidden">
                  <MetricCard
                    title="PBECD"
                    status="off-track"
                    goalValue="27%"
                    currentValue="32%"
                    chartData={[30, 35, 40, 50, 55, 52, 48, 45]}
                    comparison={{ value: '+5%', type: 'vs goal' }}
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-2xl p-8 mb-8 w-full max-w-2xl">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">Here's what I'm seeing in the data</h2>
                    <p className="text-sm text-purple-700">Analysis of your PBECD trends</p>
                  </div>
                </div>

                <div className="space-y-5 text-[15px] text-gray-800 leading-relaxed pl-11">
                  <p>
                    Your PBECD has climbed to <span className="font-semibold">32%</span>, up from <span className="font-semibold">30%</span> at the start of this tracking period. This means nearly one in three patient exams aren't converting to treatment starts within your target timeframe.
                  </p>
                  <p>
                    In my experience, this pattern typically emerges from a combination of factors: exam scheduling backlogs building up, delays in follow-up communication, patients hesitating at the commitment stage, or misalignment between exam capacity and treatment coordinator availability.
                  </p>
                  <p>
                    The impact compounds over time. Each point above your 27% goal means you're working harder for less realized production. It creates operational strain on your team, slows your revenue cycle, and can signal underlying process gaps that affect patient experience and case acceptance.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-8 mb-8 w-full max-w-2xl">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Lightbulb className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">What we can do about it</h2>
                    <p className="text-sm text-blue-700">Recommended action plan</p>
                  </div>
                </div>

                <div className="text-[15px] text-gray-800 leading-relaxed pl-11">
                  <p>
                    I've prepared a structured playbook that walks through targeted interventions to bring PBECD back on track. It includes diagnostic steps, process adjustments, and measurement protocols we can activate together.
                  </p>
                </div>
              </div>

              <div className="space-y-3 w-full max-w-lg">
                {hasActivePlaybook ? (
                  <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-gray-900">Playbook active — {playbookStatus}</div>
                      <div className="text-xs text-gray-500 mt-1">Improve PBECD</div>
                    </div>
                    <button
                      onClick={handleExplore}
                      className="px-5 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                    >
                      Review playbook performance
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleExplore}
                    className="w-full px-6 py-4 bg-purple-600 text-white rounded-xl text-base font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2.5 shadow-lg"
                  >
                    Start Improve PBECD Playbook
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
                <p className="text-xs text-gray-500 text-center px-4">
                  This playbook provides step-by-step guidance to diagnose root causes and implement targeted solutions
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      <AssistantSidebar variant="explore" goal="PBECD" />
    </div>
  );
}
