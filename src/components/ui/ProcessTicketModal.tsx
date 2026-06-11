import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import Modal from './Modal';
import { useAppStore } from '@/store/useAppStore';

interface ProcessTicketModalProps {
  open: boolean;
  onClose: () => void;
}

const ProcessTicketModal = ({ open, onClose }: ProcessTicketModalProps) => {
  const { selectedTicket, processTicket, setTicketDrawerOpen } = useAppStore();
  const [content, setContent] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!selectedTicket || !content.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      processTicket(selectedTicket.id, content);
      if (replyContent.trim()) {
        useAppStore.getState().addTicketRecord(
          selectedTicket.id,
          'reply',
          '当前处理人',
          replyContent
        );
        useAppStore.getState().updateTicketStatus(selectedTicket.id, 'replied');
      }
      setContent('');
      setReplyContent('');
      setSubmitting(false);
      setTicketDrawerOpen(false);
      onClose();
    }, 300);
  };

  const handleClose = () => {
    setContent('');
    setReplyContent('');
    onClose();
  };

  return (
    <Modal
      open={open}
      title={selectedTicket ? `处理工单 - ${selectedTicket.id}` : '处理工单'}
      onClose={handleClose}
      footer={
        <>
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!content.trim() || submitting}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? '提交中...' : '确认处理'}
          </button>
        </>
      }
    >
      {selectedTicket && (
        <div className="space-y-5">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-800">{selectedTicket.title}</p>
            <p className="text-xs text-gray-500 mt-1">{selectedTicket.passengerName} · {selectedTicket.passengerPhone}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" />
              处理意见 <span className="text-danger-500">*</span>
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              placeholder="请输入处理意见..."
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              答复旅客内容 <span className="text-gray-400">（选填，填写后将更新状态为已答复）</span>
            </label>
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              rows={4}
              placeholder="请输入答复旅客的内容..."
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
            />
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ProcessTicketModal;
