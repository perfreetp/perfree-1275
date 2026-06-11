import { useState } from 'react';
import { Users, User, FileText } from 'lucide-react';
import Modal from './Modal';
import { useAppStore } from '@/store/useAppStore';

interface ReassignTicketModalProps {
  open: boolean;
  onClose: () => void;
}

const departments = [
  '票务中心',
  '车辆段',
  '客运段',
  '车站管理处',
  '餐饮公司',
  '后勤保障部',
  '调度中心',
];

const assigneesMap: Record<string, string[]> = {
  票务中心: ['陈票务', '褚票务', '卫票务'],
  车辆段: ['李工程师', '蒋工程师', '沈工程师'],
  客运段: ['吴车长', '郑车长', '王车长'],
  车站管理处: ['赵站长', '钱主任', '孙主任'],
  餐饮公司: ['钱经理', '周经理'],
  后勤保障部: ['王维修', '冯维修'],
  调度中心: ['孙调度', '李调度'],
};

const ReassignTicketModal = ({ open, onClose }: ReassignTicketModalProps) => {
  const { selectedTicket, reassignTicket, setTicketDrawerOpen } = useAppStore();
  const [department, setDepartment] = useState('');
  const [assignee, setAssignee] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!selectedTicket || !department || !assignee || !reason.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      reassignTicket(selectedTicket.id, department, assignee, reason);
      setDepartment('');
      setAssignee('');
      setReason('');
      setSubmitting(false);
      setTicketDrawerOpen(false);
      onClose();
    }, 300);
  };

  const handleClose = () => {
    setDepartment('');
    setAssignee('');
    setReason('');
    onClose();
  };

  return (
    <Modal
      open={open}
      title={selectedTicket ? `转派工单 - ${selectedTicket.id}` : '转派工单'}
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
            disabled={!department || !assignee || !reason.trim() || submitting}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? '转派中...' : '确认转派'}
          </button>
        </>
      }
    >
      {selectedTicket && (
        <div className="space-y-5">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-800">{selectedTicket.title}</p>
            <p className="text-xs text-gray-500 mt-1">
              当前部门：{selectedTicket.department} · 处理人：{selectedTicket.assignee || '未指派'}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              责任部门 <span className="text-danger-500">*</span>
            </label>
            <select
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                setAssignee('');
              }}
              className="w-full h-10 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              <option value="">请选择责任部门</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
              <User className="w-4 h-4" />
              处理人 <span className="text-danger-500">*</span>
            </label>
            <select
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              disabled={!department}
              className="w-full h-10 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
            >
              <option value="">请选择处理人</option>
              {department &&
                assigneesMap[department]?.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              转派原因 <span className="text-danger-500">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder="请输入转派原因..."
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
            />
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ReassignTicketModal;
