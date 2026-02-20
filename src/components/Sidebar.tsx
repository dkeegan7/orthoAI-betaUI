import { Home, BarChart3, Target, Briefcase, Lightbulb, FlaskConical, Wrench, FileText, Activity, Database, Puzzle, Users, Settings, TrendingUp, BookOpen, Map, Beaker, HeartPulse } from 'lucide-react';

interface SidebarProps {
  activePage?: string;
  onNavigate?: (page: string) => void;
}

export default function Sidebar({ activePage = 'Dashboard', onNavigate }: SidebarProps) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">O</span>
          </div>
          <span className="font-semibold text-gray-800">OrthoAI Consult</span>
        </div>
        <div className="mt-2 text-xs text-purple-600 font-medium">PRACTICE INTELLIGENCE</div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          <NavItem icon={HeartPulse} label="Practice Health" active={activePage === 'Practice Health'} onClick={() => onNavigate?.('practice-health')} />
          <NavItem icon={Home} label="Dashboard" active={activePage === 'Dashboard'} onClick={() => onNavigate?.('Dashboard')} />
          <NavItem icon={BarChart3} label="Scorecard" active={activePage === 'Scorecard'} onClick={() => onNavigate?.('Scorecard')} />
          <NavItem icon={Map} label="Journeys" active={activePage === 'Journeys'} onClick={() => onNavigate?.('journeys')} />
          <NavItem icon={BookOpen} label="Playbooks" active={activePage === 'Playbooks'} onClick={() => onNavigate?.('playbooks')} />
        </div>

        <div className="mt-6 px-3">
          <div className="text-xs font-semibold text-gray-500 px-3 mb-2">RESOURCES</div>
          <div className="space-y-1">
            <NavItem icon={Lightbulb} label="Insights" />
            <NavItem icon={Beaker} label="Labs" active={activePage === 'Labs'} onClick={() => onNavigate?.('labs')} />
            <NavItem icon={Wrench} label="Tools" active={activePage === 'Tools'} onClick={() => onNavigate?.('tools')} />
            <NavItem icon={FileText} label="Reports" />
            <NavItem icon={Activity} label="Activity" />
          </div>
        </div>

        <div className="mt-6 px-3">
          <div className="text-xs font-semibold text-gray-500 px-3 mb-2">ADMIN</div>
          <div className="space-y-1">
            <NavItem icon={Database} label="Data" />
            <NavItem icon={Puzzle} label="Integrations" />
            <NavItem icon={Users} label="Team" />
            <NavItem icon={Settings} label="Settings" />
          </div>
        </div>

        <div className="mt-6 px-3">
          <div className="text-xs font-semibold text-gray-500 px-3 mb-2 flex items-center gap-1">
            ENTERPRISE
            <span className="text-gray-400">🔒</span>
          </div>
          <div className="space-y-1">
            <NavItem icon={TrendingUp} label="Analytics" />
          </div>
        </div>
      </nav>
    </div>
  );
}

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
        active
          ? 'bg-purple-50 text-purple-700 font-medium'
          : 'text-gray-700 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}
