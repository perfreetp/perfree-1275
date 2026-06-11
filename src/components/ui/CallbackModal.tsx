import { useState } from 'react';
import { Star, MessageSquare, User } from 'lucide-react';
import Modal from './Modal';
import { useAppStore } from '@/store/useAppStore';
import type { Ticket } from '@/types';

interface CallbackModalProps {
  open: boolean;
  ticket: Ticket | null;
  onClose: () => void;
}

const CallbackModal = ({ open, ticket, onClose }: CallbackModalProps) => {
  const { addCallbackRecord } = useAppStore();
  const [responseSpeed, setResponseSpeed] = useState(0);
  const [serviceAttitude, setServiceAttitude] = useState(0);
  const [problemSolving, setProblemSolving] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [hoveredSpeed, setHoveredSpeed] = useState(0);
  const [hoveredAttitude, setHoveredAttitude] = useState(0);
  const [hoveredSolving, setHoveredSolving] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const avgSatisfaction = Math.round((responseSpeed + serviceAttitude + problemSolving) / 3) as 1 | 2 | 3 | 4 | 5;
  const isRepeatComplaint = false;

  const handleSubmit = () => {
    if (
      !ticket ||
      responseSpeed === 0 ||
      serviceAttitude === 0 ||
      problemSolving === 0 ||
      !feedback.trim()
    )
      return;

    setSubmitting(true);
    setTimeout(() => {
      addCallbackRecord({
        ticketId: ticket.id,
        satisfaction: avgSatisfaction,
        items: {
          responseSpeed,
          serviceAttitude,
          problemSolving,
        },
        feedback: feedback.trim(),
        operator: '回访专员',
        isRepeatComplaint,
      });
      setResponseSpeed(0);
      setServiceAttitude(0);
      setProblemSolving(0);
      setFeedback('');
      setSubmitting(false);
      onClose();
    }, 300);
  };

  const handleClose = () => {
    setResponseSpeed(0);
    setServiceAttitude(0);
    setProblemSolving(0);
    setFeedback('');
    onClose();
  };

  const StarRating = ({
    value,
    onChange,
    hoverValue,
    onHover,
  }: {
    value: number;
    onChange: (v: number) => void;
    hoverValue: number;
    onHover: (v: number) => void;
  }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onMouseEnter={() => onHover(star)}
          onMouseLeave={() => onHover(0)}
          onClick={() => onChange(star)}
          className="p-0.5 transition-transform hover:scale-110"
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              (hoverValue || value) >= star
                ? 'text-amber-400 fill-amber-400'
                : 'text-gray-300'
            }`}
          />
        </button>
      ))}
      <span className="ml-2 text-sm text-gray-500">
        {value > 0 ? `${value} 星` : '请评分'}
      </span>
    </div>
  );

  return (
    <Modal
      open={open}
      title={ticket ? `旅客回访 - ${ticket.id}` : '旅客回访'}
      onClose={handleClose}
      size="md"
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
            disabled={
              responseSpeed === 0 ||
              serviceAttitude === 0 ||
              problemSolving === 0 ||
              !feedback.trim() ||
              submitting
            }
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? '提交中...' : '提交回访'}
          </button>
        </>
      }
    >
      {ticket && (
        <div className="space-y-5">
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <User className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-800">{ticket.passengerName}</span>
              <span className="text-xs text-gray-400">· {ticket.passengerPhone}</span>
            </div>
            <p className="text-sm text-gray-600">{ticket.title}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                响应速度 <span className="text-danger-500">*</span>
              </label>
              <StarRating
                value={responseSpeed}
                onChange={setResponseSpeed}
                hoverValue={hoveredSpeed}
                onHover={setHoveredSpeed}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                服务态度 <span className="text-danger-500">*</span>
              </label>
              <StarRating
                value={serviceAttitude}
                onChange={setServiceAttitude}
                hoverValue={hoveredAttitude}
                onHover={setHoveredAttitude}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                问题解决 <span className="text-danger-500">*</span>
              </label>
              <StarRating
                value={problemSolving}
                onChange={setProblemSolving}
                hoverValue={hoveredSolving}
                onHover={setHoveredSolving}
              />
            </div>
          </div>

          {responseSpeed > 0 && serviceAttitude > 0 && problemSolving > 0 && (
            <div className="p-3 bg-primary-50 rounded-lg border border-primary-100">
              <p className="text-sm text-primary-700">
                综合满意度：
                <span className="font-bold text-primary-800 ml-1">{avgSatisfaction} 星</span>
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" />
              旅客反馈 <span className="text-danger-500">*</span>
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={4}
              placeholder="请记录旅客的反馈意见..."
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
            />
          </div>
        </div>
      )}
    </Modal>
  );
};

export default CallbackModal;
