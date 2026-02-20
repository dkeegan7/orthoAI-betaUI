import { HelpCircle, Search, Bell, Sun, User } from 'lucide-react';

interface HeaderProps {
  activeView?: string;
  onViewChange?: (view: string) => void;
}

export default function Header({ activeView = 'dashboard-v1', onViewChange }: HeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-3.5">
      <div className="flex items-center justify-center relative">
        <div className="bg-gray-50 shadow-sm rounded-full p-1 border border-gray-200">
          <button
            onClick={() => onViewChange?.('dashboard-v1')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              activeView === 'dashboard-v1'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Dashboard View
          </button>
          <button
            onClick={() => onViewChange?.('dashboard-multiple')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              activeView === 'dashboard-multiple'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Insights View
          </button>
          <button
            onClick={() => onViewChange?.('chat')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              activeView === 'chat'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Chat View
          </button>
          <button
            onClick={() => onViewChange?.('explore')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              activeView === 'explore'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Explore View
          </button>
          <button
            onClick={() => onViewChange?.('goals')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              activeView === 'goals'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Goals View
          </button>
        </div>

        <div className="absolute right-0 flex items-center gap-3">
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <HelpCircle className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <Search className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <Sun className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-1.5 bg-gray-300 rounded-full">
            <User className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
