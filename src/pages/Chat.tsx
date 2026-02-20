import { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

const PROMPT_SUGGESTIONS = [
  "How is our funnel performing this week?",
  "Give me an update on our active playbooks.",
  "How many starts do we have this month?",
  "What is our projected production for the year?"
];

interface ChatProps {
  onNavigate?: (view: string) => void;
}

export default function Chat({ onNavigate }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleViewChange = (view: string) => {
    if (view === 'dashboard-v1') {
      onNavigate?.('Dashboard');
    } else if (view === 'dashboard-multiple') {
      onNavigate?.('multiple-insights');
    } else if (view === 'explore') {
      onNavigate?.('explore');
    } else if (view === 'goals') {
      onNavigate?.('goals');
    }
  };

  const classifyAndRoute = (text: string) => {
    const lowerText = text.toLowerCase();

    if (lowerText.includes('funnel') || lowerText.includes('lead')) {
      return { view: 'dashboard', message: 'Routing to funnel performance view...' };
    } else if (lowerText.includes('playbook') || lowerText.includes('initiative')) {
      return { view: 'dashboard', message: 'Opening active playbooks overview...' };
    } else if (lowerText.includes('start') || lowerText.includes('patient')) {
      return { view: 'dashboard', message: 'Loading patient starts analysis...' };
    } else if (lowerText.includes('production') || lowerText.includes('projected') || lowerText.includes('revenue')) {
      return { view: 'dashboard', message: 'Navigating to production forecast...' };
    } else if (lowerText.includes('focus') || lowerText.includes('priority')) {
      return { view: 'dashboard', message: 'Analyzing priority areas...' };
    }

    return { view: 'dashboard', message: 'Routing to main dashboard...' };
  };

  const handleSubmit = (text: string) => {
    if (!text.trim() || isProcessing) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    const { view, message } = classifyAndRoute(text);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: message,
        sender: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsProcessing(false);

      setTimeout(() => {
        if (onNavigate) {
          onNavigate(view);
        }
      }, 800);
    }, 600);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(input);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage="Chat" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeView="chat" onViewChange={handleViewChange} />

        <main className="flex-1 overflow-y-auto flex items-center justify-center">
          <div className="w-full max-w-3xl px-8 py-12">
            <div className="flex flex-col h-full">
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-2xl font-semibold text-gray-900 mb-2">How can I help you today?</h1>
                  <p className="text-gray-500 text-center max-w-md">
                    Ask me anything about your practice performance, insights, or analytics.
                  </p>
                </div>
              ) : (
                <div className="flex-1 mb-8 space-y-6">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                          message.sender === 'user'
                            ? 'bg-purple-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-900'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      </div>
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 rounded-2xl px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {messages.length === 0 && (
                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-700 mb-3">Suggested prompts:</p>
                  <div className="flex flex-wrap gap-2">
                    {PROMPT_SUGGESTIONS.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors text-left"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="What would you like to explore today?"
                  disabled={isProcessing}
                  className="w-full px-5 py-4 pr-14 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-gray-400 bg-white disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
                <button
                  onClick={() => handleSubmit(input)}
                  disabled={!input.trim() || isProcessing}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-purple-600 text-white rounded-lg flex items-center justify-center hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
