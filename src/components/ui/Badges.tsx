import type { TicketStatus, PriorityLevel, ChannelType, TicketType } from '@/types';

const statusConfig: Record<TicketStatus, { label: string; className: string }> = {
  pending: { label: '待受理', className: 'bg-gray-100 text-gray-600' },
  assigned: { label: '已分派', className: 'bg-blue-100 text-blue-600' },
  processing: { label: '处理中', className: 'bg-amber-100 text-amber-600' },
  replied: { label: '已答复', className: 'bg-purple-100 text-purple-600' },
  closed: { label: '已关闭', className: 'bg-green-100 text-green-600' },
};

const priorityConfig: Record<PriorityLevel, { label: string; className: string; dotClass: string }> = {
  low: { label: '低', className: 'bg-gray-100 text-gray-600', dotClass: 'bg-gray-400' },
  medium: { label: '中', className: 'bg-blue-100 text-blue-600', dotClass: 'bg-blue-500' },
  high: { label: '高', className: 'bg-orange-100 text-orange-600', dotClass: 'bg-orange-500' },
  urgent: { label: '紧急', className: 'bg-red-100 text-red-600', dotClass: 'bg-red-500' },
};

const channelConfig: Record<ChannelType, { label: string; className: string }> = {
  hotline: { label: '热线', className: 'bg-green-100 text-green-600' },
  web: { label: '网页', className: 'bg-indigo-100 text-indigo-600' },
  onsite: { label: '现场', className: 'bg-purple-100 text-purple-600' },
};

const typeConfig: Record<TicketType, { label: string; className: string }> = {
  consult: { label: '咨询', className: 'bg-blue-100 text-blue-600' },
  complaint: { label: '投诉', className: 'bg-red-100 text-red-600' },
  suggestion: { label: '建议', className: 'bg-green-100 text-green-600' },
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: PriorityLevel }) {
  const config = priorityConfig[priority];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${config.className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`}></span>
      {config.label}
    </span>
  );
}

export function ChannelBadge({ channel }: { channel: ChannelType }) {
  const config = channelConfig[channel];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}

export function TypeBadge({ type }: { type: TicketType }) {
  const config = typeConfig[type];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}
