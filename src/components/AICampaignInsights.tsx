import React, { useState } from 'react';
import { 
  Bot, 
  Calendar, 
  Users, 
  Mail, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Lightbulb,
  Target,
  Shield,
  Eye,
  Play,
  Pause,
  BarChart3
} from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'upcoming';
  date: string;
  users: number;
  clickRate: number;
  reportRate: number;
}

const AICampaignInsights: React.FC = () => {
  const [activeView, setActiveView] = useState<'current' | 'history' | 'tips'>('current');

  // Simple dummy data
  const campaigns: Campaign[] = [
    {
      id: '1',
      name: 'Holiday Security Test',
      status: 'running',
      date: 'Jan 15, 2024',
      users: 250,
      clickRate: 12,
      reportRate: 68
    },
    {
      id: '2',
      name: 'New Employee Training',
      status: 'completed',
      date: 'Dec 1, 2023',
      users: 45,
      clickRate: 8,
      reportRate: 78
    },
    {
      id: '3',
      name: 'Quarterly Security Check',
      status: 'upcoming',
      date: 'Feb 1, 2024',
      users: 300,
      clickRate: 0,
      reportRate: 0
    }
  ];

  const tips = [
    {
      icon: Target,
      title: 'Start with High-Risk Teams',
      description: 'Test Finance and HR teams first - they handle sensitive data daily.'
    },
    {
      icon: Clock,
      title: 'Best Time to Send',
      description: 'Tuesday to Thursday, 10 AM - 2 PM gets the highest response rates.'
    },
    {
      icon: Eye,
      title: 'Watch for Patterns',
      description: 'Track which email types fool people most to improve training.'
    },
    {
      icon: Shield,
      title: 'Follow Up Quickly',
      description: 'Train users immediately after they click - learning sticks better.'
    }
  ];

  const getStatusInfo = (status: Campaign['status']) => {
    switch (status) {
      case 'running':
        return { color: 'text-green-600', bg: 'bg-green-50', icon: Play, label: 'Running Now' };
      case 'completed':
        return { color: 'text-blue-600', bg: 'bg-blue-50', icon: CheckCircle, label: 'Completed' };
      case 'upcoming':
        return { color: 'text-orange-600', bg: 'bg-orange-50', icon: Clock, label: 'Upcoming' };
    }
  };

  const renderCurrentCampaigns = () => {
    const runningCampaigns = campaigns.filter(c => c.status === 'running');
    
    if (runningCampaigns.length === 0) {
      return (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Pause className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">No Active Campaigns</h4>
          <p className="text-gray-600 mb-6">Start your first phishing simulation to test your team's security awareness.</p>
          <button className="px-6 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors">
            Create Campaign
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-4 rounded-lg border border-teal-100">
          <div className="flex items-center space-x-2 mb-2">
            <Bot className="w-5 h-5 text-teal-600" />
            <span className="font-medium text-teal-800">AI Insight</span>
          </div>
          <p className="text-sm text-gray-700">
            Your team is getting better! Click rates dropped 15% since last month. 
            Keep running regular tests to maintain awareness.
          </p>
        </div>

        {runningCampaigns.map((campaign) => {
          const statusInfo = getStatusInfo(campaign.status);
          return (
            <div key={campaign.id} className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-medium text-gray-900">{campaign.name}</h4>
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${statusInfo.bg}`}>
                  <statusInfo.icon className={`w-4 h-4 ${statusInfo.color}`} />
                  <span className={`text-sm font-medium ${statusInfo.color}`}>{statusInfo.label}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{campaign.users}</div>
                  <div className="text-sm text-gray-500">People Tested</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{campaign.clickRate}%</div>
                  <div className="text-sm text-gray-500">Clicked Link</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{campaign.reportRate}%</div>
                  <div className="text-sm text-gray-500">Reported Email</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderHistory = () => (
    <div className="space-y-3">
      {campaigns.map((campaign) => {
        const statusInfo = getStatusInfo(campaign.status);
        return (
          <div key={campaign.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                <p className="text-sm text-gray-500">{campaign.date} • {campaign.users} people</p>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${statusInfo.bg}`}>
                <statusInfo.icon className={`w-3 h-3 ${statusInfo.color}`} />
                <span className={`text-xs font-medium ${statusInfo.color}`}>{statusInfo.label}</span>
              </div>
            </div>
            
            {campaign.status !== 'upcoming' && (
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>{campaign.clickRate}% clicked</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>{campaign.reportRate}% reported</span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderTips = () => (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
        <div className="flex items-center space-x-2 mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-600" />
          <span className="font-medium text-yellow-800">Pro Tips from AI</span>
        </div>
        <p className="text-sm text-gray-700">
          Based on successful campaigns, here are the best practices to improve your security training.
        </p>
      </div>

      <div className="grid gap-3">
        {tips.map((tip, index) => (
          <div key={index} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <tip.icon className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">{tip.title}</h4>
                <p className="text-sm text-gray-600">{tip.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Campaign Center</h3>
        <Bot className="w-5 h-5 text-teal-600" />
      </div>

      {/* Simple Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        {[
          { key: 'current', label: 'Current', icon: BarChart3 },
          { key: 'history', label: 'History', icon: Calendar },
          { key: 'tips', label: 'Tips', icon: Lightbulb }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveView(tab.key as any)}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeView === tab.key
                ? 'bg-white text-teal-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[300px]">
        {activeView === 'current' && renderCurrentCampaigns()}
        {activeView === 'history' && renderHistory()}
        {activeView === 'tips' && renderTips()}
      </div>
    </div>
  );
};

export default AICampaignInsights;