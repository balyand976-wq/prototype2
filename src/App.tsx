import React, { useState } from 'react';
import { 
  Shield, 
  BarChart3, 
  Users, 
  BookOpen, 
  Image as ImageIcon, 
  FileText, 
  Settings,
  Menu,
  ChevronDown,
  Megaphone,
  GraduationCap,
  Mail,
  TrendingUp,
  User
} from 'lucide-react';
import AICampaignInsights from './components/AICampaignInsights';

const App: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const stats = [
    {
      icon: Megaphone,
      value: '0',
      label: 'Live Campaigns',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      iconBg: 'bg-blue-100'
    },
    {
      icon: Users,
      value: '0',
      label: 'Active Users',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      iconBg: 'bg-emerald-100'
    },
    {
      icon: GraduationCap,
      value: '98',
      label: 'Training Modules',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      iconBg: 'bg-purple-100'
    },
    {
      icon: Mail,
      value: '453',
      label: 'Phishing Material',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      iconBg: 'bg-orange-100'
    }
  ];

  const sidebarItems = [
    {
      section: 'MANAGE',
      items: [
        { icon: BarChart3, label: 'Dashboard', active: true },
        { icon: Users, label: 'Users' }
      ]
    },
    {
      section: 'PHISHING SIMULATOR',
      items: [
        { icon: Shield, label: 'Campaigns', hasDropdown: true }
      ]
    },
    {
      section: 'AWARENESS SPACE',
      items: [
        { icon: BookOpen, label: 'Training Modules' },
        { icon: ImageIcon, label: 'Posters' }
      ]
    },
    {
      section: 'PHISHING REPORTER',
      items: [
        { icon: FileText, label: 'Reports' }
      ]
    },
    {
      section: 'SETTINGS',
      items: [
        { icon: Settings, label: 'System Settings' }
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-gradient-to-b from-slate-800 to-slate-900 text-white transition-all duration-300 ease-in-out shadow-xl`}>
        {/* Logo */}
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <span className="text-lg font-bold text-white">phish defense.</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4 space-y-6">
          {sidebarItems.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {!sidebarCollapsed && (
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  {section.section}
                </h3>
              )}
              <nav className="space-y-1">
                {section.items.map((item, itemIndex) => (
                  <a
                    key={itemIndex}
                    href="#"
                    className={`flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-200 group ${
                      item.active
                        ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/25'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.hasDropdown && (
                          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-200" />
                        )}
                      </>
                    )}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <nav className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                  <a href="#" className="hover:text-gray-700 transition-colors duration-200">Home</a>
                  <span>/</span>
                  <span className="text-gray-900">Dashboard</span>
                </nav>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Greeting */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Greetings again, Hardik</h2>
            <p className="text-gray-600">Here's your security overview for today</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`${stat.bgColor} rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-900 mb-1 group-hover:scale-105 transition-transform duration-200">
                      {stat.value}
                    </p>
                    <p className="text-gray-600 font-medium">{stat.label}</p>
                  </div>
                  <div className={`${stat.iconBg} p-3 rounded-xl shadow-sm`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Organization Risk Score */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Organization Risk Score</h3>
                <TrendingUp className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-center h-48 text-gray-500">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">No report to show</p>
                </div>
              </div>
            </div>

            {/* AI Campaign Insights */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <AICampaignInsights />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;