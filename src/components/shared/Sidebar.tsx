'use client';

import {
  LayoutDashboard,
  Radio,
  Bell,
  Grid3X3,
  Settings,
  Printer,
  FileText,
  HelpCircle,
  BarChart3,
  MapPin,
  Vote,
  ChevronRight,
  User,
} from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'News Monitor', icon: Radio, active: true, expandable: true },
  { label: 'Notifications', icon: Bell },
  { label: 'Widget Management', icon: Grid3X3, expandable: true },
  { label: 'Category Management', icon: Settings, expandable: true },
  { label: 'Print Automation List', icon: Printer },
  { label: 'Budget 2024', icon: FileText },
  { label: 'Daily Quiz', icon: HelpCircle },
  { label: 'Interactive Poll', icon: BarChart3 },
  { label: 'Local UGC - Reporter', icon: MapPin },
  { label: 'Election', icon: Vote, expandable: true },
  { label: 'Management', icon: Settings, expandable: true },
];

export default function Sidebar() {
  return (
    <aside className="w-56 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
      {/* Brand */}
      <div className="px-4 py-4 border-b border-gray-200">
        <div className="text-lg font-bold text-gray-900">OneCms</div>
        <div className="text-xs text-gray-500 mt-0.5">दैनिक भास्कर</div>
      </div>

      {/* User Avatar */}
      <div className="flex justify-center py-5">
        <div className="w-16 h-16 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
          <User className="w-7 h-7 text-gray-400" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors mb-0.5 ${
                item.active
                  ? 'bg-orange-50 text-orange-600 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${item.active ? 'text-orange-500' : 'text-gray-400'}`} />
              <span className="flex-1 text-left leading-tight">{item.label}</span>
              {item.expandable && (
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${item.active ? 'text-orange-400' : 'text-gray-300'}`} />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
