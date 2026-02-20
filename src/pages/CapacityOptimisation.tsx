import { useState, useEffect } from 'react';
import { ArrowLeft, Target, ExternalLink, FileText, Sparkles, X, Send, ChevronRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import BenchmarkCard from '../components/BenchmarkCard';

interface CapacityOptimisationProps {
  onNavigate?: (page: string) => void;
  launchedFromInsight?: boolean;
}

type Section = 'analysis' | 'actions' | 'progress';
type WorkstreamId = 'startsCapacity' | 'staffingIntensity' | 'throughput' | 'latentCapacity' | null;

const stageAssessments = {
  startsVsCapacity: {
    headline: "Capacity has been built but not fully realised",
    explanation: "Actual starts are 15% below expected capacity given your current practice footprint and clinical resources, indicating unrealised capacity rather than insufficient infrastructure."
  },
  staffingIntensity: {
    headline: "Clinical staffing is slightly elevated relative to output",
    explanation: "Clinical staffing levels are high relative to realised output, indicating under-utilisation rather than understaffing."
  },
  clinicalThroughput: {
    headline: "Available clinical capacity is not being fully converted into treatment visits",
    explanation: "Available clinical time is not being fully converted into completed treatment visits."
  },
  latentCapacity: {
    headline: "Growth is possible without adding staff or clinical days",
    explanation: "Improving throughput and coordination to high-performing levels would unlock approximately 57 additional annual starts without expanding resources."
  }
};

const promptSuggestions = [
  'What are the quick wins?',
  'Why is throughput low?',
  'Compare to top practices',
  'How to unlock capacity?'
];

const workstreamData = {
  startsCapacity: {
    number: 1,
    title: 'Starts vs Expected Capacity',
    status: 'behind' as const,
    metrics: { current: '328', target: '385', gap: '+57' },
    topAction: {
      title: 'Make capacity visible and schedulable across the team',
      explanation: 'The capacity exists, but it isn\'t being confidently scheduled into. Create explicit rules and visibility so starts are booked into real capacity rather than rationed by perception.',
      accountable: 'Practice Manager',
      contributors: ['Front Desk / Scheduling', 'Clinical Ops'],
      success: 'Teams book starts into reserved capacity without escalation or delay.'
    },
    supportingActions: [
      'Align booking rules with actual capacity',
      'Train teams to act on under-utilisation signals'
    ],
    plays: [
      { type: 'lab' as const, text: 'Generate a capacity visibility + booking rules one-pager for front desk and clinical coordinators' },
      { type: 'lab' as const, text: 'Create a weekly capacity huddle agenda + script' },
      { type: 'resource' as const, text: 'Capacity-aware scheduling playbook (internal)' }
    ]
  },
  staffingIntensity: {
    number: 2,
    title: 'Clinical FTE / 100 Starts',
    status: 'behind' as const,
    metrics: { current: '1.22', target: '0.95', gap: '–0.27' },
    topAction: {
      title: 'Increase assistant-led delivery through role clarity and delegation standards',
      explanation: 'Output per clinical FTE improves when assistants carry defined responsibilities independently. Clarify what assistants own by appointment type and remove preventable doctor bottlenecks.',
      accountable: 'Clinical Ops',
      contributors: ['Lead Assistant', 'Doctor/Owner'],
      success: 'Assistants execute agreed task bundles consistently without doctor rework.'
    },
    supportingActions: [
      'Define role-level productivity expectations',
      'Reduce unnecessary doctor involvement in routine tasks'
    ],
    plays: [
      { type: 'lab' as const, text: 'Write role scorecards for Lead Assistant + Clinical Assistant (responsibilities, standards, escalation rules)' },
      { type: 'lab' as const, text: 'Create a delegation map by appointment type' },
      { type: 'resource' as const, text: 'Clinical role clarity framework (internal)' }
    ]
  },
  throughput: {
    number: 3,
    title: 'Clinical Throughput',
    status: 'behind' as const,
    metrics: { current: '1,180 visits/FTE', target: '1,350', gap: '+170/FTE' },
    topAction: {
      title: 'Standardise session execution to maintain planned pace',
      explanation: 'Throughput rises when teams run sessions to a shared operating standard—clear handoffs, prepared rooms, predictable flow, and minimal mid-session disruption.',
      accountable: 'Lead Assistant',
      contributors: ['Clinical Ops', 'Doctor/Owner'],
      success: 'Sessions hit planned visit volume without end-of-day compression or overtime.'
    },
    supportingActions: [
      'Standardise responsibilities during high-volume appointments',
      'Remove non-clinical work from clinical session time'
    ],
    plays: [
      { type: 'lab' as const, text: 'Generate a session pacing checklist + handoff standard' },
      { type: 'lab' as const, text: 'Create appointment-type "run of show" templates for the team' },
      { type: 'resource' as const, text: 'Session execution best-practice guide (internal)' }
    ]
  },
  latentCapacity: {
    number: 4,
    title: 'Latent Starts Capacity',
    status: 'opportunity' as const,
    metrics: { current: '+57', target: '0', gap: null },
    topAction: {
      title: 'Convert unlocked capacity into explicit start targets and weekly commitments',
      explanation: 'Capacity gains only matter if they become scheduled starts. Translate the unlocked headroom into a weekly start goal and align teams on how it will be achieved.',
      accountable: 'Doctor/Owner',
      contributors: ['Practice Manager', 'Clinical Ops'],
      success: 'Weekly start targets are met without adding staff or clinical days.'
    },
    supportingActions: [
      'Set start targets that reflect improved capacity metrics',
      'Align booking + clinical teams on growth intent'
    ],
    plays: [
      { type: 'lab' as const, text: 'Generate a 12-week start target plan based on +57 annual capacity' },
      { type: 'lab' as const, text: 'Create a team communication message + weekly review cadence' },
      { type: 'resource' as const, text: 'Capacity-to-growth worksheet (internal)' }
    ]
  }
};

export default function CapacityOptimisation({ onNavigate, launchedFromInsight = false }: CapacityOptimisationProps) {
  const [activeSection, setActiveSection] = useState<Section>('analysis');
  const [showChat, setShowChat] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'ai' | 'user', content: string }>>([]);
  const [userInput, setUserInput] = useState('');
  const [selectedWorkstream, setSelectedWorkstream] = useState<WorkstreamId>(null);

  useEffect(() => {
    if (launchedFromInsight) {
      openChatWithSummary();
    }
  }, [launchedFromInsight]);

  const openChatWithSummary = () => {
    setShowChat(true);
    if (chatHistory.length === 0) {
      const summaryMessage = `Here's what I see across your capacity diagnostic:\n\nStarts vs Expected Capacity: ${stageAssessments.startsVsCapacity.explanation}\n\nClinical FTE / 100 Starts: ${stageAssessments.staffingIntensity.explanation}\n\nClinical Throughput: ${stageAssessments.clinicalThroughput.explanation}\n\nLatent Starts Capacity: ${stageAssessments.latentCapacity.explanation}`;
      setChatHistory([{ type: 'ai', content: summaryMessage }]);
    }
  };

  const explainStageInChat = (stage: keyof typeof stageAssessments) => {
    const assessment = stageAssessments[stage];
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
          content: "Based on your capacity diagnostic, the primary opportunity is improving clinical throughput. At 1,180 visits per Clinical FTE versus the High-Performing benchmark of 1,350, better coordination and scheduling could unlock 57 additional annual starts without adding staff."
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

  const handleWorkstreamClick = (workstream: WorkstreamId) => {
    setSelectedWorkstream(workstream);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToWorkstreams = () => {
    setSelectedWorkstream(null);
  };

  const renderAnalysisSection = () => (
    <div className="max-w-6xl">
      <div className="mb-8">
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <Target className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-purple-600 uppercase tracking-wide mb-2">Goal</div>
              <p className="text-gray-900 font-medium text-base">
                Align staffing, throughput, and starts to unlock latent capacity and improve practice efficiency without adding resources.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Diagnostic Stages</h2>

        <div className="space-y-8 mb-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Workstream 1: Starts vs Expected Capacity</h3>
              <button
                onClick={() => explainStageInChat('startsVsCapacity')}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <BenchmarkCard
                title="Starts vs Expected Capacity"
                actualLabel="Actual"
                actualValue="328"
                benchmarkLabel="Expected (High-Performing)"
                benchmarkValue="385"
                gap="–57 starts"
                variance="–15% vs High-Performing expected capacity"
                status="behind"
              />
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {stageAssessments.startsVsCapacity.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Workstream 2: Clinical FTE / 100 Starts</h3>
              <button
                onClick={() => explainStageInChat('staffingIntensity')}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <BenchmarkCard
                title="Clinical FTE / 100 Starts"
                actualLabel="Current Staffing Intensity"
                actualValue="1.30"
                benchmarkLabel="High-Performing"
                benchmarkValue="0.95"
                gap="+0.35 FTE/100"
                variance="+37% vs High-Performing benchmark"
                status="behind"
              />
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {stageAssessments.staffingIntensity.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Workstream 3: Clinical Throughput</h3>
              <button
                onClick={() => explainStageInChat('clinicalThroughput')}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <BenchmarkCard
                title="Clinical Throughput"
                actualLabel="Visits per Clinical FTE"
                actualValue="1,180"
                benchmarkLabel="High-Performing"
                benchmarkValue="1,350"
                gap="–170 visits/FTE"
                variance="–13% vs High-Performing benchmark"
                status="behind"
              />
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {stageAssessments.clinicalThroughput.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Workstream 4: Latent Starts Capacity</h3>
              <button
                onClick={() => explainStageInChat('latentCapacity')}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
              >
                Explain this
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <BenchmarkCard
                title="Latent Starts Capacity"
                actualLabel="Additional Annual Starts"
                actualValue="+57"
                benchmarkLabel="Current State"
                benchmarkValue="328"
                gap="No added staff, chairs, or clinical days"
                variance="At High-Performing throughput levels"
                status="opportunity"
              />
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 mt-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {stageAssessments.latentCapacity.explanation}
                  </p>
                </div>
              </div>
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
            Open Capacity Optimisation Scenario
          </button>
        </div>
      </div>
    </div>
  );

  const renderActionsLanding = () => (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-3">Workstreams</h2>
        <p className="text-base text-gray-600">Select a workstream to view OrthoAI's recommended actions and resources.</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {Object.entries(workstreamData).map(([key, data]) => (
          <button
            key={key}
            onClick={() => handleWorkstreamClick(key as WorkstreamId)}
            className="bg-white border-2 border-gray-200 rounded-xl p-6 text-left hover:border-purple-400 hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  {data.number}
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Workstream {data.number}</div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                    {data.title}
                  </h3>
                </div>
              </div>
              <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${
                data.status === 'opportunity'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {data.status === 'opportunity' ? 'Opportunity' : 'Behind'}
              </span>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                Current: <span className="font-bold">{data.metrics.current}</span>
              </span>
              <span className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                Target: <span className="font-bold">{data.metrics.target}</span>
              </span>
              {data.metrics.gap && (
                <span className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  Gap: <span className="font-bold">{data.metrics.gap}</span>
                </span>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-base text-gray-700 font-medium mb-2">{data.topAction.title}</p>
              <div className="flex items-center gap-2 text-purple-600 font-medium text-sm group-hover:gap-3 transition-all">
                View action plan
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderWorkstreamDetail = () => {
    if (!selectedWorkstream) return null;
    const data = workstreamData[selectedWorkstream];

    return (
      <div className="max-w-5xl">
        <button
          onClick={handleBackToWorkstreams}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-base font-medium">Back to Workstreams</span>
        </button>

        <div className="flex items-start gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg flex-shrink-0">
            {data.number}
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Workstream {data.number}</div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-3">{data.title}</h1>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${
                data.status === 'opportunity'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {data.status === 'opportunity' ? 'Opportunity' : 'Behind'}
              </span>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  Current: <span className="font-bold">{data.metrics.current}</span>
                </span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  Target: <span className="font-bold">{data.metrics.target}</span>
                </span>
                {data.metrics.gap && (
                  <span className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                    Gap: <span className="font-bold">{data.metrics.gap}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 rounded-xl p-8 mb-8 shadow-sm">
          <div className="flex items-start gap-4 mb-5">
            <Sparkles className="w-7 h-7 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-purple-700 uppercase tracking-wide mb-2">OrthoAI Assistant — Top Action Brief</div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="text-xl font-bold text-gray-900 mb-3">{data.topAction.title}</div>
              <p className="text-base text-gray-700 leading-relaxed">
                {data.topAction.explanation}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2 border-purple-200">
              <div className="text-sm font-semibold text-gray-700">Accountable:</div>
              <span className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm font-medium">
                {data.topAction.accountable}
              </span>
              <div className="text-sm font-semibold text-gray-700 ml-2">Contributors:</div>
              {data.topAction.contributors.map((contributor, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
                  {contributor}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t-2 border-purple-200">
              <div className="text-sm font-semibold text-gray-700 mb-2">Success looks like:</div>
              <p className="text-base text-gray-700">{data.topAction.success}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Supporting Actions</h3>
            <div className="space-y-3">
              {data.supportingActions.map((action, idx) => (
                <div key={idx} className="flex items-start gap-3 text-base text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 mt-2"></span>
                  <span>{action}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Plays & Resources</h3>
            <div className="space-y-3">
              {data.plays.map((play, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate?.('labs')}
                  className={`flex items-start gap-3 text-base w-full text-left ${
                    play.type === 'lab'
                      ? 'text-purple-600 hover:text-purple-700'
                      : 'text-gray-600 hover:text-gray-700'
                  }`}
                >
                  {play.type === 'lab' ? (
                    <FileText className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  ) : (
                    <ExternalLink className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{play.type === 'lab' ? 'Lab: ' : 'Resource: '}{play.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderActionsSection = () => {
    if (selectedWorkstream) {
      return renderWorkstreamDetail();
    }
    return renderActionsLanding();
  };

  const renderProgressSection = () => (
    <div className="max-w-7xl">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">Progress</h2>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200 rounded-xl p-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-semibold">
                  Behind
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Starts vs Expected Capacity</h3>
              <p className="text-sm text-purple-600 font-medium mb-8">Workstream 1 • Improve Capacity Planning</p>

              <div className="mb-8">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Current Performance</div>
                <div className="text-6xl font-bold text-purple-600 mb-2">342</div>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-semibold">
                  +14 from baseline
                </div>
              </div>

              <div className="space-y-4 text-center">
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Baseline (Diagnostic)</div>
                  <div className="text-2xl font-semibold text-gray-900">328</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">High-Performing Target</div>
                  <div className="text-2xl font-semibold text-gray-900">385</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Remaining Gap</div>
                  <div className="text-2xl font-semibold text-gray-900">43</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Gap Closed</div>
                  <div className="text-2xl font-bold text-purple-600">24.5%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200 rounded-xl p-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-semibold">
                  Behind
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Clinical FTE / 100 Starts</h3>
              <p className="text-sm text-purple-600 font-medium mb-8">Workstream 2 • Optimize Staffing Model</p>

              <div className="mb-8">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Current Performance</div>
                <div className="text-6xl font-bold text-purple-600 mb-2">1.22</div>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-semibold">
                  -0.08 from baseline
                </div>
              </div>

              <div className="space-y-4 text-center">
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Baseline (Diagnostic)</div>
                  <div className="text-2xl font-semibold text-gray-900">1.30</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">High-Performing Target</div>
                  <div className="text-2xl font-semibold text-gray-900">0.95</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Remaining Gap</div>
                  <div className="text-2xl font-semibold text-gray-900">0.27</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Gap Closed</div>
                  <div className="text-2xl font-bold text-purple-600">22.9%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200 rounded-xl p-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-semibold">
                  Behind
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Clinical Throughput</h3>
              <p className="text-sm text-purple-600 font-medium mb-8">Workstream 3 • Increase Visit Efficiency</p>

              <div className="mb-8">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Current Performance</div>
                <div className="text-6xl font-bold text-purple-600 mb-2">1,230</div>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-semibold">
                  +50 from baseline
                </div>
              </div>

              <div className="space-y-4 text-center">
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Baseline (Diagnostic)</div>
                  <div className="text-2xl font-semibold text-gray-900">1,180</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">High-Performing Target</div>
                  <div className="text-2xl font-semibold text-gray-900">1,350</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Remaining Gap</div>
                  <div className="text-2xl font-semibold text-gray-900">120</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Gap Closed</div>
                  <div className="text-2xl font-bold text-purple-600">29.4%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200 rounded-xl p-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-semibold">
                  Behind
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Latent Starts Capacity</h3>
              <p className="text-sm text-purple-600 font-medium mb-8">Workstream 4 • Reduce Unused Capacity</p>

              <div className="mb-8">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Current Performance</div>
                <div className="text-6xl font-bold text-purple-600 mb-2">43</div>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-semibold">
                  -14 from baseline
                </div>
              </div>

              <div className="space-y-4 text-center">
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Baseline (Diagnostic)</div>
                  <div className="text-2xl font-semibold text-gray-900">57</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">High-Performing Target</div>
                  <div className="text-2xl font-semibold text-gray-900">0</div>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Remaining Gap</div>
                  <div className="text-2xl font-semibold text-gray-900">43</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Gap Closed</div>
                  <div className="text-2xl font-bold text-purple-600">24.5%</div>
                </div>
              </div>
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
        <Header activeView="capacity-optimisation" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-8">
            <div className="max-w-6xl mb-6">
              <button
                onClick={() => onNavigate?.('playbooks')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-base font-medium">Back to Playbooks</span>
              </button>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900 mb-2">Capacity Optimisation</h1>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-green-100 text-green-700">
                      Active
                    </span>
                    <span className="text-base text-gray-500">
                      Weekly tracking
                    </span>
                  </div>
                </div>
                <button
                  onClick={openChatWithSummary}
                  className="px-5 py-2.5 bg-purple-600 text-white rounded-lg text-base font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  {showChat ? 'Chat' : 'Ask OrthoAI'}
                </button>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-1.5 inline-flex gap-1">
                <button
                  onClick={() => {
                    setActiveSection('analysis');
                    setSelectedWorkstream(null);
                  }}
                  className={`px-6 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    activeSection === 'analysis'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Analysis
                </button>
                <button
                  onClick={() => {
                    setActiveSection('actions');
                    setSelectedWorkstream(null);
                  }}
                  className={`px-6 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    activeSection === 'actions'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Actions
                </button>
                <button
                  onClick={() => {
                    setActiveSection('progress');
                    setSelectedWorkstream(null);
                  }}
                  className={`px-6 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    activeSection === 'progress'
                      ? 'bg-purple-600 text-white'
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
                <Sparkles className="w-5 h-5 text-purple-600" />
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
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-purple-600" />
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
                        <div className="bg-purple-600 text-white rounded-lg p-4 max-w-[80%]">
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
                  placeholder="Ask about capacity optimization..."
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!userInput.trim()}
                  className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
