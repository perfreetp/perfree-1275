import { useState, useMemo } from 'react';
import { Phone, Star, MessageSquare, AlertCircle, User, Clock, CheckCircle, Clock3 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { PriorityBadge } from '@/components/ui/Badges';
import CallbackModal from '@/components/ui/CallbackModal';
import type { Ticket } from '@/types';

const Callback = () => {
  const { tickets, callbackRecords, setSelectedTicket, setTicketDrawerOpen, dashboardStats } = useAppStore();
  const [activeTab, setActiveTab] = useState<'pending' | 'completed'>('pending');
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [callbackTicket, setCallbackTicket] = useState<Ticket | null>(null);

  const completedTickets = useMemo(
    () => tickets.filter((t) => callbackRecords.some((c) => c.ticketId === t.id)),
    [tickets, callbackRecords]
  );

  const pendingTickets = useMemo(
    () => tickets.filter((t) => !callbackRecords.some((c) => c.ticketId === t.id) && (t.status === 'replied' || t.status === 'processing')),
    [tickets, callbackRecords]
  );

  const displayTickets = activeTab === 'pending' ? pendingTickets : completedTickets;

  const avgSatisfaction = useMemo(() => {
    if (callbackRecords.length === 0) return '-';
    const avg = callbackRecords.reduce((sum, c) => sum + c.satisfaction, 0) / callbackRecords.length;
    return (avg * 20).toFixed(1) + '%';
  }, [callbackRecords]);

  const repeatComplaintCount = useMemo(
    () => callbackRecords.filter((c) => c.isRepeatComplaint).length,
    [callbackRecords]
  );

  const getCallbackByTicketId = (ticketId: string) => {
    return callbackRecords.find((c) => c.ticketId === ticketId);
  };

  const handleTicketClick = (ticket: typeof tickets[0]) => {
    setSelectedTicket(ticket);
    setTicketDrawerOpen(true);
  };

  const handleStartCallback = (ticket: Ticket) => {
    setCallbackTicket(ticket);
    setCallbackModalOpen(true);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">旅客回访</h1>
          <p className="text-gray-500 text-sm mt-1">满意度调查与回访管理</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock3 className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">待回访</p>
              <p className="text-2xl font-bold text-gray-800">{pendingTickets.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">已回访</p>
              <p className="text-2xl font-bold text-gray-800">{completedTickets.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">平均满意度</p>
              <p className="text-2xl font-bold text-gray-800">{avgSatisfaction}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">重复投诉</p>
              <p className="text-2xl font-bold text-gray-800">{repeatComplaintCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100">
          <div className="flex">
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'pending'
                  ? 'text-primary-600 border-primary-600 bg-primary-50/50'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Clock3 className="w-4 h-4" />
              待回访
              <span
                className={`px-2 py-0.5 text-xs rounded-full ${
                  activeTab === 'pending' ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {pendingTickets.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'completed'
                  ? 'text-primary-600 border-primary-600 bg-primary-50/50'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              已回访
              <span
                className={`px-2 py-0.5 text-xs rounded-full ${
                  activeTab === 'completed' ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {completedTickets.length}
              </span>
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="space-y-4">
            {displayTickets.map((ticket) => {
              const callback = getCallbackByTicketId(ticket.id);
              return (
                <div
                  key={ticket.id}
                  className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-all hover:border-gray-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-semibold text-primary-600">{ticket.id}</span>
                        <PriorityBadge priority={ticket.priority} />
                        {callback?.isRepeatComplaint && (
                          <span className="px-2 py-0.5 text-xs font-medium text-red-600 bg-red-100 rounded">
                            重复投诉
                          </span>
                        )}
                      </div>
                      <h3
                        onClick={() => handleTicketClick(ticket)}
                        className="text-base font-medium text-gray-800 cursor-pointer hover:text-primary-600 transition-colors"
                      >
                        {ticket.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">{ticket.description}</p>

                      <div className="flex items-center gap-6 mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center">
                            <User className="w-3.5 h-3.5 text-primary-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700">{ticket.passengerName}</p>
                            <p className="text-xs text-gray-400">{ticket.passengerPhone}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          {ticket.createdAt}
                        </div>
                      </div>
                    </div>

                    <div className="ml-6 flex flex-col items-end gap-3">
                      {activeTab === 'pending' ? (
                        <button
                          onClick={() => handleStartCallback(ticket)}
                          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                        >
                          <Phone className="w-4 h-4" />
                          开始回访
                        </button>
                      ) : (
                        callback && (
                          <div className="text-right">
                            <div className="flex items-center justify-end gap-2 mb-1">
                              <span className="text-sm text-gray-500">满意度</span>
                              {renderStars(callback.satisfaction)}
                            </div>
                            <p className="text-xs text-gray-400">回访时间：{callback.createdAt}</p>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {activeTab === 'completed' && callback && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">响应速度</p>
                          {renderStars(callback.items.responseSpeed)}
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">服务态度</p>
                          {renderStars(callback.items.serviceAttitude)}
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">问题解决</p>
                          {renderStars(callback.items.problemSolving)}
                        </div>
                      </div>
                      <div className="mt-3 flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5" />
                        <p className="text-sm text-gray-600">{callback.feedback}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {displayTickets.length === 0 && (
            <div className="py-16 text-center">
              <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">{activeTab === 'pending' ? '暂无待回访工单' : '暂无已回访工单'}</p>
            </div>
          )}
        </div>
      </div>

      <CallbackModal
        open={callbackModalOpen}
        ticket={callbackTicket}
        onClose={() => {
          setCallbackModalOpen(false);
          setCallbackTicket(null);
        }}
      />
    </div>
  );
};

export default Callback;
