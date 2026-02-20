import { useState, useEffect } from 'react';
import { ArrowLeft, Target, Wrench, TrendingUp, ExternalLink, FileText, Sparkles, X, Send, Check, Minus } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import InlineChat from '../components/InlineChat';

interface FunnelOptimisationProps {
  onNavigate?: (page: string) => void;
  launchedFromInsight?: boolean;
}

type Section = 'analysis' | 'actions' | 'progress';

const workstreamAssessments = {
  callsToExams: {
    headline: "Your front desk is losing new patients before they schedule",
    explanation: "Call volume is 8% below benchmark, and only 72% of callers book an exam (vs 85% benchmark). This means you're missing 40+ exams per month. The root cause is likely scripting, urgency, or appointment availability."
  },
  examsToStarts: {
    headline: "Case acceptance is costing you 1 in 5 potential starts",
    explanation: "At 65% vs the 70% goal, you're leaving starts on the table. Combined with low exam volume, this workstream is significantly underperforming. Focus on financial presentation and same-day start offers."
  },
  observationToStarts: {
    headline: "This workstream is performing well—keep it going",
    explanation: "Observation conversion is 38% (vs 35% benchmark), and you're seeing more obs patients than expected. This shows strong recall discipline and effective re-presentation when patients are ready."
  }
};

const workstreamExecutionGuidance = {
  callsToExams: `Purpose
This workstream exists to ensure qualified new patient calls reliably convert into scheduled and attended exams.

How to run it
The front desk uses a consistent call script to qualify and schedule during the initial call, protects near-term exam availability, and relies on automated reminders to reduce no-shows. Missed appointments are actively recovered within 24 hours.

What good execution looks like
Most new patient calls end with an exam booked promptly. Same- or next-day availability is used effectively, and no-shows are rescheduled quickly rather than lost.

What breaks this
Inconsistent scripting, limited near-term exam slots, or delayed follow-up after missed appointments.`,

  examsToStarts: `Purpose
This workstream exists to convert completed exams into clear treatment decisions and starts.

How to run it
The doctor presents a clear recommendation and treatment timeline during the exam, followed immediately by a Treatment Coordinator handoff. Financial options are reviewed before the patient leaves, and follow-up occurs within 48 hours if a decision is deferred.

What good execution looks like
A high share of starts originate in the exam room, with fewer cases drifting into pending follow-up.

What breaks this
Unclear recommendations, weak handoffs, or delayed follow-up after the visit.`,

  observationToStarts: `Purpose
This workstream exists to convert observation patients into starts through disciplined, proactive follow-up.

How to run it
Every observation patient is tied to a clinical milestone and recall plan. The doctor periodically reviews readiness, and the Treatment Coordinator contacts families ahead of anticipated start windows.

What good execution looks like
Observation patients move predictably toward readiness, and a meaningful share of starts comes from the observation pool.

What breaks this
Irregular review of observation patients, unclear readiness timing, or passive follow-up.`
};

const workstreamProgressUpdates = {
  callsToExams: {
    status: 'improving' as const,
    update: 'Call-to-exam conversion is 72%, improving week-over-week from 70%, positioned 13% below the 85% benchmark. This workstream remains the primary area requiring focus.'
  },
  examsToStarts: {
    status: 'improving' as const,
    update: 'Case acceptance is 65%, improving week-over-week from 63%, positioned 5% below the 70% goal. This workstream is secondary to Calls → Exams.'
  },
  observationToStarts: {
    status: 'stable' as const,
    update: 'Observation-to-start conversion is 38%, holding above the 35% benchmark with no material week-over-week change. This workstream does not require immediate attention.'
  }
};

const promptSuggestions = [
  'What are the quick wins?',
  'Why is call conversion low?',
  'Compare to top practices',
  'What resources do I need?'
];

export default function FunnelOptimisation({ onNavigate, launchedFromInsight = false }: FunnelOptimisationProps) {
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

  const openChatWithSummary = () => {
    setShowChat(true);
    if (chatHistory.length === 0) {
      const summaryMessage = `Here's what I see across your funnel:\n\nCalls → Exams: ${assessments.callsToExams.headline} ${assessments.callsToExams.explanation}\n\nExams → Starts: ${assessments.examsToStarts.headline} ${assessments.examsToStarts.explanation}\n\nObservation → Starts: ${assessments.observationToStarts.headline} ${assessments.observationToStarts.explanation}`;
      setChatHistory([{ type: 'ai', content: summaryMessage }]);
    }
  };

  const explainWorkstreamInChat = (workstream: keyof typeof workstreamAssessments) => {
    const assessment = assessments[workstream];
    const message = `${assessment.headline}\n\n${assessment.explanation}`;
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
          content: "Based on your current metrics, I recommend focusing on the call-to-exam conversion rate first. It's at 72% versus the 85% benchmark, representing your biggest opportunity. Start with front desk call scripting and appointment availability."
        }]);
      }, 500);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setUserInput(suggestion);
  };

  const handleQuickExplain = (workstream: keyof typeof workstreamAssessments) => {
    explainWorkstreamInChat(workstream);
  };

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const handleUpdateAssessment = () => {
    const updatedAssessments = {
      callsToExams: {
        headline: "Call conversion is improving but still below target",
        explanation: "Conversion moved from 70% to 72% this week. Call volume remains 8% below benchmark. You're heading in the right direction—continue current scripting improvements and monitor for another week."
      },
      examsToStarts: {
        headline: "Case acceptance showing early progress",
        explanation: "Moved from 63% to 65% over the past two weeks. Still 5 points below goal, but trending up. Keep focusing on TC financial presentation and same-day start offers."
      },
      observationToStarts: {
        headline: "Observation workstream remains strong",
        explanation: "Holding steady at 38% conversion (vs 35% benchmark). No action needed here—maintain current recall and re-presentation process."
      }
    };
    setAssessments(updatedAssessments);
    setChatHistory(prev => [...prev, {
      type: 'ai',
      content: 'Assessment updated with latest data. Call → Exam conversion is improving (70% to 72%), and Case Acceptance is up from 63% to 65%. Observation remains strong at 38%. Continue current actions and track progress weekly.'
    }]);
  };

  const handleExplainWorkstream = (workstream: string) => {
    let message = '';
    if (workstream.includes('Calls')) {
      message = workstreamExecutionGuidance.callsToExams;
    } else if (workstream.includes('Exams')) {
      message = workstreamExecutionGuidance.examsToStarts;
    } else if (workstream.includes('Observation')) {
      message = workstreamExecutionGuidance.observationToStarts;
    }

    if (message) {
      setChatHistory(prev => [...prev, { type: 'ai', content: message }]);
      setShowChat(true);
    }
  };

  const handleGetUpdate = () => {
    setChatHistory(prev => [...prev, {
      type: 'ai',
      content: 'Progress updates refreshed with latest data. Call-to-exam conversion is 72%, improving week-over-week but 13% below benchmark. Case acceptance is 65%, improving week-over-week but 5% below goal. Observation conversion is 38%, stable and 3% above benchmark.'
    }]);
    setShowChat(true);
  };

  const handleAskWorkstreamProgress = (workstream: 'callsToExams' | 'examsToStarts' | 'observationToStarts') => {
    const message = `Calls → Exams remains the primary area of underperformance relative to benchmark. Call-to-exam conversion is 72%, 13% below the 85% benchmark, though improving week-over-week from 70%. Call volume is 8% below benchmark at 412 vs 450.

Exams → Starts is improving but still below target. Case acceptance is 65%, 5% below the 70% goal, improving from 63% week-over-week. Exam volume is 22% below benchmark at 297 vs 380.

Observation → Starts is outperforming benchmark and is not currently constraining outcomes. Conversion is 38%, 3% above the 35% benchmark, and observation volume is 8% above benchmark at 195 vs 180.`;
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
                Improve conversion rates across the new patient funnel: calls to exams, exams to starts, and observation to starts.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Current Signals</h2>

        <div className="space-y-8 mb-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Calls → Exams</h3>
              <button
                onClick={() => explainWorkstreamInChat('callsToExams')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="New Patient Calls"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="450"
                currentLabel="Current"
                currentValue="412"
                chartData={[380, 390, 395, 400, 405, 408, 410, 412]}
                comparison={{ value: '-8%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Call → Exam %"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="85%"
                currentLabel="Current"
                currentValue="72%"
                chartData={[68, 70, 69, 71, 72, 71, 72, 72]}
                comparison={{ value: '-13%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Appointment No-Show"
                status="near"
                benchmarkLabel="Benchmark"
                benchmarkValue="8%"
                currentLabel="Current"
                currentValue="10%"
                chartData={[12, 11, 11, 10, 10, 10, 10, 10]}
                comparison={{ value: '+2%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {assessments.callsToExams.headline}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {assessments.callsToExams.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Exams → Starts</h3>
              <button
                onClick={() => explainWorkstreamInChat('examsToStarts')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Exams"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="380"
                currentLabel="Current"
                currentValue="297"
                chartData={[280, 285, 288, 290, 293, 295, 296, 297]}
                comparison={{ value: '-22%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Case Acceptance %"
                status="behind"
                benchmarkLabel="Goal"
                benchmarkValue="70%"
                currentLabel="Current"
                currentValue="65%"
                chartData={[60, 61, 62, 63, 64, 64, 65, 65]}
                comparison={{ value: '-5%', type: 'vs goal', direction: 'down' }}
              />
              <MetricCard
                title="Starts"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="266"
                currentLabel="Current"
                currentValue="193"
                chartData={[175, 178, 182, 185, 188, 190, 192, 193]}
                comparison={{ value: '-27%', type: 'vs benchmark', direction: 'down' }}
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {assessments.examsToStarts.headline}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {assessments.examsToStarts.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Observation → Starts</h3>
              <button
                onClick={() => explainWorkstreamInChat('observationToStarts')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Obs Seen"
                status="ahead"
                benchmarkLabel="Benchmark"
                benchmarkValue="180"
                currentLabel="Current"
                currentValue="195"
                chartData={[170, 175, 180, 185, 188, 190, 192, 195]}
                comparison={{ value: '+8%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Pending (from Obs)"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="25%"
                currentLabel="Current"
                currentValue="24%"
                chartData={[22, 23, 23, 24, 24, 24, 24, 24]}
                comparison={{ value: '-1%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Starts (from Obs)"
                status="ahead"
                benchmarkLabel="Benchmark"
                benchmarkValue="35%"
                currentLabel="Current"
                currentValue="38%"
                chartData={[32, 33, 34, 35, 36, 37, 37, 38]}
                comparison={{ value: '+3%', type: 'vs benchmark', direction: 'up' }}
              />
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {assessments.observationToStarts.headline}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {assessments.observationToStarts.explanation}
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
            Open Funnel Optimisation Scenario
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
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Calls → Exams</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    Front Desk / Scheduling
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Calls → Exams')}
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
                  Use structured call script that emphasizes value and asks qualifying questions
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Hold same-day or next-day exam slots for new patient calls
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Send automated reminders 48 hours and 24 hours before appointments
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></span>
                  Follow up with no-shows within 24 hours to reschedule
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
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Exams → Starts</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    Doctor
                  </span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    Treatment Coordinator
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Exams → Starts')}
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
                  Doctor presents treatment plan emphasizing clinical outcomes and timeline
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  TC immediately follows exam with financial presentation including multiple payment options
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  Offer same-day starts when clinically appropriate
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0 mt-1.5"></span>
                  TC follows up within 48 hours if patient doesn't commit during visit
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
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Observation → Starts</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium">Accountable:</span>
                  <span className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-md font-medium">
                    Treatment Coordinator
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleExplainWorkstream('Observation → Starts')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Explain this workstream
              </button>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Instructions</div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Schedule recall for every observation patient tied to clinical milestones
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Doctor reviews observation list monthly to identify patients approaching readiness
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  Contact observation families 30 days before anticipated start window
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0 mt-1.5"></span>
                  When clinically ready, re-present treatment plan with updated urgency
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
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Calls → Exams</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="New Patient Calls"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="450"
                currentLabel="Current"
                currentValue="412"
                chartData={[380, 390, 395, 400, 405, 408, 410, 412]}
                comparison={{ value: '-8%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Call → Exam %"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="85%"
                currentLabel="Current"
                currentValue="72%"
                chartData={[68, 70, 69, 71, 72, 71, 72, 72]}
                comparison={{ value: '-13%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Appointment No-Show"
                status="near"
                benchmarkLabel="Benchmark"
                benchmarkValue="8%"
                currentLabel="Current"
                currentValue="10%"
                chartData={[12, 11, 11, 10, 10, 10, 10, 10]}
                comparison={{ value: '+2%', type: 'vs benchmark', direction: 'up' }}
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
                  onClick={() => handleAskWorkstreamProgress('callsToExams')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.callsToExams.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Exams → Starts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Exams"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="380"
                currentLabel="Current"
                currentValue="297"
                chartData={[280, 285, 288, 290, 293, 295, 296, 297]}
                comparison={{ value: '-22%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Case Acceptance %"
                status="behind"
                benchmarkLabel="Goal"
                benchmarkValue="70%"
                currentLabel="Current"
                currentValue="65%"
                chartData={[60, 61, 62, 63, 64, 64, 65, 65]}
                comparison={{ value: '-5%', type: 'vs goal', direction: 'down' }}
              />
              <MetricCard
                title="Starts"
                status="behind"
                benchmarkLabel="Benchmark"
                benchmarkValue="266"
                currentLabel="Current"
                currentValue="193"
                chartData={[175, 178, 182, 185, 188, 190, 192, 193]}
                comparison={{ value: '-27%', type: 'vs benchmark', direction: 'down' }}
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
                  onClick={() => handleAskWorkstreamProgress('examsToStarts')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.examsToStarts.update}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Observation → Starts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <MetricCard
                title="Obs Seen"
                status="ahead"
                benchmarkLabel="Benchmark"
                benchmarkValue="180"
                currentLabel="Current"
                currentValue="195"
                chartData={[170, 175, 180, 185, 188, 190, 192, 195]}
                comparison={{ value: '+8%', type: 'vs benchmark', direction: 'up' }}
              />
              <MetricCard
                title="Pending (from Obs)"
                status="on-track"
                benchmarkLabel="Benchmark"
                benchmarkValue="25%"
                currentLabel="Current"
                currentValue="24%"
                chartData={[22, 23, 23, 24, 24, 24, 24, 24]}
                comparison={{ value: '-1%', type: 'vs benchmark', direction: 'down' }}
              />
              <MetricCard
                title="Starts (from Obs)"
                status="ahead"
                benchmarkLabel="Benchmark"
                benchmarkValue="35%"
                currentLabel="Current"
                currentValue="38%"
                chartData={[32, 33, 34, 35, 36, 37, 37, 38]}
                comparison={{ value: '+3%', type: 'vs benchmark', direction: 'up' }}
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
                  onClick={() => handleAskWorkstreamProgress('observationToStarts')}
                  className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                  Ask OrthoAI
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {workstreamProgressUpdates.observationToStarts.update}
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
        <Header activeView="funnel-optimisation" onViewChange={handleViewChange} />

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
                  <h1 className="text-3xl font-semibold text-gray-900 mb-2">Funnel Optimisation</h1>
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

              {chatHistory.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Quick Explanations
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickExplain('callsToExams')}
                      className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-left text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                    >
                      Explain Calls → Exams
                    </button>
                    <button
                      onClick={() => handleQuickExplain('examsToStarts')}
                      className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-left text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                    >
                      Explain Exams → Starts
                    </button>
                    <button
                      onClick={() => handleQuickExplain('observationToStarts')}
                      className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-left text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                    >
                      Explain Observation → Starts
                    </button>
                  </div>
                </div>
              )}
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
                  placeholder="Ask about funnel optimization..."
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
