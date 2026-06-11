import { useState } from 'react';
import { Search, Filter, Plus, MoreHorizontal, ChevronLeft, ChevronRight, User, Clock } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { StatusBadge, PriorityBadge, ChannelBadge, TypeBadge } from '@/components/ui/Badges';

const Tickets = () => {
  const { tickets, setSelectedTicket, setTicketDrawerOpen } = useAppStore();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const totalPages = Math.ceil(tickets.length / pageSize);
  const displayTickets = tickets.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleTicketClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setTicketDrawerOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">工单处理</h1>
          <p className="text-gray-500 text-sm mt-1">工单列表与处理操作</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium shadow-sm">
          <Plus className="w-4 h-4" />
          新建工单
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索工单号、标题、旅客姓名..."
              className="w-full h-9 pl-10 pr-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
              <option>全部状态</option>
              <option>待受理</option>
              <option>已分派</option>
              <option>处理中</option>
              <option>已答复</option>
              <option>已关闭</option>
            </select>
          </div>

          <select className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
            <option>全部渠道</option>
            <option>热线</option>
            <option>网页</option>
            <option>现场</option>
          </select>

          <select className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
            <option>全部优先级</option>
            <option>紧急</option>
            <option>高</option>
            <option>中</option>
            <option>低</option>
          </select>

          <select className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500">
            <option>全部分类</option>
            <option>票务服务</option>
            <option>列车服务</option>
            <option>车站服务</option>
            <option>客运服务</option>
          </select>

          <button className="h-9 px-4 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            重置
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">工单号</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">标题</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">旅客</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">分类</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">优先级</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">处理人</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">创建时间</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody>
            {displayTickets.map((ticket) => (
              <tr
                key={ticket.id}
                onClick={() => handleTicketClick(ticket)}
                className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="py-3 px-4 text-sm font-medium text-primary-600">{ticket.id}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <TypeBadge type={ticket.type} />
                    <span className="text-sm text-gray-700 max-w-xs truncate">{ticket.title}</span>
                  </div>
                </td>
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
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <ChannelBadge channel={ticket.channel} />
                    <span className="text-sm text-gray-500">{ticket.category}</span>
                  </div>
                </td>
                <td className="py-3 px-4"><StatusBadge status={ticket.status} /></td>
                <td className="py-3 px-4"><PriorityBadge priority={ticket.priority} /></td>
                <td className="py-3 px-4">
                  <span className="text-sm text-gray-600">{ticket.assignee || <span className="text-gray-400">未指派</span>}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    {ticket.createdAt.split(' ')[0]}
                  </div>
                </td>
                <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                  <button className="p-1 rounded hover:bg-gray-100 transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-gray-100 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          共 <span className="font-medium text-gray-700">{tickets.length}</span> 条记录，第{' '}
          <span className="font-medium text-gray-700">{currentPage}</span> /{' '}
          <span className="font-medium text-gray-700">{totalPages}</span> 页
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors
                ${page === currentPage
                    ? 'bg-primary-600 text-white'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                }
              `}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Tickets;
