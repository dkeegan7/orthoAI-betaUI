import { Send, ChevronDown, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface AssistantSidebarProps {
  variant?: 'default' | 'explore' | 'goals' | 'simulation' | 'playbooks';
  goal?: string;
  dynamicMessage?: string;
}

export default function AssistantSidebar({ variant = 'default', goal = "Contract Fee", dynamicMessage = '' }: AssistantSidebarProps) {
  const [message, setMessage] = useState('');

  if (variant === 'goals') {
    return (
      <div className="w-[380px] bg-white border-l border-gray-200 h-screen flex flex-col">
        <div className="px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 text-lg">OrthoAI Assistant</h2>
              <p className="text-sm text-purple-600 font-medium">Goal Tracking</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="bg-purple-50 rounded-2xl p-6 mb-6">
            <p className="text-purple-700 leading-relaxed">
              Your goals are being tracked based on current performance and recent trends. Click on any metric to explore the underlying drivers in detail.
            </p>
          </div>

          <div>
            <h3 className="text-gray-900 font-medium mb-4">Quick actions:</h3>
            <div className="space-y-3">
              <button className="w-full px-5 py-3 bg-white border border-purple-200 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors font-medium text-center">
                Update Goals
              </button>
              <button className="w-full px-5 py-3 bg-white border border-purple-200 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors font-medium text-center">
                View Historical Progress
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 border-t border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about your goals"
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-gray-400"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'simulation') {
    return (
      <div className="w-[380px] bg-white border-l border-gray-200 h-screen flex flex-col">
        <div className="px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 text-lg">OrthoAI Assistant</h2>
              <p className="text-sm text-purple-600 font-medium">Simulation Analysis</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="bg-purple-50 rounded-2xl p-6 mb-6">
            <p className="text-purple-700 leading-relaxed">
              {dynamicMessage || 'Adjust the input variables to see how they impact your projected outcomes. The simulation will update in real-time.'}
            </p>
          </div>

          <div>
            <h3 className="text-gray-900 font-medium mb-4">Quick actions:</h3>
            <div className="space-y-3">
              <button className="w-full px-5 py-3 bg-white border border-purple-200 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors font-medium text-center">
                Export Scenario
              </button>
              <button className="w-full px-5 py-3 bg-white border border-purple-200 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors font-medium text-center">
                Compare to Goals
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 border-t border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about this simulation"
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-gray-400"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'explore') {
    return (
      <div className="w-[380px] bg-white border-l border-gray-200 h-screen flex flex-col">
        <div className="px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 text-lg">OrthoAI Assistant</h2>
              <p className="text-sm text-purple-600 font-medium">Practice Intelligence</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-left flex items-center justify-between hover:bg-gray-50 transition-colors">
              <span className="text-gray-700">Initial lead capture stagnating</span>
              <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </button>
            <button className="w-11 h-11 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors flex-shrink-0">
              <Plus className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="bg-purple-50 rounded-2xl p-6 mb-6">
            <p className="text-purple-700 leading-relaxed">
              Here's something worth a look: Initial lead capture stagnating. The ratio of Exams (144) to New Patient Adds (200) sits at 72%, which is well below the 90% benchmark.
            </p>
          </div>

          <div>
            <h3 className="text-gray-900 font-medium mb-4">Recommended actions:</h3>
            <div className="space-y-3">
              <button className="w-full px-5 py-3 bg-white border border-purple-200 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors font-medium text-center">
                Manage Funnel
              </button>
              <button className="w-full px-5 py-3 bg-white border border-purple-200 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors font-medium text-center">
                Compare to Targets
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 border-t border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything"
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-gray-400"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'playbooks') {
    return (
      <div className="w-[380px] bg-white border-l border-gray-200 h-screen flex flex-col">
        <div className="px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 text-lg">OrthoAI Assistant</h2>
              <p className="text-sm text-purple-600 font-medium">Playbook Support</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
        </div>

        <div className="px-6 py-5 border-t border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything"
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-gray-400"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[380px] bg-white border-l border-gray-200 h-screen flex flex-col">
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-900 text-base">OrthoAI Assistant</h2>
            <p className="text-xs text-purple-600 font-medium">Practice Intelligence</p>
          </div>
        </div>

        <div className="relative">
          <button className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-left flex items-center justify-between hover:bg-gray-50 transition-colors">
            <span className="text-gray-700 font-medium">Goal: <span className="text-gray-900">{goal}</span></span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
          <button className="w-full px-4 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
            Let's explore {goal}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2.5">Here's what I suggest:</h3>
            <div className="space-y-1.5">
              <button className="w-full text-left px-3.5 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-lg transition-colors font-medium">
                Full target comparison
              </button>
              <button className="w-full text-left px-3.5 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-lg transition-colors font-medium">
                Model simulation
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-5 border-t border-gray-200">
        <div className="relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask anything"
            className="w-full px-4 py-3 pr-11 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-gray-400"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
