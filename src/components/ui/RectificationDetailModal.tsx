import { useState, useEffect } from 'react';
import {
  User,
  Calendar,
  Target,
  FileText,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import Modal from './Modal';
import type { RectificationStatus } from '@/types';

const statusConfig: Record<RectificationStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: '待整改', color: 'text-orange-600', bgColor: 'bg-orange-100' },
  in_progress: { label: '整改中', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  reviewing: { label: '复核中', color: 'text-purple-600', bgColor: 'bg-purple-100' },
  closed: { label: '已关闭', color: 'text-green-600', bgColor: 'bg-green-100' },
};

const RectificationDetailModal = () => {
  const {
    isRectificationDetailOpen,
    selectedRectificationTask: task,
    setRectificationDetailOpen,
    closeRectification,
    updateRectificationProgress,
    updateRectificationStatus,
    addRectificationRecord,
  } = useAppStore();

  const [progress, setProgress] = useState(0);
  const [recordContent, setRecordContent] = useState('');
  const [closeResult, setCloseResult] = useState('');
  const [showCloseForm, setShowCloseForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (task && isRectificationDetailOpen) {
      setProgress(task.progress);
    }
  }, [task?.id, isRectificationDetailOpen]);

  const handleProgressSubmit = () => {
    if (!task) return;
    updateRectificationProgress(task.id, progress);
    addRectificationRecord(task.id, '当前整改人', `更新整改进度至 ${progress}%`);
    if (progress >= 100 && task.status !== 'closed') {
      updateRectificationStatus(task.id, 'reviewing');
    } else if (progress > 0 && progress < 100 && task.status === 'pending') {
      updateRectificationStatus(task.id, 'in_progress');
    }
  };

  const handleRecordSubmit = () => {
    if (!task || !recordContent.trim()) return;
    addRectificationRecord(task.id, '当前整改人', recordContent.trim());
    setRecordContent('');
  };

  const handleCloseSubmit = () => {
    if (!task || !closeResult.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      closeRectification(task.id, closeResult.trim());
      setCloseResult('');
      setShowCloseForm(false);
      setSubmitting(false);
      setRectificationDetailOpen(false);
    }, 300);
  };

  const handleClose = () => {
    setProgress(0);
    setRecordContent('');
    setCloseResult('');
    setShowCloseForm(false);
    setRectificationDetailOpen(false);
  };

  const getProgressColor = (p: number) => {
    if (p === 0) return 'bg-gray-200';
    if (p < 50) return 'bg-orange-500';
    if (p < 100) return 'bg-blue-500';
    return 'bg-green-500';
  };

  return (
    <Modal
      open={isRectificationDetailOpen}
      title={task ? `整改任务详情 - ${task.id}` : '整改任务详情'}
      onClose={handleClose}
      size="lg"
    >
      {task && (
        <div className="space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <h3 className="text-base font-semibold text-gray-800">{task.title}</h3>
              <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${statusConfig[task.status].bgColor} ${statusConfig[task.status].color}`}>
                {statusConfig[task.status].label}
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{task.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">责任部门</p>
                <p className="text-sm font-medium text-gray-700">{task.department}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">责任人</p>
                <p className="text-sm font-medium text-gray-700">{task.responsible}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">截止日期</p>
                <p className="text-sm font-medium text-gray-700">{task.deadline}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">关联工单</p>
                <p className="text-sm font-medium text-primary-600">{task.ticketId}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1.5">当前进度</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${getProgressColor(task.progress)}`}
                  style={{ width: `${task.progress}%` }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-gray-700 w-12 text-right">
                {task.progress}%
              </span>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
            <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              整改措施
            </p>
            <p className="text-sm text-gray-600 whitespace-pre-line">{task.measures}</p>
          </div>

          {task.status !== 'closed' && (
            <div className="space-y-4 p-4 border border-primary-100 bg-primary-50/50 rounded-lg">
              <p className="text-sm font-medium text-gray-700">整改操作</p>

              <div>
                <label className="block text-xs text-gray-600 mb-1.5">更新整改进度</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="10"
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <span className="text-sm font-medium text-gray-700 w-10">{progress}%</span>
                  <button
                    onClick={handleProgressSubmit}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    更新
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1.5">添加整改记录</label>
                <div className="flex items-start gap-2">
                  <textarea
                    value={recordContent}
                    onChange={(e) => setRecordContent(e.target.value)}
                    rows={2}
                    placeholder="记录当前整改情况..."
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
                  />
                  <button
                    onClick={handleRecordSubmit}
                    disabled={!recordContent.trim()}
                    className="px-3 py-2 text-xs font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    添加
                  </button>
                </div>
              </div>

              {task.status === 'reviewing' && (
                <div className="pt-3 border-t border-primary-200">
                  {!showCloseForm ? (
                    <button
                      onClick={() => setShowCloseForm(true)}
                      className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      复核关闭
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-gray-700">复核结论</p>
                      <textarea
                        value={closeResult}
                        onChange={(e) => setCloseResult(e.target.value)}
                        rows={3}
                        placeholder="请填写复核结论..."
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleCloseSubmit}
                          disabled={!closeResult.trim() || submitting}
                          className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {submitting ? '提交中...' : '确认关闭'}
                        </button>
                        <button
                          onClick={() => setShowCloseForm(false)}
                          className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              整改记录 ({task.records.length})
            </p>
            <div className="relative">
              <div className="absolute left-3 top-1 bottom-1 w-px bg-gray-200"></div>
              <div className="space-y-4">
                {[...task.records].reverse().map((record, idx) => (
                  <div key={record.id} className="relative pl-8">
                    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                      idx === 0 ? 'bg-primary-500' : 'bg-gray-400'
                    }`}>
                      {task.records.length - idx}
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{record.operator}</span>
                        <span className="text-xs text-gray-400">{record.createdAt}</span>
                      </div>
                      <p className="text-sm text-gray-600">{record.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default RectificationDetailModal;
