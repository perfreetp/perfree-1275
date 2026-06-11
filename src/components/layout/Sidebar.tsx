import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  ClipboardList,
  PhoneCall,
  BookOpen,
  FileCheck,
  BarChart3,
  Train,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const menuItems = [
  { path: '/dashboard', label: '工单总览', icon: LayoutDashboard },
  { path: '/channels', label: '渠道接入', icon: Inbox },
  { path: '/tickets', label: '工单处理', icon: ClipboardList },
  { path: '/callback', label: '旅客回访', icon: PhoneCall },
  { path: '/standards', label: '服务标准', icon: BookOpen },
  { path: '/rectification', label: '整改跟踪', icon: FileCheck },
  { path: '/analysis', label: '质量分析', icon: BarChart3 },
];

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-primary-800 text-white transition-all duration-300 z-30 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center h-16 px-4 border-b border-primary-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Train className="w-5 h-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <span className="font-semibold text-lg whitespace-nowrap">旅客服务质量系统</span>
          )}
        </div>
      </div>

      <nav className="py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mx-2 my-1 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-700 text-white shadow-md'
                    : 'text-primary-200 hover:bg-primary-700/50 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <button
        onClick={toggleSidebar}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary-700 hover:bg-primary-600 flex items-center justify-center transition-colors"
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </aside>
  );
};

export default Sidebar;
