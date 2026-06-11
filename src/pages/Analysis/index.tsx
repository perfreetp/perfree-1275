import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Minus,
  Star,
  Clock,
  FileText,
  Target,
  Users,
  Download,
  Calendar,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { useAppStore } from '@/store/useAppStore';

const Analysis = () => {
  const { hotIssues, departmentData, trendData, monthlyReport, channelStats } = useAppStore();

  const trendConfig = {
    up: { icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-100' },
    down: { icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-100' },
    stable: { icon: Minus, color: 'text-gray-500', bg: 'bg-gray-100' },
  };

  const channelPieData = [
    { name: '热线', value: channelStats.hotline, color: '#10b981' },
    { name: '网页', value: channelStats.web, color: '#6366f1' },
    { name: '现场', value: channelStats.onsite, color: '#a855f7' },
  ];

  const qualityRadarData = [
    { subject: '响应速度', A: 85, fullMark: 100 },
    { subject: '服务态度', A: 92, fullMark: 100 },
    { subject: '问题解决', A: 88, fullMark: 100 },
    { subject: '专业程度', A: 90, fullMark: 100 },
    { subject: '回访满意度', A: 93, fullMark: 100 },
    { subject: '整改时效', A: 82, fullMark: 100 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">质量分析</h1>
          <p className="text-gray-500 text-sm mt-1">服务质量数据分析与报告</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-500" />
            <select className="bg-transparent text-sm text-gray-700 focus:outline-none">
              <option>2024年6月</option>
              <option>2024年5月</option>
              <option>2024年4月</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
            <Download className="w-4 h-4" />
            导出报告
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">工单总量</p>
              <p className="text-3xl font-bold mt-1">{monthlyReport.totalTickets}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <p className="text-blue-100 text-xs mt-3">较上月 +12.5%</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">办结率</p>
              <p className="text-3xl font-bold mt-1">{monthlyReport.closureRate}%</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
          </div>
          <p className="text-green-100 text-xs mt-3">目标值 80%</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">平均响应时间</p>
              <p className="text-3xl font-bold mt-1">{monthlyReport.avgResponseTime}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <p className="text-amber-100 text-xs mt-3">目标值 4小时</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">综合满意度</p>
              <p className="text-3xl font-bold mt-1">{monthlyReport.satisfaction}%</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6" />
            </div>
          </div>
          <p className="text-purple-100 text-xs mt-3">较上月 +2.1%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">工单趋势</h3>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-3 h-0.5 bg-primary-600 rounded"></span>
              工单数量
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#1e3a5f"
                  strokeWidth={2}
                  dot={{ r: 0 }}
                  activeDot={{ r: 6, fill: '#f59e0b' }}
                  fill="url(#colorCount)"
                />
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0} />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">热点问题排行</h3>
          <div className="space-y-3">
            {hotIssues.map((issue) => {
              const TrendIcon = trendConfig[issue.trend].icon;
              const maxCount = hotIssues[0].count;
              const percent = (issue.count / maxCount) * 100;
              return (
                <div key={issue.rank} className="flex items-center gap-4">
                  <div
                    className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                      issue.rank <= 3 ? 'bg-accent-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {issue.rank}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700 font-medium">{issue.category}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-800">{issue.count}件</span>
                        <div className={`w-5 h-5 rounded-full ${trendConfig[issue.trend].bg} flex items-center justify-center`}>
                          <TrendIcon className={`w-3 h-3 ${trendConfig[issue.trend].color}`} />
                        </div>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${percent}%`,
                          backgroundColor:
                            issue.rank === 1
                              ? '#ef4444'
                              : issue.rank === 2
                              ? '#f59e0b'
                              : issue.rank === 3
                              ? '#3b82f6'
                              : '#94a3b8',
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">渠道分布</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={channelPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {channelPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {channelPieData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs text-gray-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">部门处理效率对比</h3>
            <Users className="w-5 h-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend />
                <Bar dataKey="tickets" name="工单总数" fill="#3d77a3" radius={[4, 4, 0, 0]} />
                <Bar dataKey="closed" name="已办结" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">服务质量雷达图</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={qualityRadarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <Radar
                  name="质量评分"
                  dataKey="A"
                  stroke="#1e3a5f"
                  fill="#1e3a5f"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">月度质量报告摘要</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-primary-50 to-white rounded-xl border border-primary-100">
              <h4 className="font-medium text-gray-800 mb-2">总体评价</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                本月服务质量整体良好，综合满意度达到{monthlyReport.satisfaction}%，较上月有所提升。工单办结率为{monthlyReport.closureRate}%，仍有提升空间。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                <p className="text-xs text-green-600 font-medium mb-1">亮点工作</p>
                <ul className="text-xs text-green-700 space-y-1">
                  <li>• 满意度持续提升</li>
                  <li>• 响应速度加快</li>
                  <li>• 整改完成率高</li>
                </ul>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                <p className="text-xs text-amber-600 font-medium mb-1">待改进项</p>
                <ul className="text-xs text-amber-700 space-y-1">
                  <li>• 餐饮服务投诉偏多</li>
                  <li>• 部分部门效率待提升</li>
                  <li>• 紧急工单响应需加快</li>
                </ul>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs text-gray-500 mb-2">关键指标达成情况</p>
              <div className="space-y-2">
                {[
                  { name: '工单办结率', value: monthlyReport.closureRate, target: 80, unit: '%' },
                  { name: '平均响应时间', value: 3.2, target: 4, unit: '小时' },
                  { name: '旅客满意度', value: monthlyReport.satisfaction, target: 90, unit: '%' },
                  { name: '整改完成率', value: 85, target: 90, unit: '%' },
                ].map((item, index) => {
                  const percent = Math.min(100, (item.value / item.target) * 100);
                  const isReached = item.value >= item.target;
                  return (
                    <div key={index}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600">{item.name}</span>
                        <span className={isReached ? 'text-green-600 font-medium' : 'text-orange-600 font-medium'}>
                          {item.value}{item.unit} / 目标{item.target}{item.unit}
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isReached ? 'bg-green-500' : 'bg-orange-500'
                          }`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-100 p-5">
        <h3 className="text-base font-semibold text-gray-800 mb-4">各部门服务质量详情</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  部门名称
                </th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  工单总数
                </th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  已办结
                </th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  办结率
                </th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  平均处理时间
                </th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  满意度
                </th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  质量评级
                </th>
              </tr>
            </thead>
            <tbody>
              {departmentData.map((dept, index) => {
                const closureRate = ((dept.closed / dept.tickets) * 100).toFixed(1);
                const rating = dept.satisfaction >= 90 ? 'A' : dept.satisfaction >= 85 ? 'B' : 'C';
                const ratingColors = {
                  A: 'bg-green-100 text-green-700',
                  B: 'bg-blue-100 text-blue-700',
                  C: 'bg-orange-100 text-orange-700',
                };
                return (
                  <tr key={index} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                          <Users className="w-4 h-4 text-primary-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center text-sm text-gray-600">{dept.tickets}</td>
                    <td className="py-3 px-4 text-center text-sm text-green-600 font-medium">{dept.closed}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${closureRate}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{closureRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center text-sm text-gray-600">{dept.avgTime}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-medium text-gray-700">{dept.satisfaction}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${ratingColors[rating as keyof typeof ratingColors]}`}>
                        {rating}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
