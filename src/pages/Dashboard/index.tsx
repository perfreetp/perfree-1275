import {
  FileText,
  Clock,
  CheckCircle,
  Star,
  AlertTriangle,
  Bell,
  Calendar,
  PhoneCall,
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppStore } from '@/store/useAppStore';
import StatCard from '@/components/ui/StatCard';
import { StatusBadge, PriorityBadge } from '@/components/ui/Badges';

const Dashboard = () => {
  const { dashboardStats, trendData, tickets, setSelectedTicket, setTicketDrawerOpen } = useAppStore();

  const statusData = [
    { name: '待受理', value: 18, color: '#6b7280' },
    { name: '已分派', value: 24, color: '#3b82f6' },
    { name: '处理中', value: 35, color: '#f59e0b' },
    { name: '已答复', value: 42, color: '#8b5cf6' },
    { name: '已关闭', value: 167, color: '#10b981' },
  ];

  const urgentTickets = tickets.filter((t) => t.priority === 'urgent');
  const pendingTickets = tickets.filter((t) => t.status === 'pending');
  const todayTickets = tickets.slice(0, 5);

  const handleTicketClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setTicketDrawerOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">工单总览</h1>
        <p className="text-gray-500 text-sm mt-1">欢迎使用铁路旅客服务质量系统</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="工单总量"
          value={dashboardStats.totalTickets}
          icon={FileText}
          trend={12.5}
          color="blue"
          subtitle="本月累计"
        />
        <StatCard
          title="待处理"
          value={dashboardStats.pendingTickets}
          icon={Clock}
          trend={-5.2}
          color="orange"
          subtitle="需及时处理"
        />
        <StatCard
          title="已办结"
          value={dashboardStats.closedTickets}
          icon={CheckCircle}
          trend={8.3}
          color="green"
          subtitle="本月累计"
        />
        <StatCard
          title="满意度"
          value={`${dashboardStats.satisfaction}%`}
          icon={Star}
          trend={2.1}
          color="purple"
          subtitle="综合评分"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">紧急工单</p>
            <p className="text-xl font-bold text-red-600">{dashboardStats.urgentTickets}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">超时工单</p>
            <p className="text-xl font-bold text-orange-600">{dashboardStats.overdueTickets}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">今日新增</p>
            <p className="text-xl font-bold text-blue-600">{dashboardStats.todayTickets}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <PhoneCall className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">待回访</p>
            <p className="text-xl font-bold text-green-600">{dashboardStats.callbackPending}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">工单状态分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs text-gray-600">
                  {item.name} ({item.value})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">工单趋势（近30天）</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#1e3a5f"
                  strokeWidth={2}
                  dot={{ fill: '#1e3a5f', r: 3 }}
                  activeDot={{ r: 6, fill: '#f59e0b' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">紧急工单提醒</h3>
            <span className="text-xs text-red-500 font-medium">{urgentTickets.length} 个紧急</span>
          </div>
          <div className="space-y-3">
            {urgentTickets.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => handleTicketClick(ticket)}
                className="p-3 bg-red-50 border border-red-100 rounded-lg cursor-pointer hover:bg-red-100 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{ticket.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{ticket.id} · {ticket.passengerName}</p>
                  </div>
                  <PriorityBadge priority={ticket.priority} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">待受理工单</h3>
            <span className="text-xs text-primary-600 font-medium">{pendingTickets.length} 个待处理</span>
          </div>
          <div className="space-y-3">
            {pendingTickets.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => handleTicketClick(ticket)}
                className="p-3 bg-gray-50 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{ticket.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{ticket.id} · {ticket.department}</p>
                  </div>
                  <StatusBadge status={ticket.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-800">最新工单</h3>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">查看全部</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">工单号</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">标题</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">旅客</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">优先级</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">创建时间</th>
              </tr>
            </thead>
            <tbody>
              {todayTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  onClick={() => handleTicketClick(ticket)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium text-primary-600">{ticket.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{ticket.title}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{ticket.passengerName}</td>
                  <td className="py-3 px-4"><StatusBadge status={ticket.status} /></td>
                  <td className="py-3 px-4"><PriorityBadge priority={ticket.priority} /></td>
                  <td className="py-3 px-4 text-sm text-gray-500">{ticket.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
