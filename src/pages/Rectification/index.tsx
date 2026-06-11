import { useState } from 'react';
import {
  FileCheck,
  Clock,
  User,
  MoreHorizontal,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Loader,
  Plus,
  Calendar,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import RectificationDetailModal from '@/components/ui/RectificationDetailModal';
import type { RectificationStatus, RectificationTask } from '@/types';

const statusConfig: Record<RectificationStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: '待整改', color: 'text-orange-600', bgColor: 'bg-orange-100' },
  in_progress: { label: '整改中', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  reviewing: { label: '复核中', color: 'text-purple-600', bgColor: 'bg-purple-100' },
  closed: { label: '已关闭', color: 'text-green-600', bgColor: 'bg-green-100' },
};

const columns: { key: RectificationStatus; title: string; icon: typeof Clock }[] = [
  { key: 'pending', title: '待整改', icon: Clock },
  { key: 'in_progress', title: '整改中', icon: Loader },
  { key: 'reviewing', title: '复核中', icon: FileCheck },
  { key: 'closed', title: '已关闭', icon: CheckCircle },
];

const Rectification = () => {
  const { rectificationTasks, setSelectedRectificationTask, setRectificationDetailOpen } = useAppStore();
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  const getTasksByStatus = (status: RectificationStatus) => {
    return rectificationTasks.filter((t) => t.status === status);
  };

  const getProgressColor = (progress: number) => {
    if (progress === 0) return 'bg-gray-200';
    if (progress < 50) return 'bg-orange-500';
    if (progress < 100) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const openTaskDetail = (task: RectificationTask) => {
    setSelectedRectificationTask(task);
    setRectificationDetailOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">整改跟踪</h1>
          <p className="text-gray-500 text-sm mt-1">问题整改全流程闭环管理</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === 'kanban' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              看板视图
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              列表视图
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium shadow-sm">
            <Plus className="w-4 h-4" />
            新建整改
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {columns.map((col) => {
          const count = getTasksByStatus(col.key).length;
          const Icon = col.icon;
          const config = statusConfig[col.key];
          return (
            <div key={col.key} className="bg-white rounded-xl shadow-card border border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg ${config.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${config.color}`} />
                  </div>
                  <span className="font-medium text-gray-700">{col.title}</span>
                </div>
                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${config.bgColor} ${config.color}`}>
                  {count}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-4 gap-4">
          {columns.map((col) => {
            const tasks = getTasksByStatus(col.key);
            return (
              <div key={col.key} className="bg-gray-50 rounded-xl p-3">
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => setSelectedTask(selectedTask === task.id ? null : task.id)}
                      className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xs font-medium text-primary-600">{task.id}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openTaskDetail(task);
                          }}
                          className="p-1 rounded hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
                          title="查看详情"
                        >
                          <MoreHorizontal className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                      <h4
                        onClick={(e) => {
                          e.stopPropagation();
                          openTaskDetail(task);
                        }}
                        className="text-sm font-medium text-gray-800 mb-2 hover:text-primary-600 transition-colors"
                      >
                        {task.title}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2 mb-3">{task.description}</p>

                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">整改进度</span>
                          <span className="text-xs font-medium text-gray-700">{task.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${getProgressColor(task.progress)}`}
                            style={{ width: `${task.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-gray-500">
                          <User className="w-3 h-3" />
                          <span>{task.responsible}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{task.deadline}</span>
                        </div>
                      </div>

                      {selectedTask === task.id && task.records.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-gray-100">
                          <p className="text-xs font-medium text-gray-700 mb-2">整改记录</p>
                          <div className="space-y-2">
                            {task.records.slice(-3).map((record) => (
                              <div key={record.id} className="text-xs text-gray-500">
                                <span className="text-gray-400">{record.createdAt}</span>
                                <span className="mx-1">·</span>
                                <span>{record.content}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    任务编号
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    标题
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    责任部门
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    责任人
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    状态
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    进度
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    截止日期
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {rectificationTasks.map((task) => {
                  const config = statusConfig[task.status];
                  return (
                    <tr key={task.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 text-sm font-medium text-primary-600">{task.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{task.title}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{task.department}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                            <User className="w-3 h-3 text-primary-600" />
                          </div>
                          <span className="text-sm text-gray-600">{task.responsible}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${config.bgColor} ${config.color}`}
                        >
                          {config.label}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${getProgressColor(task.progress)}`}
                              style={{ width: `${task.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-gray-600">{task.progress}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{task.deadline}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => openTaskDetail(task)}
                          className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1"
                        >
                          详情
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800">即将到期提醒</p>
          <p className="text-xs text-amber-600 mt-1">
            有 {rectificationTasks.filter((t) => t.status !== 'closed').length} 项整改任务在处理中，请注意跟进整改进度，确保按时完成。
          </p>
        </div>
      </div>

      <RectificationDetailModal />
    </div>
  );
};

export default Rectification;
