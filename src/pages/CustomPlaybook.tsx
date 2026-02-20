import { useState } from 'react';
import { ArrowLeft, Sparkles, Edit2, ChevronRight, Check, Search, TrendingUp, Users, Calendar, DollarSign, Activity, Clock } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface CustomPlaybookProps {
  onNavigate?: (page: string) => void;
}

type WizardStep = 1 | 2 | 3 | 4;

interface Metric {
  id: string;
  name: string;
  category: string;
  icon: any;
  description: string;
}

interface Workstream {
  id: string;
  name: string;
  accountable: string[];
  description: string;
}

export default function CustomPlaybook({ onNavigate }: CustomPlaybookProps) {
  const [wizardStep, setWizardStep] = useState<WizardStep>(1);
  const [playbookName, setPlaybookName] = useState('Custom Playbook');
  const [isEditingName, setIsEditingName] = useState(false);
  const [playbookGoal, setPlaybookGoal] = useState('');
  const [focusArea, setFocusArea] = useState('');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [metricSearch, setMetricSearch] = useState('');
  const [workstreams, setWorkstreams] = useState<Workstream[]>([]);
  const [currentWorkstream, setCurrentWorkstream] = useState({ name: '', accountable: [] as string[], description: '' });

  const availableMetrics: Metric[] = [
    { id: 'm1', name: 'Active Patient Volume', category: 'Growth', icon: Users, description: 'Number of active patients in the practice' },
    { id: 'm2', name: 'Appointment Fill Rate', category: 'Operations', icon: Calendar, description: 'Percentage of available appointment slots filled' },
    { id: 'm3', name: 'Cancellation Rate', category: 'Operations', icon: Calendar, description: 'Percentage of appointments cancelled' },
    { id: 'm4', name: 'Same-Day Appointments', category: 'Operations', icon: Clock, description: 'Number of same-day appointments booked' },
    { id: 'm5', name: 'New Patient Starts', category: 'Growth', icon: TrendingUp, description: 'Number of new patients starting treatment' },
    { id: 'm6', name: 'Case Acceptance Rate', category: 'Growth', icon: TrendingUp, description: 'Percentage of presented cases that are accepted' },
    { id: 'm7', name: 'Average Treatment Duration', category: 'Clinical', icon: Activity, description: 'Average length of treatment in months' },
    { id: 'm8', name: 'Revenue Per Patient', category: 'Financial', icon: DollarSign, description: 'Average revenue generated per active patient' },
    { id: 'm9', name: 'Collection Rate', category: 'Financial', icon: DollarSign, description: 'Percentage of billed amount successfully collected' },
    { id: 'm10', name: 'Patient Visit Frequency', category: 'Clinical', icon: Activity, description: 'Average visits per patient per month' },
  ];

  const focusAreas = [
    { id: 'growth', name: 'Patient Growth', description: 'Increase new patient acquisition and case acceptance' },
    { id: 'retention', name: 'Patient Retention', description: 'Reduce attrition and improve patient loyalty' },
    { id: 'scheduling', name: 'Scheduling Efficiency', description: 'Optimize appointment utilization and reduce gaps' },
    { id: 'clinical', name: 'Clinical Efficiency', description: 'Improve treatment timing and outcomes' },
    { id: 'financial', name: 'Financial Performance', description: 'Increase revenue and collection rates' },
    { id: 'operations', name: 'Operations', description: 'Streamline workflows and reduce administrative burden' },
  ];

  const roles = ['Front Desk', 'Treatment Coordinator', 'Doctor', 'Clinical Lead', 'Practice Manager', 'Marketing'];

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const handleNameEdit = () => {
    setIsEditingName(true);
  };

  const handleNameSave = () => {
    setIsEditingName(false);
  };

  const handleMetricToggle = (metricId: string) => {
    setSelectedMetrics(prev =>
      prev.includes(metricId)
        ? prev.filter(id => id !== metricId)
        : [...prev, metricId]
    );
  };

  const handleRoleToggle = (role: string) => {
    setCurrentWorkstream(prev => ({
      ...prev,
      accountable: prev.accountable.includes(role)
        ? prev.accountable.filter(r => r !== role)
        : [...prev.accountable, role]
    }));
  };

  const handleAddWorkstream = () => {
    if (currentWorkstream.name && currentWorkstream.accountable.length > 0) {
      setWorkstreams(prev => [...prev, { ...currentWorkstream, id: `ws-${Date.now()}` }]);
      setCurrentWorkstream({ name: '', accountable: [], description: '' });
    }
  };

  const filteredMetrics = availableMetrics.filter(metric =>
    metric.name.toLowerCase().includes(metricSearch.toLowerCase()) ||
    metric.category.toLowerCase().includes(metricSearch.toLowerCase())
  );

  const canProceedStep1 = focusArea && playbookGoal;
  const canProceedStep2 = selectedMetrics.length > 0;
  const canProceedStep3 = workstreams.length > 0;

  const renderStepIndicator = () => {
    const steps = [
      { number: 1, label: 'Define Goal', completed: wizardStep > 1 },
      { number: 2, label: 'Select Metrics', completed: wizardStep > 2 },
      { number: 3, label: 'Create Workstreams', completed: wizardStep > 3 },
      { number: 4, label: 'Setup Progress', completed: wizardStep > 4 },
    ];

    return (
      <div className="flex items-center justify-between max-w-3xl mx-auto mb-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <button
                onClick={() => setWizardStep(step.number as WizardStep)}
                disabled={step.number > wizardStep && !step.completed}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                  step.completed
                    ? 'bg-green-600 text-white'
                    : wizardStep === step.number
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-400'
                } ${step.number <= wizardStep || step.completed ? 'cursor-pointer hover:scale-110' : 'cursor-not-allowed'}`}
              >
                {step.completed ? <Check className="w-5 h-5" /> : step.number}
              </button>
              <span className={`text-xs mt-2 font-medium ${
                wizardStep === step.number ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`h-0.5 flex-1 mx-2 ${
                step.completed ? 'bg-green-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderStep1 = () => (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start gap-3 mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              Let's start by defining what you want to achieve. Choose a focus area, then describe your specific goal.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              What area do you want to focus on?
            </label>
            <div className="grid grid-cols-2 gap-3">
              {focusAreas.map(area => (
                <button
                  key={area.id}
                  onClick={() => setFocusArea(area.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    focusArea === area.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="font-medium text-gray-900 mb-1">{area.name}</div>
                  <div className="text-xs text-gray-600">{area.description}</div>
                </button>
              ))}
            </div>
          </div>

          {focusArea && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Describe your specific goal
              </label>
              <textarea
                value={playbookGoal}
                onChange={(e) => setPlaybookGoal(e.target.value)}
                placeholder="Example: Reduce scheduling gaps by improving same-day appointment fill rates and reducing cancellations by 20%"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                A good goal is specific, measurable, and can be tracked with existing metrics.
              </p>
            </div>
          )}

          {canProceedStep1 && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-green-900 mb-1">Goal Defined</div>
                  <div className="text-sm text-green-700">{playbookGoal}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start gap-3 mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              Select the metrics that will help you track progress toward your goal. You can choose multiple metrics.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={metricSearch}
              onChange={(e) => setMetricSearch(e.target.value)}
              placeholder="Search metrics..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
            {filteredMetrics.map(metric => {
              const Icon = metric.icon;
              const isSelected = selectedMetrics.includes(metric.id);
              return (
                <button
                  key={metric.id}
                  onClick={() => handleMetricToggle(metric.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="font-medium text-gray-900 text-sm">{metric.name}</div>
                        {isSelected && <Check className="w-4 h-4 text-blue-600 flex-shrink-0" />}
                      </div>
                      <div className="text-xs text-gray-600 mb-1">{metric.description}</div>
                      <div className="text-xs text-blue-600 font-medium">{metric.category}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {selectedMetrics.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-5 h-5 text-green-600" />
                <div className="text-sm font-medium text-green-900">
                  {selectedMetrics.length} {selectedMetrics.length === 1 ? 'metric' : 'metrics'} selected
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedMetrics.map(id => {
                  const metric = availableMetrics.find(m => m.id === id);
                  return metric ? (
                    <span key={id} className="px-2 py-1 bg-white border border-green-300 rounded-lg text-xs text-gray-700">
                      {metric.name}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start gap-3 mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              Create workstreams — specific action areas with clear accountability. Each workstream should have a name, assigned roles, and a description.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {workstreams.length > 0 && (
            <div className="space-y-3">
              <div className="text-sm font-semibold text-gray-900">Your Workstreams</div>
              {workstreams.map((ws, index) => (
                <div key={ws.id} className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">{ws.name}</div>
                      <div className="text-sm text-gray-600 mb-2">{ws.description}</div>
                      <div className="flex flex-wrap gap-1">
                        {ws.accountable.map(role => (
                          <span key={role} className="px-2 py-0.5 bg-white border border-green-300 rounded text-xs text-gray-700">
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 space-y-4">
            <div className="text-sm font-semibold text-gray-900">
              {workstreams.length === 0 ? 'Create Your First Workstream' : 'Add Another Workstream'}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Workstream Name</label>
              <input
                type="text"
                value={currentWorkstream.name}
                onChange={(e) => setCurrentWorkstream(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Reduce No-Shows, Improve Same-Day Fill Rate"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Who's Accountable?</label>
              <div className="flex flex-wrap gap-2">
                {roles.map(role => (
                  <button
                    key={role}
                    onClick={() => handleRoleToggle(role)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      currentWorkstream.accountable.includes(role)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
              <textarea
                value={currentWorkstream.description}
                onChange={(e) => setCurrentWorkstream(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Briefly describe the actions this workstream will take..."
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <button
              onClick={handleAddWorkstream}
              disabled={!currentWorkstream.name || currentWorkstream.accountable.length === 0}
              className="w-full py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Workstream
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start gap-3 mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              Define how you'll track progress. Set your tracking cadence and review schedule.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Tracking Cadence
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Weekly', 'Bi-weekly', 'Monthly'].map(cadence => (
                <button
                  key={cadence}
                  className="p-4 rounded-xl border-2 border-blue-500 bg-blue-50 text-center font-medium text-gray-900"
                >
                  {cadence}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Weekly tracking is recommended (currently selected)
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <Check className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Playbook Ready</h3>
            <p className="text-sm text-gray-600 mb-4">
              Your custom playbook is configured and ready to activate.
            </p>
            <button className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors">
              Activate Playbook
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderWizardContent = () => {
    switch (wizardStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  const handleNext = () => {
    if (wizardStep < 4) {
      setWizardStep((wizardStep + 1) as WizardStep);
    }
  };

  const handleBack = () => {
    if (wizardStep > 1) {
      setWizardStep((wizardStep - 1) as WizardStep);
    }
  };

  const canProceed = () => {
    switch (wizardStep) {
      case 1:
        return canProceedStep1;
      case 2:
        return canProceedStep2;
      case 3:
        return canProceedStep3;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Playbooks" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="custom-playbook" onViewChange={handleViewChange} />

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
                <div className="flex-1">
                  {isEditingName ? (
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="text"
                        value={playbookName}
                        onChange={(e) => setPlaybookName(e.target.value)}
                        onBlur={handleNameSave}
                        onKeyPress={(e) => e.key === 'Enter' && handleNameSave()}
                        className="text-3xl font-semibold text-gray-900 border-b-2 border-blue-500 focus:outline-none bg-transparent"
                        autoFocus
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-semibold text-gray-900">{playbookName}</h1>
                      <button
                        onClick={handleNameEdit}
                        className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      Draft
                    </span>
                    <span className="text-sm text-gray-500">
                      In creation
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-1.5 inline-flex gap-1 opacity-50 pointer-events-none">
                <button
                  className="px-6 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white"
                >
                  Analysis
                </button>
                <button
                  className="px-6 py-2.5 rounded-lg text-sm font-medium text-gray-600"
                >
                  Actions
                </button>
                <button
                  className="px-6 py-2.5 rounded-lg text-sm font-medium text-gray-600"
                >
                  Progress
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Complete the setup wizard to populate these sections
              </p>
            </div>

            <div className="pt-8">
              {renderStepIndicator()}
              {renderWizardContent()}

              <div className="flex items-center justify-between max-w-4xl mx-auto mt-6">
                <button
                  onClick={handleBack}
                  disabled={wizardStep === 1}
                  className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Back
                </button>
                <div className="text-sm text-gray-600">
                  Step {wizardStep} of 4
                </div>
                <button
                  onClick={handleNext}
                  disabled={!canProceed() || wizardStep === 4}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {wizardStep === 4 ? 'Complete' : 'Next'}
                  {wizardStep < 4 && <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
