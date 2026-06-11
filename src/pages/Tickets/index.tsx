import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Plus, MoreHorizontal, ChevronLeft, ChevronRight, User, Clock } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { StatusBadge, PriorityBadge, ChannelBadge, TypeBadge } from '@/components/ui/Badges';
import ProcessTicketModal from '@/components/ui/ProcessTicketModal';
import ReassignTicketModal from '@/components/ui/ReassignTicketModal';
import type { TicketStatus, ChannelType, PriorityLevel } from '@/types';

const statusOptions: { value: TicketStatus | ''; label: string }[] = [
  { value: '', label: '全部状态' },
  { value: 'pending', label: '待受理' },
  { value: 'assigned', label: '已分派' },
  { value: 'processing', label: '处理中' },
  { value: 'replied', label: '已答复' },
  { value: 'closed', label: '已关闭' },
];

const channelOptions: { value: ChannelType | ''; label: string }[] = [
  { value: '', label: '全部渠道' },
  { value: 'hotline', label: '热线' },
  { value: 'web', label: '网页' },
  { value: 'onsite', label: '现场' },
];

const priorityOptions: { value: PriorityLevel | ''; label: string }[] = [
  { value: '', label: '全部优先级' },
  { value: 'urgent', label: '紧急' },
  { value: 'high', label: '高' },
  { value: 'medium', label: '中' },
  { value: 'low', label: '低' },
];

const categoryOptions = [
  { value: '', label: '全部分类' },
  { value: '票务服务', label: '票务服务' },
  { value: '列车服务', label: '列车服务' },
  { value: '车站服务', label: '车站服务' },
  { value: '客运服务', label: '客运服务' },
];

const pageSize = 6;

const Tickets = () => {
  const { tickets, setSelectedTicket, setTicketDrawerOpen } = useAppStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | ''>('');
  const [channelFilter, setChannelFilter] = useState<ChannelType | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | ''>('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const [processModalOpen, setProcessModalOpen] = useState(false);
  const [reassignModalOpen, setReassignModalOpen] = useState(false);
  const [actionTicketId, setActionTicketId] = useState<string | null>(null);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      if (statusFilter && ticket.status !== statusFilter) return false;
      if (channelFilter && ticket.channel !== channelFilter) return false;
      if (priorityFilter && ticket.priority !== priorityFilter) return false;
      if (categoryFilter && ticket.category !== categoryFilter) return false;
      if (searchText) {
        const keyword = searchText.toLowerCase();
        const matchId = ticket.id.toLowerCase().includes(keyword);
        const matchName = ticket.passengerName.toLowerCase().includes(keyword);
        const matchTitle = ticket.title.toLowerCase().includes(keyword);
        if (!matchId && !matchName && !matchTitle) return false;
      }
      return true;
    });
  }, [tickets, searchText, statusFilter, channelFilter, priorityFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / pageSize));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [filteredTickets.length, totalPages, currentPage]);

  const displayTickets = filteredTickets.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleTicketClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setTicketDrawerOpen(true);
  };

  const handleProcessClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setActionTicketId(ticket.id);
    setProcessModalOpen(true);
  };

  const handleReassignClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setActionTicketId(ticket.id);
    setReassignModalOpen(true);
  };

  const handleReset = () => {
    setSearchText('');
    setStatusFilter('');
    setChannelFilter('');
    setPriorityFilter('');
    setCategoryFilter('');
    setCurrentPage(1);
  };

  const hasActiveFilter = searchText || statusFilter || channelFilter || priorityFilter || categoryFilter;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">工单处理</h1>
          <p className="text-gray-500 text-sm mt-1">
            工单列表与处理操作
            {hasActiveFilter && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-primary-100 text-primary-700 rounded-full">
                已筛选 {filteredTickets.length} 条
              </span>
            )}
          </p>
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
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="搜索工单号、标题、旅客姓名..."
                className="w-full h-9 pl-10 pr-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as TicketStatus | '');
                  setCurrentPage(1);
                }}
                className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={channelFilter}
              onChange={(e) => {
                setChannelFilter(e.target.value as ChannelType | '');
                setCurrentPage(1);
              }}
              className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              {channelOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value as PriorityLevel | '');
                setCurrentPage(1);
              }}
              className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              {priorityOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              {categoryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              onClick={handleReset}
              className="h-9 px-4 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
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
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  工单号
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  标题
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  旅客
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  分类
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  优先级
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  处理人
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  创建时间
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {displayTickets.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-16 text-center text-gray-400">
                    暂无符合条件的工单
                  </td>
                </tr>
              ) : (
                displayTickets.map((ticket) => (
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
                        <span className="text-sm text-gray-700 max-w-xs truncate">
                          {ticket.title}
                        </span>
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
                    <td className="py-3 px-4">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="py-3 px-4">
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600">
                        {ticket.assignee || <span className="text-gray-400">未指派</span>}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        {ticket.createdAt.split(' ')[0]}
                      </div>
                    </td>
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="relative group">
                        <button className="p-1 rounded hover:bg-gray-100 transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-gray-400" />
                        </button>
                        <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-100 py-1 hidden group-hover:block z-10">
                          <button
                            onClick={() => handleProcessClick(ticket)}
                            className="w-full px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                          >
                            处理工单
                          </button>
                          <button
                            onClick={() => handleReassignClick(ticket)}
                            className="w-full px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                          >
                            转派工单
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            共 <span className="font-medium text-gray-700">{filteredTickets.length}</span> 条记录，第{' '}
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
                ${
                  page === currentPage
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

      <ProcessTicketModal
        open={processModalOpen}
        onClose={() => {
          setProcessModalOpen(false);
          setActionTicketId(null);
        }}
      />
      <ReassignTicketModal
        open={reassignModalOpen}
        onClose={() => {
          setReassignModalOpen(false);
          setActionTicketId(null);
        }}
      />
    </div>
  );
};

export default Tickets;
