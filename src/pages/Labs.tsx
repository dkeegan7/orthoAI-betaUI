import { useState } from 'react';
import { FileText, Upload, Sparkles, Settings, Filter, Search, Link, Copy, ExternalLink, ChevronRight, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface LabsProps {
  onNavigate?: (page: string) => void;
}

type LabSection = 'create' | 'review' | 'library';
type ResourceType = 'script' | 'sop' | 'communication' | 'process';
type ReviewStatus = 'not-reviewed' | 'reviewed' | 'updated';

interface Artifact {
  id: string;
  name: string;
  type: ResourceType;
  status: ReviewStatus;
  lastModified: string;
  linkedPlaybooks?: string[];
}

export default function Labs({ onNavigate }: LabsProps) {
  const [activeSection, setActiveSection] = useState<LabSection>('create');
  const [showSettings, setShowSettings] = useState(false);
  const [showCreateWorkspace, setShowCreateWorkspace] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'chat') {
      onNavigate?.('chat');
    }
  };

  const mockArtifacts: Artifact[] = [
    {
      id: '1',
      name: 'New Patient Welcome Call Script',
      type: 'script',
      status: 'reviewed',
      lastModified: '2 hours ago',
      linkedPlaybooks: ['Funnel Optimisation']
    },
    {
      id: '2',
      name: 'Treatment Consultation SOP',
      type: 'sop',
      status: 'updated',
      lastModified: '1 day ago',
      linkedPlaybooks: ['Treatment Efficiency']
    },
    {
      id: '3',
      name: 'Insurance Verification Checklist',
      type: 'sop',
      status: 'not-reviewed',
      lastModified: '3 days ago'
    },
    {
      id: '4',
      name: 'Post-Treatment Care Instructions',
      type: 'communication',
      status: 'reviewed',
      lastModified: '5 days ago',
      linkedPlaybooks: ['Care Model Design']
    }
  ];

  const getStatusBadge = (status: ReviewStatus) => {
    const configs = {
      'not-reviewed': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Clock, label: 'Not Reviewed' },
      'reviewed': { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle, label: 'Reviewed' },
      'updated': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle, label: 'Updated' }
    };
    const config = configs[status];
    const Icon = config.icon;
    return (
      <span className={`${config.bg} ${config.text} px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </span>
    );
  };

  const getTypeLabel = (type: ResourceType) => {
    const labels = {
      'script': 'Script',
      'sop': 'SOP',
      'communication': 'Communication',
      'process': 'Process'
    };
    return labels[type];
  };

  const renderCreateWorkspace = () => (
    <div className="flex gap-6 h-[calc(100vh-16rem)]">
      <div className="flex-1 bg-white border-2 border-gray-200 rounded-xl flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Create New Resource</h2>
              <p className="text-sm text-gray-600 mt-1">Chat with AI to create operational resources</p>
            </div>
            <button
              onClick={() => setShowCreateWorkspace(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-xl p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    What would you like to create or improve for your practice?
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    I can help you generate scripts, SOPs, checklists, patient communications, or any operational resource you need. Just describe what you're looking for, and I'll guide you through the process.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-3 font-medium">Need inspiration? Try one of these:</p>
                <div className="space-y-2">
                  <button className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-sm text-gray-700">
                    "Create a new patient welcome call script"
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-sm text-gray-700">
                    "Generate an SOP for treatment consultations"
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-sm text-gray-700">
                    "Write post-treatment care instructions for patients"
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Describe what you'd like to create..."
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
              />
              <button className="px-8 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Create
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCreate = () => {
    if (showCreateWorkspace) {
      return renderCreateWorkspace();
    }

    return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold text-gray-900 mb-3">
          What would you like to do right now?
        </h2>
        <p className="text-gray-600">
          Create and refine operational resources with AI
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          onClick={() => setShowCreateWorkspace(true)}
          className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-purple-300 hover:shadow-lg transition-all group text-left"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <FileText className="w-7 h-7 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Create a New Resource
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Generate scripts, SOPs, and workflows for practice operations
          </p>
          <div className="flex items-center gap-2 text-purple-600 text-sm font-medium">
            Start creating
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        <button
          className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-purple-300 hover:shadow-lg transition-all group text-left"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Upload className="w-7 h-7 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Improve an Existing Resource
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Upload a document for AI assessment and improvement
          </p>
          <div className="flex items-center gap-2 text-blue-600 text-sm font-medium">
            Upload file
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        <button
          onClick={() => setShowAIChat(true)}
          className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-purple-300 hover:shadow-lg transition-all group text-left"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Sparkles className="w-7 h-7 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Explore with AI
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Prototype ideas or ask operational questions before formalizing
          </p>
          <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
            Start exploring
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>

      {showAIChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full h-[80vh] flex flex-col">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Explore with AI</h2>
                <p className="text-sm text-gray-600 mt-1">Prototype and refine ideas before creating formal resources</p>
              </div>
              <button
                onClick={() => setShowAIChat(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-purple-900 leading-relaxed">
                    This is your AI workspace. Ask questions, explore ideas, or draft content. When you're ready to formalize something, I'll help you create a proper resource.
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask a question or describe what you'd like to explore..."
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    );
  };

  const renderReview = () => (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Review</h2>
        <p className="text-gray-600">
          Assess and improve your uploaded or generated materials
        </p>
      </div>

      <div className="space-y-3">
        {mockArtifacts.map((artifact) => (
          <div
            key={artifact.id}
            className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-base font-semibold text-gray-900">
                    {artifact.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {getTypeLabel(artifact.type)}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Last modified {artifact.lastModified}</span>
                  {artifact.linkedPlaybooks && artifact.linkedPlaybooks.length > 0 && (
                    <div className="flex items-center gap-1">
                      <Link className="w-3.5 h-3.5" />
                      <span>{artifact.linkedPlaybooks.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3 ml-4">
                {getStatusBadge(artifact.status)}
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                  View Review
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mockArtifacts.length === 0 && (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No resources to review</h3>
          <p className="text-gray-600 mb-6">
            Create or upload resources to get started
          </p>
          <button
            onClick={() => setActiveSection('create')}
            className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
          >
            Go to Create
          </button>
        </div>
      )}
    </div>
  );

  const renderLibrary = () => (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Library</h2>
          <p className="text-gray-600">
            Browse and reuse your operational resources
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search resources..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockArtifacts.map((artifact) => (
          <div
            key={artifact.id}
            className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-purple-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                {getTypeLabel(artifact.type)}
              </span>
              <button className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-gray-100 rounded transition-all">
                <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>

            <h3 className="text-base font-semibold text-gray-900 mb-2 leading-snug">
              {artifact.name}
            </h3>

            <div className="text-xs text-gray-600 mb-4">
              Modified {artifact.lastModified}
            </div>

            {artifact.linkedPlaybooks && artifact.linkedPlaybooks.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <Link className="w-3 h-3" />
                  <span>{artifact.linkedPlaybooks.join(', ')}</span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
              <button className="flex-1 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5">
                <ExternalLink className="w-3 h-3" />
                Open
              </button>
              <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                <Copy className="w-3 h-3" />
              </button>
              <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                <Link className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Labs" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="labs" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-4xl font-semibold text-gray-900 mb-3">Labs</h1>
                <p className="text-lg text-gray-600">
                  Create and refine operational resources with AI
                </p>
              </div>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                title="Settings"
              >
                <Settings className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-1.5 inline-flex gap-1 mb-12">
              <button
                onClick={() => setActiveSection('create')}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === 'create'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Create
              </button>
              <button
                onClick={() => setActiveSection('review')}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === 'review'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Review
              </button>
              <button
                onClick={() => setActiveSection('library')}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === 'library'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Library
              </button>
            </div>

            {activeSection === 'create' && renderCreate()}
            {activeSection === 'review' && renderReview()}
            {activeSection === 'library' && renderLibrary()}
          </div>
        </main>
      </div>

      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Context Packs & Settings</h2>
              <p className="text-sm text-gray-600 mt-1">Configure AI behavior and knowledge sources</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span className="font-medium text-gray-900">Consulting Best Practices</span>
                </div>
                <p className="text-sm text-gray-700 ml-8">
                  Active for all generations
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span className="font-medium text-gray-900">OrthoAI Guidelines</span>
                </div>
                <p className="text-sm text-gray-700 ml-8">
                  Active for all generations
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-gray-900">Practice Profile</span>
                </div>
                <p className="text-sm text-gray-700 ml-8">
                  Automatically applied based on your practice data
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Settings className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-900">Custom Context Packs</span>
                </div>
                <p className="text-sm text-gray-700 ml-8">
                  Add your own templates and guidelines (coming soon)
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setShowSettings(false)}
                className="w-full px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
