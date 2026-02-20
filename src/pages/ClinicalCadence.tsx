import { useState, useEffect } from 'react';
import { ArrowLeft, Target, Wrench, TrendingUp, ExternalLink, FileText, Sparkles, X, Send, Check, Minus } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import InlineChat from '../components/InlineChat';

interface ClinicalCadenceProps {
  onNavigate?: (page: string) => void;
  launchedFromInsight?: boolean;
}

type Section = 'analysis' | 'actions' | 'progress';

const workstreamAssessments = {
  visitIntensity: {
    headline: "Visit counts per completed treatment remain above peer benchmarks",
    explanation: "Visit counts per completed treatment remain above peer benchmarks, particularly for braces-based care. This indicates accumulated low-value appointments rather than clinical complexity. Reducing visit frequency is one of the highest-leverage ways to relieve chair pressure."
  },
  activeLoad: {
    headline: "Active treatment volume compounds visit pressure",
    explanation: "Elevated active treatment volume and patients extending beyond expected completion dates compound visit pressure. These signals suggest cadence drift rather than isolated case issues."
  },
  appointmentUtilisation: {
    headline: "Schedule volatility masks inefficient cadence design",
    explanation: "No-shows and same-day openings introduce volatility into the schedule and often mask overbooking and inefficient cadence design rather than true demand variability."
  }
};

const workstreamExecutionGuidance = {
  cadenceStandardisation: `Purpose
This workstream exists to define and maintain standard visit intervals aligned to clinical milestones rather than calendar defaults.

How to run it
The doctor defines standard visit intervals by treatment phase, eliminates habitual "check-in" appointments that lack clinical necessity, and aligns cadence to clinical milestones rather than fixed calendar intervals.

What good execution looks like
Visit frequency is predictable, tied to treatment phase, and defensible. Low-value appointments disappear from the schedule without extending treatment duration.

What breaks this
Calendar-based scheduling habits, lack of clinical standardisation, or failure to distinguish between necessary and habitual visits.`,

  appointmentRationalisation: `Purpose
This workstream exists to eliminate appointment type sprawl and ensure every appointment serves a clear clinical or operational purpose.

How to run it
Clinical operations audits appointment types for clinical necessity, removes or consolidates low-value appointment categories, and standardises visit duration and intent across providers.

What good execution looks like
Appointment types are minimal, defensible, and aligned to treatment phase. Visit duration is predictable and appropriate for intent.

What breaks this
Appointment sprawl from historical layering, inconsistent use of appointment types, or failure to periodically audit necessity.`,

  exceptionManagement: `Purpose
This workstream exists to identify and intervene on patients whose treatments are stalled, looping, or extending beyond expected completion dates.

How to run it
The doctor and Treatment Coordinator identify drivers of patients exceeding expected completion dates, intervene earlier on stalled or looping treatments, and standardise escalation and resolution protocols for at-risk cases.

What good execution looks like
Over-ECD rates decline steadily. Patients extending beyond expected completion are flagged and resolved quickly rather than allowed to accumulate visits indefinitely.

What breaks this
Late detection of stalled cases, unclear escalation protocols, or tolerance for open-ended active treatment without intervention.`
};

const workstreamProgressUpdates = {
  visitIntensity: {
    status: 'improving' as const,
    update: 'Visit intensity is trending downward but remains above benchmark for braces-based treatments. Continued focus on cadence discipline is required to unlock meaningful chair capacity.'
  },
  treatmentDuration: {
    status: 'improving' as const,
    update: 'Over-extension of active cases remains the dominant driver of excess visits. Progress here will materially reduce downstream appointment load.'
  },
  scheduleStability: {
    status: 'stable' as const,
    update: 'Schedule volatility remains elevated, limiting the full impact of cadence improvements. Stabilising appointment flow is necessary to translate visit reductions into real flexibility.'
  }
};

const promptSuggestions = [
  'Where is cadence drift worst?',
  'Which phases over-visit?',
  'How do I reduce safely?',
  'What breaks this?'
];

export default function ClinicalCadence({ onNavigate, launchedFromInsight = false }: ClinicalCadenceProps) {
  const [activeSection, setActiveSection] = useState<Section>('analysis');
  const [showChat, setShowChat] = useState(false);
  const [assessments, setAssessments] = useState(workstreamAssessments);
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'ai' | 'user', content: string }>>([]);
  const [userInput, setUserInput] = useState('');

  useEffect(() => {
    if (launchedFromInsight) {
      openChatWithSummary();
    }
  }, [launchedFromInsight]);

  const handleViewChange = (view: string) => {
    if (view === 'funnel-optimisation' || view === 'care-model-design' || view === 'clinical-cadence') {
      return;
    }
    onNavigate?.(view);
  };

  const handleUserInput = (message: string) => {
    setChatHistory(prev => [...prev, { type: 'user', content: message }]);
    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        type: 'ai',
        content: 'Visit intensity typically originates from calendar-based scheduling habits rather than clinical complexity. The most common pattern is defaulting to fixed 6-week or 8-week intervals regardless of treatment phase or clinical need. The fastest path to reduction is to audit completed treatments by phase and identify which visits could have been safely skipped without extending treatment duration or compromising outcomes.'
      }]);
    }, 500);
  };

  const handleUpdateAssessment = () => {
    setChatHistory(prev => [...prev, {
      type: 'ai',
      content: 'Assessments updated. Visit intensity remains above benchmark for braces treatments, with an average of 18.5 visits versus a peer benchmark of 16.2. Active treatment load is elevated at 412 cases, with 22% extending beyond expected completion dates. Schedule volatility remains moderate, with 10% no-show rate and 15 same-day openings per month.'
    }]);
    setShowChat(true);
  };

  const explainWorkstreamInChat = (workstream: 'visitIntensity' | 'activeLoad' | 'appointmentUtilisation') => {
    let message = '';
    if (workstream === 'visitIntensity') {
      message = assessments.visitIntensity.explanation;
    } else if (workstream === 'activeLoad') {
      message = assessments.activeLoad.explanation;
    } else if (workstream === 'appointmentUtilisation') {
      message = assessments.appointmentUtilisation.explanation;
    }

    if (message) {
      setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
      setShowChat(true);
    }
  };

  const handleExplainWorkstream = (workstream: string) => {
    let message = '';
    if (workstream.includes('Cadence Standardisation')) {
      message = workstreamExecutionGuidance.cadenceStandardisation;
    } else if (workstream.includes('Appointment Type Rationalisation')) {
      message = workstreamExecutionGuidance.appointmentRationalisation;
    } else if (workstream.includes('Exception & Overrun Management')) {
      message = workstreamExecutionGuidance.exceptionManagement;
    }

    if (message) {
      setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
      setShowChat(true);
    }
  };

  const openChatWithSummary = () => {
    setShowChat(true);
    if (chatHistory.length === 0) {
      const summaryMessage = `Your clinical cadence remains above peer benchmarks across both braces and aligner treatments, creating unnecessary chair pressure. Visit intensity is particularly elevated for braces-based care, where patients average 18.5 visits versus a benchmark of 16.2.

This pattern typically originates from calendar-based scheduling habits rather than clinical complexity. Reducing visit frequency through standardised cadence design is one of the highest-leverage ways to unlock clinical flexibility without compromising outcomes.`;
      setChatHistory([{ type: 'ai', content: summaryMessage }]);
    }
  };

  const handleGetProgressUpdate = () => {
    setChatHistory(prev => [...prev, {
      type: 'ai',
      content: 'Progress updates refreshed with latest data. Visit intensity for braces treatments is 18.5 visits, improving from 19.2 but 2.3 visits above benchmark. Active treatment load is 412 cases, with 22% extending beyond expected completion dates. No-show rate is 10%, stable but 2% above benchmark.'
    }]);
    setShowChat(true);
  };

  const handleAskWorkstreamProgress = (workstream: 'visitIntensity' | 'treatmentDuration' | 'scheduleStability') => {
    const message = `Visit Intensity Trend is improving but remains above benchmark. Braces treatments average 18.5 visits versus 16.2 benchmark, and aligner treatments average 10.2 visits versus 8.5 benchmark, though both are trending downward week-over-week.

Treatment Duration Control shows elevated over-extension rates. Active treatment volume is 412 cases, with 22% extending beyond expected completion dates, up from 20% last quarter.

Schedule Stability remains moderate. No-show rate is 10% versus an 8% benchmark, and same-day openings average 15 per month, indicating moderate volatility in appointment flow.`;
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
                Reduce visit intensity across active treatment while preserving clinical quality and value per visit.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Current Signals</h2>

        <div className="space-y-8 mb-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Visit Intensity by Treatment Type</h3>
              <button
                onClick={() => explainWorkstreamInChat('visitIntensity')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Avg Visits / Completed Braces Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="16.2"
                currentLabel="Current"
                currentValue="18.5"
                chartData={[19.2, 19.0, 18.8, 18.7, 18.6, 18.6, 18.5, 18.5]}
                comparison={{ value: '+2.3', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Avg Visits / Completed Aligner Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="8.5"
                currentLabel="Current"
                currentValue="10.2"
                chartData={[11.0, 10.8, 10.6, 10.5, 10.4, 10.3, 10.2, 10.2]}
                comparison={{ value: '+1.7', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {assessments.visitIntensity.headline}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {assessments.visitIntensity.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Active Treatment Load</h3>
              <button
                onClick={() => explainWorkstreamInChat('activeLoad')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Active Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="380"
                currentLabel="Current"
                currentValue="412"
                chartData={[425, 420, 418, 416, 415, 414, 413, 412]}
                comparison={{ value: '+8%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Over ECD (%)"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="15%"
                currentLabel="Current"
                currentValue="22%"
                chartData={[20, 20, 21, 21, 22, 22, 22, 22]}
                comparison={{ value: '+7%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {assessments.activeLoad.headline}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {assessments.activeLoad.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Appointment Utilisation Signals</h3>
              <button
                onClick={() => explainWorkstreamInChat('appointmentUtilisation')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Appt Noshow"
                status="near"
                benchmarkLabel="Benchmark"
                benchmarkValue="8%"
                currentLabel="Current"
                currentValue="10%"
                chartData={[12, 11, 11, 10, 10, 10, 10, 10]}
                comparison={{ value: '+2%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="SOS"
                status="near"
                benchmarkLabel="Benchmark"
                benchmarkValue="10"
                currentLabel="Current"
                currentValue="15"
                chartData={[18, 17, 16, 16, 15, 15, 15, 15]}
                comparison={{ value: '+5', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {assessments.appointmentUtilisation.headline}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {assessments.appointmentUtilisation.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Assessment Actions</h3>
            <button
              onClick={handleUpdateAssessment}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Update assessment
            </button>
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
            Open Visit Reduction Scenario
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
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Cadence Standardisation</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Doctor, Clinical Leadership
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Cadence Standardisation')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="space-y-4 mt-6">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  1
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Define standard visit intervals by treatment phase</div>
                  <p className="text-sm text-gray-600">
                    Establish phase-specific visit intervals based on clinical milestones rather than calendar defaults.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  2
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Eliminate habitual "check-in" appointments</div>
                  <p className="text-sm text-gray-600">
                    Remove appointments that lack clear clinical necessity or operational purpose.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  3
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Align cadence to clinical milestones, not calendar defaults</div>
                  <p className="text-sm text-gray-600">
                    Shift from fixed intervals to milestone-based scheduling tied to treatment progress.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Appointment Type Rationalisation</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Clinical Operations
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Appointment Type Rationalisation')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="space-y-4 mt-6">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  1
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Audit appointment types for clinical necessity</div>
                  <p className="text-sm text-gray-600">
                    Review all appointment types to ensure each serves a clear clinical or operational purpose.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  2
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Remove or consolidate low-value appointment categories</div>
                  <p className="text-sm text-gray-600">
                    Eliminate redundant or poorly-defined appointment types that create hidden load.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  3
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Standardise visit duration and intent</div>
                  <p className="text-sm text-gray-600">
                    Ensure visit duration is predictable and appropriate for the clinical intent of each appointment type.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Exception & Overrun Management</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Doctor, Treatment Coordinator
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Exception & Overrun Management')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="space-y-4 mt-6">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  1
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Identify drivers of patients exceeding expected completion dates</div>
                  <p className="text-sm text-gray-600">
                    Analyse patterns in over-ECD cases to understand root causes and intervention points.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  2
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Intervene earlier on stalled or looping treatments</div>
                  <p className="text-sm text-gray-600">
                    Flag at-risk cases earlier and implement resolution protocols before visit accumulation occurs.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-semibold mt-0.5">
                  3
                </div>
                <div>
                  <div className="font-medium text-gray-900 mb-1">Standardise escalation and resolution protocols</div>
                  <p className="text-sm text-gray-600">
                    Create clear protocols for managing cases that extend beyond expected completion timelines.
                  </p>
                </div>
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
            onClick={handleGetProgressUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get latest update
          </button>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Visit Intensity Trend</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Avg Visits / Completed Braces Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="16.2"
                currentLabel="Current"
                currentValue="18.5"
                chartData={[19.2, 19.0, 18.8, 18.7, 18.6, 18.6, 18.5, 18.5]}
                comparison={{ value: '+2.3', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Avg Visits / Completed Aligner Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="8.5"
                currentLabel="Current"
                currentValue="10.2"
                chartData={[11.0, 10.8, 10.6, 10.5, 10.4, 10.3, 10.2, 10.2]}
                comparison={{ value: '+1.7', type: 'vs benchmark', direction: 'up' }}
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
                  onClick={() => handleAskWorkstreamProgress('visitIntensity')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.visitIntensity.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Treatment Duration Control</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Active Tx"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="380"
                currentLabel="Current"
                currentValue="412"
                chartData={[425, 420, 418, 416, 415, 414, 413, 412]}
                comparison={{ value: '+8%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Over ECD (%)"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="15%"
                currentLabel="Current"
                currentValue="22%"
                chartData={[20, 20, 21, 21, 22, 22, 22, 22]}
                comparison={{ value: '+7%', type: 'vs benchmark', direction: 'up' }}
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
                  onClick={() => handleAskWorkstreamProgress('treatmentDuration')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.treatmentDuration.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule Stability</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Appt Noshow"
                status="near"
                benchmarkLabel="Benchmark"
                benchmarkValue="8%"
                currentLabel="Current"
                currentValue="10%"
                chartData={[12, 11, 11, 10, 10, 10, 10, 10]}
                comparison={{ value: '+2%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="SOS"
                status="near"
                benchmarkLabel="Benchmark"
                benchmarkValue="10"
                currentLabel="Current"
                currentValue="15"
                chartData={[18, 17, 16, 16, 15, 15, 15, 15]}
                comparison={{ value: '+5', type: 'vs benchmark', direction: 'up' }}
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
                  onClick={() => handleAskWorkstreamProgress('scheduleStability')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.scheduleStability.update}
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
        <Header activeView="clinical-cadence" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mb-6">
              <button
                onClick={() => onNavigate?.('playbooks')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Playbooks
              </button>

              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Clinical Cadence & Visit Reduction</h1>
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg font-medium">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Active
                  </span>
                  <span className="text-gray-600">Cadence: Monthly review</span>
                </div>
              </div>

              <div className="flex gap-2 mb-8">
                <button
                  onClick={() => setActiveSection('analysis')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'analysis'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Analysis
                </button>
                <button
                  onClick={() => setActiveSection('actions')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'actions'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Actions
                </button>
                <button
                  onClick={() => setActiveSection('progress')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'progress'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Progress
                </button>
              </div>
            </div>

            {activeSection === 'analysis' && renderAnalysisSection()}
            {activeSection === 'actions' && renderActionsSection()}
            {activeSection === 'progress' && renderProgressSection()}
          </div>
        </main>
      </div>

      {showChat && (
        <InlineChat
          onClose={() => setShowChat(false)}
          chatHistory={chatHistory}
          onSendMessage={handleUserInput}
          promptSuggestions={promptSuggestions}
        />
      )}
    </div>
  );
}
