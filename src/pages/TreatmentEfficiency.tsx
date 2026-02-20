import { useState, useEffect } from 'react';
import { ArrowLeft, Target, TrendingUp, ExternalLink, FileText, Sparkles, X, Send, Minus, AlertCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';

interface TreatmentEfficiencyProps {
  onNavigate?: (page: string) => void;
  launchedFromInsight?: boolean;
}

type Section = 'analysis' | 'actions' | 'progress';

const metricGroupAssessments = {
  treatmentDuration: {
    headline: "Treatment duration is drifting beyond plan for a meaningful share of active cases.",
    explanation: "Treatment duration is drifting beyond plan for a meaningful share of active cases. The long-tail indicates that inefficiency is not isolated and requires active clinical management rather than passive monitoring."
  },
  visitIntensity: {
    headline: "Visit intensity varies by modality, and value per visit is not consistently aligned with effort.",
    explanation: "Visit intensity varies by modality, and value per visit is not consistently aligned with effort. This suggests opportunities to reduce unnecessary visits and improve the productivity of each clinical interaction."
  },
  repairLoad: {
    headline: "Repair activity is consuming clinical time without advancing treatment.",
    explanation: "Repair activity is consuming clinical time without advancing treatment. This represents avoidable rework that directly reduces capacity."
  }
};

const workstreamExecutionGuidance = {
  durationControl: `Purpose
This workstream exists to ensure active cases progress according to plan and long-tail cases are actively managed.

How to run it
Review active cases over ECD monthly, prioritising those >180 days. Identify drivers of delay (missed visits, plan changes, compliance). Set or revise explicit clinical milestones. Close or re-plan cases that no longer reflect clinical reality.

What good execution looks like
Most cases stay within 60 days of ECD, and the long-tail population shrinks consistently month-over-month.

What breaks this
Irregular review of overdue cases, unclear ownership of delay drivers, or passive acceptance of drift.`,

  visitOptimisation: `Purpose
This workstream exists to ensure clinical visits deliver proportional value and unnecessary visits are eliminated.

How to run it
Compare avg visits per completed case by modality to benchmarks. Identify where visit cadence exceeds expectations. Standardise protocols to eliminate low-value visits. Focus on improving value per visit, not increasing volume.

What good execution looks like
Visits per case align with or fall below benchmark, and value per visit reflects clinical productivity.

What breaks this
Inconsistent visit protocols, defensive over-scheduling, or lack of benchmarking against modality norms.`,

  repairReduction: `Purpose
This workstream exists to reduce avoidable rework that consumes capacity without advancing treatment.

How to run it
Monitor repair rate weekly and volume monthly. Review repeat repair patterns (bond, wire, appliance). Reinforce appliance care instructions. Adjust protocols associated with elevated repairs.

What good execution looks like
Repair rate trends down consistently, and repeat repairs are rare.

What breaks this
Reactive rather than preventive approaches, unclear accountability for repair drivers, or inconsistent patient education.`
};

const workstreamProgressUpdates = {
  durationControl: {
    status: 'off-track' as const,
    update: '22% of active cases are over ECD by 60+ days, and 8% are in the long-tail (180+ days). This workstream is not improving week-over-week and requires immediate clinical attention.'
  },
  visitOptimisation: {
    status: 'stable' as const,
    update: 'Avg visits per completed case are 18.2 for braces (vs 16 benchmark) and 12.5 for aligners (vs 10 benchmark). Visit intensity is stable but remains elevated relative to benchmark. VPV metrics are consistent with effort.'
  },
  repairReduction: {
    status: 'improving' as const,
    update: 'Repair rate is 4.8%, improving week-over-week from 5.2%, positioned 0.8% above the 4% benchmark. SOS repair volume is 42, down from 46 last week. This workstream is improving but not yet at benchmark.'
  }
};

const promptSuggestions = [
  'Why are cases running long?',
  'How to reduce repairs?',
  'Compare to benchmarks',
  'What should I focus on?'
];

export default function TreatmentEfficiency({ onNavigate, launchedFromInsight = false }: TreatmentEfficiencyProps) {
  const [activeSection, setActiveSection] = useState<Section>('analysis');
  const [showChat, setShowChat] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'ai' | 'user', content: string }>>([]);
  const [userInput, setUserInput] = useState('');

  useEffect(() => {
    if (launchedFromInsight) {
      openChatWithSummary();
    }
  }, [launchedFromInsight]);

  const openChatWithSummary = () => {
    setShowChat(true);
    if (chatHistory.length === 0) {
      const summaryMessage = `Here's what I see across treatment efficiency:\n\nTreatment Duration: ${metricGroupAssessments.treatmentDuration.explanation}\n\nVisit Intensity: ${metricGroupAssessments.visitIntensity.explanation}\n\nRepair Load: ${metricGroupAssessments.repairLoad.explanation}`;
      setChatHistory([{ type: 'ai', content: summaryMessage }]);
    }
  };

  const explainSignalInChat = (signal: keyof typeof metricGroupAssessments) => {
    const assessment = metricGroupAssessments[signal];
    const message = assessment.explanation;
    setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
    setShowChat(true);
  };

  const handleSendMessage = () => {
    if (userInput.trim()) {
      setChatHistory(prev => [...prev, { type: 'user', content: userInput }]);
      setUserInput('');
      setTimeout(() => {
        setChatHistory(prev => [...prev, {
          type: 'ai',
          content: "Based on your current metrics, treatment duration control is the highest priority. 22% of cases are over ECD by 60+ days, and 8% are in the long-tail. Start with a monthly review of cases >180 days overdue."
        }]);
      }, 500);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setUserInput(suggestion);
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const handleExplainWorkstream = (workstream: string) => {
    let message = '';
    if (workstream.includes('Duration')) {
      message = workstreamExecutionGuidance.durationControl;
    } else if (workstream.includes('Visit')) {
      message = workstreamExecutionGuidance.visitOptimisation;
    } else if (workstream.includes('Repair')) {
      message = workstreamExecutionGuidance.repairReduction;
    }

    if (message) {
      setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
      setShowChat(true);
    }
  };

  const handleGetUpdate = () => {
    setChatHistory(prev => [...prev, {
      type: 'ai',
      content: 'Progress updates refreshed with latest data. Treatment Duration Control remains off-track with 22% of cases over ECD by 60+ days. Visit Intensity Optimisation is stable but elevated above benchmark. Repair Reduction is improving with repair rate down to 4.8% from 5.2%.'
    }]);
    setShowChat(true);
  };

  const handleAskWorkstreamProgress = () => {
    const message = `Treatment Duration Control remains the primary area requiring focus. 22% of active cases are over ECD by 60+ days, and 8% are in the long-tail (180+ days). This workstream is not improving week-over-week.

Visit Intensity Optimisation is stable but elevated. Avg visits per completed case are 18.2 for braces (vs 16 benchmark) and 12.5 for aligners (vs 10 benchmark).

Repair Reduction is improving. Repair rate is 4.8%, down from 5.2% week-over-week, and SOS repair volume is 42, down from 46.`;
    setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
    setShowChat(true);
  };

  const renderAnalysisSection = () => (
    <div className="max-w-6xl">
      <div className="mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Goal</div>
              <p className="text-gray-900 font-medium">
                Improve how efficiently treatment is delivered by reducing excess visits, unmanaged treatment duration, and avoidable rework — without compromising outcomes.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Current Signals</h2>

        <div className="space-y-8 mb-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Treatment Duration</h3>
              <button
                onClick={() => explainSignalInChat('treatmentDuration')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this signal
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MetricCard
                title="% Patients Over ECD (60 days)"
                status="behind"
                benchmarkLabel="Target"
                benchmarkValue="<15%"
                currentLabel="Current"
                currentValue="22%"
                chartData={[20, 21, 21, 22, 22, 23, 22, 22]}
                comparison={{ value: '+7%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Long-Tail Patients (Over 180 days)"
                status="behind"
                benchmarkLabel="Target"
                benchmarkValue="<3%"
                currentLabel="Current"
                currentValue="8%"
                chartData={[7, 7, 8, 8, 8, 8, 8, 8]}
                comparison={{ value: '+5%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {metricGroupAssessments.treatmentDuration.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Visit Intensity</h3>
              <button
                onClick={() => explainSignalInChat('visitIntensity')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this signal
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricCard
                title="Avg Visits / Completed Braces Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="16"
                currentLabel="Current"
                currentValue="18.2"
                chartData={[18.5, 18.4, 18.3, 18.2, 18.2, 18.2, 18.2, 18.2]}
                comparison={{ value: '+14%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Avg Visits / Completed Aligner Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="10"
                currentLabel="Current"
                currentValue="12.5"
                chartData={[12.8, 12.7, 12.6, 12.5, 12.5, 12.5, 12.5, 12.5]}
                comparison={{ value: '+25%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="VPV Braces"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$185"
                currentLabel="Current"
                currentValue="$182"
                chartData={[180, 181, 181, 182, 182, 182, 182, 182]}
                comparison={{ value: '-2%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="VPV Aligner"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$245"
                currentLabel="Current"
                currentValue="$238"
                chartData={[235, 236, 237, 238, 238, 238, 238, 238]}
                comparison={{ value: '-3%', type: 'vs benchmark', direction: 'down' }}
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {metricGroupAssessments.visitIntensity.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Repair Load</h3>
              <button
                onClick={() => explainSignalInChat('repairLoad')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this signal
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MetricCard
                title="Repair Rate (%)"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="4.0%"
                currentLabel="Current"
                currentValue="4.8%"
                chartData={[5.2, 5.1, 5.0, 4.9, 4.9, 4.8, 4.8, 4.8]}
                comparison={{ value: '+20%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Repair Volume (SOS)"
                status="behind"
                benchmarkLabel="Target"
                benchmarkValue="<35"
                currentLabel="Current"
                currentValue="42"
                chartData={[46, 45, 44, 43, 43, 42, 42, 42]}
                comparison={{ value: '+20%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {metricGroupAssessments.repairLoad.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Treatment Mix Context</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MetricCard
                title="Aligner SOC (%)"
                status="on-track"
                benchmarkLabel="Practice Mix"
                benchmarkValue="42%"
                currentLabel="Current"
                currentValue="38%"
                chartData={[36, 37, 37, 38, 38, 38, 38, 38]}
                comparison={{ value: '-4%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Avg Visits per Case (overall)"
                status="on-track"
                benchmarkLabel="Contextual"
                benchmarkValue="15.8"
                currentLabel="Current"
                currentValue="16.2"
                chartData={[16.4, 16.3, 16.3, 16.2, 16.2, 16.2, 16.2, 16.2]}
                comparison={{ value: '+3%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => onNavigate?.('explore')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View related Insights
          </button>
          <button
            onClick={() => onNavigate?.('tools')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Open Treatment Efficiency Scenario
          </button>
        </div>
      </div>
    </div>
  );

  const renderActionsSection = () => (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Actions by Workstream</h2>

        <div className="space-y-8">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Treatment Duration Control</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Doctor
                  </span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Clinical Lead
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Treatment Duration Control')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Review active cases over ECD monthly, prioritising those &gt;180 days
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Identify drivers of delay (missed visits, plan changes, compliance)
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Set or revise explicit clinical milestones
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Close or re-plan cases that no longer reflect clinical reality
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Intensity Optimisation</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    Doctor
                  </span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    Clinical Team
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Visit Intensity Optimisation')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Compare avg visits per completed case by modality to benchmarks
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Identify where visit cadence exceeds expectations
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Standardise protocols to eliminate low-value visits
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Focus on improving value per visit, not increasing volume
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Repair Reduction</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md font-medium">
                    Clinical Team Lead
                  </span>
                  <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md font-medium">
                    Doctor
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Repair Reduction')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0 mt-1.5"></span>
                  Monitor repair rate weekly and volume monthly
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0 mt-1.5"></span>
                  Review repeat repair patterns (bond, wire, appliance)
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0 mt-1.5"></span>
                  Reinforce appliance care instructions
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0 mt-1.5"></span>
                  Adjust protocols associated with elevated repairs
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Resources</div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-gray-400" />
                <button
                  onClick={() => onNavigate?.('tools')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Generate resource in Lab
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProgressSection = () => (
    <div className="max-w-6xl">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Progress</h2>
          <button
            onClick={handleGetUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get latest update
          </button>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Treatment Duration Control</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <MetricCard
                title="% Patients Over ECD (60 days)"
                status="behind"
                benchmarkLabel="Target"
                benchmarkValue="<15%"
                currentLabel="Current"
                currentValue="22%"
                chartData={[20, 21, 21, 22, 22, 23, 22, 22]}
                comparison={{ value: '+7%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Long-Tail Patients (Over 180 days)"
                status="behind"
                benchmarkLabel="Target"
                benchmarkValue="<3%"
                currentLabel="Current"
                currentValue="8%"
                chartData={[7, 7, 8, 8, 8, 8, 8, 8]}
                comparison={{ value: '+5%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-700 rounded-md text-xs font-medium">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Off-track
                  </span>
                </div>
                <button
                  onClick={handleAskWorkstreamProgress}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.durationControl.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Visit Intensity Optimisation</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <MetricCard
                title="Avg Visits / Completed Braces Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="16"
                currentLabel="Current"
                currentValue="18.2"
                chartData={[18.5, 18.4, 18.3, 18.2, 18.2, 18.2, 18.2, 18.2]}
                comparison={{ value: '+14%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Avg Visits / Completed Aligner Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="10"
                currentLabel="Current"
                currentValue="12.5"
                chartData={[12.8, 12.7, 12.6, 12.5, 12.5, 12.5, 12.5, 12.5]}
                comparison={{ value: '+25%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="VPV Braces"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$185"
                currentLabel="Current"
                currentValue="$182"
                chartData={[180, 181, 181, 182, 182, 182, 182, 182]}
                comparison={{ value: '-2%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="VPV Aligner"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="$245"
                currentLabel="Current"
                currentValue="$238"
                chartData={[235, 236, 237, 238, 238, 238, 238, 238]}
                comparison={{ value: '-3%', type: 'vs benchmark', direction: 'down' }}
              />
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">
                    <Minus className="w-3.5 h-3.5" />
                    Stable
                  </span>
                </div>
                <button
                  onClick={handleAskWorkstreamProgress}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.visitOptimisation.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Repair Reduction</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <MetricCard
                title="Repair Rate (%)"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="4.0%"
                currentLabel="Current"
                currentValue="4.8%"
                chartData={[5.2, 5.1, 5.0, 4.9, 4.9, 4.8, 4.8, 4.8]}
                comparison={{ value: '+20%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Repair Volume (SOS)"
                status="behind"
                benchmarkLabel="Target"
                benchmarkValue="<35"
                currentLabel="Current"
                currentValue="42"
                chartData={[46, 45, 44, 43, 43, 42, 42, 42]}
                comparison={{ value: '+20%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-md text-xs font-medium">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Improving
                  </span>
                </div>
                <button
                  onClick={handleAskWorkstreamProgress}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.repairReduction.update}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Playbooks" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="treatment-efficiency" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mb-6">
              <button
                onClick={() => onNavigate?.('playbooks')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Playbooks</span>
              </button>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900 mb-2">Treatment Efficiency</h1>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      Active
                    </span>
                    <span className="text-sm text-gray-500">
                      Weekly tracking
                    </span>
                  </div>
                </div>
                <button
                  onClick={openChatWithSummary}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {showChat ? 'Chat' : 'Ask OrthoAI'}
                </button>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-1.5 inline-flex gap-1">
                <button
                  onClick={() => setActiveSection('analysis')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'analysis'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Analysis
                </button>
                <button
                  onClick={() => setActiveSection('actions')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'actions'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Actions
                </button>
                <button
                  onClick={() => setActiveSection('progress')}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'progress'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Progress
                </button>
              </div>
            </div>

            <div className="pt-6">
              {activeSection === 'analysis' && renderAnalysisSection()}
              {activeSection === 'actions' && renderActionsSection()}
              {activeSection === 'progress' && renderProgressSection()}
            </div>
          </div>
        </main>
      </div>

      {showChat && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity duration-300"
            onClick={() => setShowChat(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-50 flex flex-col animate-slide-in">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">OrthoAI Assistant</h2>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {chatHistory.map((message, index) => (
                  <div key={index} className="flex gap-3">
                    {message.type === 'ai' ? (
                      <>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                            {message.content}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex-1" />
                        <div className="bg-blue-600 text-white rounded-lg p-4 max-w-[80%]">
                          <p className="text-sm leading-relaxed">
                            {message.content}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex flex-wrap gap-2 mb-3">
                {promptSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-xs text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about treatment efficiency..."
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!userInput.trim()}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
