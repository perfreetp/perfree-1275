import { create } from 'zustand';
import type {
  Ticket,
  TicketRecord,
  CallbackRecord,
  RectificationTask,
  RectificationRecord,
  DashboardStats,
  ChannelStats,
  TrendDataPoint,
  HotIssue,
  DepartmentData,
  MonthlyReportData,
  ServiceStandard,
  ReplyTemplate,
} from '@/types';
import {
  mockTickets,
  mockCallbackRecords,
  mockRectificationTasks,
  mockDashboardStats,
  mockChannelStats,
  mockTrendData,
  mockHotIssues,
  mockDepartmentData,
  mockMonthlyReport,
  mockServiceStandards,
  mockReplyTemplates,
} from '@/data/mockData';

const generateId = () => Math.random().toString(36).substring(2, 10);

interface AppState {
  tickets: Ticket[];
  callbackRecords: CallbackRecord[];
  rectificationTasks: RectificationTask[];
  dashboardStats: DashboardStats;
  channelStats: ChannelStats;
  trendData: TrendDataPoint[];
  hotIssues: HotIssue[];
  departmentData: DepartmentData[];
  monthlyReport: MonthlyReportData;
  serviceStandards: ServiceStandard[];
  replyTemplates: ReplyTemplate[];
  selectedTicket: Ticket | null;
  isTicketDrawerOpen: boolean;
  sidebarCollapsed: boolean;
  selectedRectificationTask: RectificationTask | null;
  isRectificationDetailOpen: boolean;

  setSelectedTicket: (ticket: Ticket | null) => void;
  setTicketDrawerOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  getTicketById: (id: string) => Ticket | undefined;
  getCallbacksByTicketId: (ticketId: string) => CallbackRecord[];
  getTasksByStatus: (status: string) => RectificationTask[];
  addTicketRecord: (ticketId: string, type: TicketRecord['type'], operator: string, content: string) => void;
  updateTicketStatus: (id: string, status: Ticket['status']) => void;
  processTicket: (ticketId: string, content: string) => void;
  reassignTicket: (ticketId: string, department: string, assignee: string, reason: string) => void;
  addCallbackRecord: (record: Omit<CallbackRecord, 'id' | 'createdAt'>) => void;
  setSelectedRectificationTask: (task: RectificationTask | null) => void;
  setRectificationDetailOpen: (open: boolean) => void;
  addRectificationRecord: (taskId: string, operator: string, content: string) => void;
  updateRectificationProgress: (taskId: string, progress: number) => void;
  updateRectificationStatus: (taskId: string, status: RectificationTask['status']) => void;
  closeRectification: (taskId: string, result: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  tickets: mockTickets,
  callbackRecords: mockCallbackRecords,
  rectificationTasks: mockRectificationTasks,
  dashboardStats: mockDashboardStats,
  channelStats: mockChannelStats,
  trendData: mockTrendData,
  hotIssues: mockHotIssues,
  departmentData: mockDepartmentData,
  monthlyReport: mockMonthlyReport,
  serviceStandards: mockServiceStandards,
  replyTemplates: mockReplyTemplates,
  selectedTicket: null,
  isTicketDrawerOpen: false,
  sidebarCollapsed: false,
  selectedRectificationTask: null,
  isRectificationDetailOpen: false,

  setSelectedTicket: (ticket) => set({ selectedTicket: ticket }),
  setTicketDrawerOpen: (open) => set({ isTicketDrawerOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  getTicketById: (id) => get().tickets.find((t) => t.id === id),
  getCallbacksByTicketId: (ticketId) =>
    get().callbackRecords.filter((c) => c.ticketId === ticketId),
  getTasksByStatus: (status) =>
    get().rectificationTasks.filter((t) => t.status === status),

  addTicketRecord: (ticketId, type, operator, content) => {
    const now = new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).replace(/\//g, '-');

    const newRecord: TicketRecord = {
      id: generateId(),
      ticketId,
      type,
      operator,
      content,
      createdAt: now,
    };

    set((state) => {
      const updatedTickets = state.tickets.map((t) =>
        t.id === ticketId
          ? { ...t, records: [...t.records, newRecord] }
          : t
      );
      const updatedSelected = state.selectedTicket?.id === ticketId
        ? { ...state.selectedTicket, records: [...state.selectedTicket.records, newRecord] }
        : state.selectedTicket;
      return { tickets: updatedTickets, selectedTicket: updatedSelected };
    });
  },

  updateTicketStatus: (id, status) => {
    set((state) => {
      const updatedTickets = state.tickets.map((t) =>
        t.id === id ? { ...t, status } : t
      );
      const updatedSelected = state.selectedTicket?.id === id
        ? { ...state.selectedTicket, status }
        : state.selectedTicket;

      let stats = { ...state.dashboardStats };
      if (status === 'closed') {
        stats = {
          ...stats,
          closedTickets: stats.closedTickets + 1,
          pendingTickets: Math.max(0, stats.pendingTickets - 1),
        };
      }

      return { tickets: updatedTickets, selectedTicket: updatedSelected, dashboardStats: stats };
    });
  },

  processTicket: (ticketId, content) => {
    get().addTicketRecord(ticketId, 'process', '当前处理人', content);
    get().updateTicketStatus(ticketId, 'processing');
  },

  reassignTicket: (ticketId, department, assignee, reason) => {
    get().addTicketRecord(ticketId, 'assign', '系统管理员', `转派至${department} ${assignee}，原因：${reason}`);
    set((state) => {
      const updatedTickets = state.tickets.map((t) =>
        t.id === ticketId
          ? { ...t, department, assignee, status: 'assigned' as const }
          : t
      );
      const updatedSelected = state.selectedTicket?.id === ticketId
        ? { ...state.selectedTicket, department, assignee, status: 'assigned' as const }
        : state.selectedTicket;
      return { tickets: updatedTickets, selectedTicket: updatedSelected };
    });
  },

  addCallbackRecord: (record) => {
    const now = new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).replace(/\//g, '-');

    const newRecord: CallbackRecord = {
      ...record,
      id: generateId(),
      createdAt: now,
    };

    set((state) => {
      const allRecords = [...state.callbackRecords, newRecord];
      const avgSat = allRecords.length > 0
        ? parseFloat((allRecords.reduce((sum, c) => sum + c.satisfaction, 0) / allRecords.length * 20).toFixed(1))
        : state.dashboardStats.satisfaction;
      return {
        callbackRecords: allRecords,
        dashboardStats: { ...state.dashboardStats, satisfaction: avgSat },
      };
    });

    get().addTicketRecord(record.ticketId, 'callback', record.operator, `完成回访，满意度${record.satisfaction}星，反馈：${record.feedback}`);
    get().updateTicketStatus(record.ticketId, 'closed');
  },

  setSelectedRectificationTask: (task) => set({ selectedRectificationTask: task }),
  setRectificationDetailOpen: (open) => set({ isRectificationDetailOpen: open }),

  addRectificationRecord: (taskId, operator, content) => {
    const now = new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).replace(/\//g, '-');

    const newRecord: RectificationRecord = {
      id: generateId(),
      taskId,
      operator,
      content,
      createdAt: now,
    };

    set((state) => {
      const updatedTasks = state.rectificationTasks.map((t) =>
        t.id === taskId
          ? { ...t, records: [...t.records, newRecord] }
          : t
      );
      const updatedSelected = state.selectedRectificationTask?.id === taskId
        ? { ...state.selectedRectificationTask, records: [...state.selectedRectificationTask.records, newRecord] }
        : state.selectedRectificationTask;
      return { rectificationTasks: updatedTasks, selectedRectificationTask: updatedSelected };
    });
  },

  updateRectificationProgress: (taskId, progress) => {
    set((state) => {
      const updatedTasks = state.rectificationTasks.map((t) =>
        t.id === taskId ? { ...t, progress } : t
      );
      const updatedSelected = state.selectedRectificationTask?.id === taskId
        ? { ...state.selectedRectificationTask, progress }
        : state.selectedRectificationTask;
      return { rectificationTasks: updatedTasks, selectedRectificationTask: updatedSelected };
    });
  },

  updateRectificationStatus: (taskId, status) => {
    set((state) => {
      const updatedTasks = state.rectificationTasks.map((t) =>
        t.id === taskId ? { ...t, status } : t
      );
      const updatedSelected = state.selectedRectificationTask?.id === taskId
        ? { ...state.selectedRectificationTask, status }
        : state.selectedRectificationTask;
      return { rectificationTasks: updatedTasks, selectedRectificationTask: updatedSelected };
    });
  },

  closeRectification: (taskId, result) => {
    get().addRectificationRecord(taskId, '复核人', `复核通过，整改关闭。复核结论：${result}`);
    get().updateRectificationStatus(taskId, 'closed');
    get().updateRectificationProgress(taskId, 100);
  },
}));
