import { create } from 'zustand';
import type {
  Ticket,
  CallbackRecord,
  RectificationTask,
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

  setSelectedTicket: (ticket: Ticket | null) => void;
  setTicketDrawerOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  getTicketById: (id: string) => Ticket | undefined;
  getCallbacksByTicketId: (ticketId: string) => CallbackRecord[];
  getTasksByStatus: (status: string) => RectificationTask[];
  updateTicketStatus: (id: string, status: Ticket['status']) => void;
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

  setSelectedTicket: (ticket) => set({ selectedTicket: ticket }),
  setTicketDrawerOpen: (open) => set({ isTicketDrawerOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  getTicketById: (id) => get().tickets.find((t) => t.id === id),
  getCallbacksByTicketId: (ticketId) =>
    get().callbackRecords.filter((c) => c.ticketId === ticketId),
  getTasksByStatus: (status) =>
    get().rectificationTasks.filter((t) => t.status === status),
  updateTicketStatus: (id, status) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === id ? { ...t, status } : t
      ),
    })),
}));
