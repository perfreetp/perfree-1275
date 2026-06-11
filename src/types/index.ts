export type ChannelType = 'hotline' | 'web' | 'onsite';
export type TicketType = 'consult' | 'complaint' | 'suggestion';
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';
export type TicketStatus = 'pending' | 'assigned' | 'processing' | 'replied' | 'closed';
export type RecordType = 'create' | 'assign' | 'process' | 'reply' | 'callback' | 'close';
export type RectificationStatus = 'pending' | 'in_progress' | 'reviewing' | 'closed';

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: string;
  type: string;
}

export interface TicketRecord {
  id: string;
  ticketId: string;
  type: RecordType;
  operator: string;
  content: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  channel: ChannelType;
  type: TicketType;
  category: string;
  subCategory: string;
  priority: PriorityLevel;
  status: TicketStatus;
  passengerName: string;
  passengerPhone: string;
  trainNumber?: string;
  station?: string;
  department: string;
  assignee: string;
  createdAt: string;
  deadline: string;
  attachments: Attachment[];
  records: TicketRecord[];
}

export interface CallbackItems {
  responseSpeed: number;
  serviceAttitude: number;
  problemSolving: number;
}

export interface CallbackRecord {
  id: string;
  ticketId: string;
  satisfaction: 1 | 2 | 3 | 4 | 5;
  items: CallbackItems;
  feedback: string;
  operator: string;
  createdAt: string;
  isRepeatComplaint: boolean;
}

export interface RectificationRecord {
  id: string;
  taskId: string;
  operator: string;
  content: string;
  createdAt: string;
}

export interface RectificationTask {
  id: string;
  ticketId: string;
  title: string;
  description: string;
  department: string;
  responsible: string;
  status: RectificationStatus;
  deadline: string;
  measures: string;
  progress: number;
  records: RectificationRecord[];
  createdAt: string;
}

export interface ServiceStandard {
  id: string;
  category: string;
  title: string;
  content: string;
  kpi?: string;
}

export interface ReplyTemplate {
  id: string;
  category: string;
  title: string;
  content: string;
}

export interface DashboardStats {
  totalTickets: number;
  pendingTickets: number;
  closedTickets: number;
  satisfaction: number;
  urgentTickets: number;
  overdueTickets: number;
  todayTickets: number;
  callbackPending: number;
}

export interface ChannelStats {
  hotline: number;
  web: number;
  onsite: number;
}

export interface TrendDataPoint {
  date: string;
  count: number;
}

export interface HotIssue {
  rank: number;
  category: string;
  count: number;
  trend: 'up' | 'down' | 'stable';
}

export interface DepartmentData {
  name: string;
  tickets: number;
  closed: number;
  avgTime: string;
  satisfaction: number;
}

export interface MonthlyReportData {
  month: string;
  totalTickets: number;
  closedTickets: number;
  closureRate: number;
  avgResponseTime: string;
  satisfaction: number;
  complaintCount: number;
  rectificationCount: number;
}
