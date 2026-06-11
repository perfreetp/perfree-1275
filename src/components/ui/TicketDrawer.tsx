import { useState } from 'react';
import { X, User, Phone, Train, MapPin, Clock, FileText, Paperclip, MessageSquare } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { StatusBadge, PriorityBadge, ChannelBadge, TypeBadge } from '@/components/ui/Badges';
import ProcessTicketModal from './ProcessTicketModal';
import ReassignTicketModal from './ReassignTicketModal';

const TicketDrawer = () => {
  const { isTicketDrawerOpen, selectedTicket, setTicketDrawerOpen, getCallbacksByTicketId } = useAppStore();
  const [processModalOpen, setProcessModalOpen] = useState(false);
  const [reassignModalOpen, setReassignModalOpen] = useState(false);

  if (!isTicketDrawerOpen || !selectedTicket) return null;

  const callbacks = getCallbacksByTicketId(selectedTicket.id);

  const recordTypeLabels: Record<string, string> = {
    create: '工单创建',
    assign: '工单分派',
    process: '处理中',
    reply: '已答复',
    callback: '回访',
    close: '关闭',
  };

  const recordTypeColors: Record<string, string> = {
    create: 'bg-gray-500',
    assign: 'bg-blue-500',
    process: 'bg-amber-500',
    reply: 'bg-purple-500',
    callback: 'bg-green-500',
    close: 'bg-gray-600',
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 animate-fade-in"
        onClick={() => setTicketDrawerOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl z-50 animate-slide-in-right overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">工单详情</h2>
            <p className="text-sm text-gray-500 mt-0.5">{selectedTicket.id}</p>
          </div>
          <button
            onClick={() => setTicketDrawerOpen(false)}
            className="w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-base font-semibold text-gray-800 mb-2">{selectedTicket.title}</h3>
              <div className="flex flex-wrap gap-2">
                <StatusBadge status={selectedTicket.status} />
                <PriorityBadge priority={selectedTicket.priority} />
                <ChannelBadge channel={selectedTicket.channel} />
                <TypeBadge type={selectedTicket.type} />
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                问题描述
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">{selectedTicket.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">旅客姓名</p>
                    <p className="text-sm font-medium text-gray-700">{selectedTicket.passengerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">联系电话</p>
                    <p className="text-sm font-medium text-gray-700">{selectedTicket.passengerPhone}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {selectedTicket.trainNumber && (
                  <div className="flex items-center gap-3">
                    <Train className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">车次</p>
                      <p className="text-sm font-medium text-gray-700">{selectedTicket.trainNumber}</p>
                    </div>
                  </div>
                )}
                {selectedTicket.station && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">车站</p>
                      <p className="text-sm font-medium text-gray-700">{selectedTicket.station}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">责任部门</p>
                  <p className="text-sm font-medium text-gray-700">{selectedTicket.department}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">处理人</p>
                  <p className="text-sm font-medium text-gray-700">{selectedTicket.assignee || '未指派'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">创建时间</p>
                  <p className="text-sm text-gray-700">{selectedTicket.createdAt}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">截止时间</p>
                  <p className="text-sm text-danger-600 font-medium">{selectedTicket.deadline}</p>
                </div>
              </div>
            </div>

            {selectedTicket.attachments.length > 0 && (
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <Paperclip className="w-4 h-4" />
                  附件 ({selectedTicket.attachments.length})
                </h4>
                <div className="space-y-2">
                  {selectedTicket.attachments.map((att) => (
                    <div key={att.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                      <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                        <FileText className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-700">{att.name}</p>
                        <p className="text-xs text-gray-500">{att.size}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-100 pt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                处理记录
              </h4>
              <div className="relative">
                <div className="absolute left-3 top-2 bottom-2 w-px bg-gray-200"></div>
                <div className="space-y-4">
                  {selectedTicket.records.map((record) => (
                    <div key={record.id} className="relative pl-8">
                      <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full ${recordTypeColors[record.type]} flex items-center justify-center`}>
                        <Clock className="w-3 h-3 text-white" />
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            {recordTypeLabels[record.type]}
                          </span>
                          <span className="text-xs text-gray-500">{record.createdAt}</span>
                        </div>
                        <p className="text-sm text-gray-600">{record.content}</p>
                        <p className="text-xs text-gray-400 mt-1">操作人：{record.operator}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {callbacks.length > 0 && (
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">回访记录</h4>
                {callbacks.map((cb) => (
                  <div key={cb.id} className="bg-green-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-700">满意度：{cb.satisfaction}星</span>
                      <span className="text-xs text-gray-500">{cb.createdAt}</span>
                    </div>
                    <p className="text-sm text-gray-600">{cb.feedback}</p>
                    <p className="text-xs text-gray-400 mt-2">回访人：{cb.operator}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 p-4 bg-gray-50 flex items-center justify-end gap-3">
          <button
            onClick={() => setReassignModalOpen(true)}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            转派工单
          </button>
          <button
            onClick={() => setProcessModalOpen(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
          >
            处理工单
          </button>
        </div>
      </div>

      <ProcessTicketModal
        open={processModalOpen}
        onClose={() => setProcessModalOpen(false)}
      />
      <ReassignTicketModal
        open={reassignModalOpen}
        onClose={() => setReassignModalOpen(false)}
      />
    </>
  );
};

export default TicketDrawer;
