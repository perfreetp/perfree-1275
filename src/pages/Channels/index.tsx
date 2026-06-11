import { useState } from 'react';
import { Phone, Globe, MapPin, Plus, Clock, User } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { ChannelBadge, StatusBadge, PriorityBadge } from '@/components/ui/Badges';

type TabType = 'hotline' | 'web' | 'onsite';

const Channels = () => {
  const [activeTab, setActiveTab] = useState<TabType>('hotline');
  const { channelStats, tickets, setSelectedTicket, setTicketDrawerOpen } = useAppStore();

  const hotlineTickets = tickets.filter((t) => t.channel === 'hotline');
  const webTickets = tickets.filter((t) => t.channel === 'web');
  const onsiteTickets = tickets.filter((t) => t.channel === 'onsite');

  const displayTickets =
    activeTab === 'hotline'
      ? hotlineTickets
      : activeTab === 'web'
      ? webTickets
      : onsiteTickets;

  const total = channelStats.hotline + channelStats.web + channelStats.onsite;

  const channelIcons = {
    hotline: { icon: Phone, color: 'bg-green-500' },
    web: { icon: Globe, color: 'bg-indigo-500' },
    onsite: { icon: MapPin, color: 'bg-purple-500' },
  };

  const handleTicketClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setTicketDrawerOpen(true);
  };

  const tabs = [
    { key: 'hotline' as TabType, label: '热线工单', count: channelStats.hotline },
    { key: 'web' as TabType, label: '网页工单', count: channelStats.web },
    { key: 'onsite' as TabType, label: '现场工单', count: channelStats.onsite },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">渠道接入</h1>
          <p className="text-gray-500 text-sm mt-1">多渠道工单统一管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium shadow-sm">
          <Plus className="w-4 h-4" />
          新建工单
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">热线工单</p>
                <p className="text-2xl font-bold text-gray-800">{channelStats.hotline}</p>
              </div>
            </div>
            <span className="text-lg font-semibold text-green-600">
              {((channelStats.hotline / total) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${(channelStats.hotline / total) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">网页工单</p>
                <p className="text-2xl font-bold text-gray-800">{channelStats.web}</p>
              </div>
            </div>
            <span className="text-lg font-semibold text-indigo-600">
              {((channelStats.web / total) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${(channelStats.web / total) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">现场工单</p>
                <p className="text-2xl font-bold text-gray-800">{channelStats.onsite}</p>
              </div>
            </div>
            <span className="text-lg font-semibold text-purple-600">
              {((channelStats.onsite / total) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${(channelStats.onsite / total) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab.key
                    ? 'text-primary-600 border-primary-600 bg-primary-50/50'
                    : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.label}
                <span
                  className={`px-2 py-0.5 text-xs rounded-full ${
                    activeTab === tab.key
                      ? 'bg-primary-100 text-primary-600'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-xs">
              <input
                type="text"
                placeholder="搜索工单..."
                className="w-full h-9 pl-10 pr-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
            </div>
            <select className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
              <option>全部状态</option>
              <option>待受理</option>
              <option>处理中</option>
              <option>已关闭</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">工单号</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">标题</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">旅客信息</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">分类</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">优先级</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">受理时间</th>
                </tr>
              </thead>
              <tbody>
                {displayTickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    onClick={() => handleTicketClick(ticket)}
                    className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-medium text-primary-600">{ticket.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-700 max-w-xs truncate">{ticket.title}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center">
                          <User className="w-3.5 h-3.5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-700">{ticket.passengerName}</p>
                          <p className="text-xs text-gray-400">{ticket.passengerPhone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {ticket.category}
                    </td>
                    <td className="py-3 px-4"><StatusBadge status={ticket.status} /></td>
                    <td className="py-3 px-4"><PriorityBadge priority={ticket.priority} /></td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        {ticket.createdAt}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {displayTickets.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-400 text-sm">暂无该渠道工单</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Channels;
