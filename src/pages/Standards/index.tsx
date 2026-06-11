import { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  FileText,
  Copy,
  Check,
  BookMarked,
  MessageSquareText,
  Target,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

type TabType = 'standards' | 'templates';

const Standards = () => {
  const [activeTab, setActiveTab] = useState<TabType>('standards');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [standardSearch, setStandardSearch] = useState('');
  const [templateSearch, setTemplateSearch] = useState('');
  const { serviceStandards, replyTemplates } = useAppStore();

  const categories = [...new Set(serviceStandards.map((s) => s.category))];

  const filteredStandards = useMemo(() => {
    return serviceStandards.filter((s) => {
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      if (standardSearch) {
        const keyword = standardSearch.toLowerCase();
        return (
          s.title.toLowerCase().includes(keyword) ||
          s.content.toLowerCase().includes(keyword)
        );
      }
      return true;
    });
  }, [serviceStandards, selectedCategory, standardSearch]);

  const filteredTemplates = useMemo(() => {
    if (!templateSearch) return replyTemplates;
    const keyword = templateSearch.toLowerCase();
    return replyTemplates.filter(
      (t) =>
        t.title.toLowerCase().includes(keyword) ||
        t.content.toLowerCase().includes(keyword)
    );
  }, [replyTemplates, templateSearch]);

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">服务标准</h1>
          <p className="text-gray-500 text-sm mt-1">服务规范查询与答复模板管理</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100">
          <div className="flex">
            <button
              onClick={() => setActiveTab('standards')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'standards'
                  ? 'text-primary-600 border-primary-600 bg-primary-50/50'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              服务标准
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'templates'
                  ? 'text-primary-600 border-primary-600 bg-primary-50/50'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <MessageSquareText className="w-4 h-4" />
              答复模板
            </button>
          </div>
        </div>

        {activeTab === 'standards' ? (
          <div className="flex">
            <div className="w-56 border-r border-gray-100 p-4 bg-gray-50">
              <h3 className="text-sm font-medium text-gray-700 mb-3">分类目录</h3>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-primary-100 text-primary-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4" />
                    全部标准
                  </div>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === cat
                        ? 'bg-primary-100 text-primary-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      {cat}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 p-6">
              <div className="relative mb-6">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={standardSearch}
                  onChange={(e) => setStandardSearch(e.target.value)}
                  placeholder="搜索服务标准标题或内容..."
                  className="w-full h-10 pl-10 pr-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                />
              </div>

              <div className="space-y-4">
                {filteredStandards.map((standard) => (
                  <div
                    key={standard.id}
                    className="border border-gray-100 rounded-xl p-5 hover:border-primary-200 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="inline-block px-2 py-0.5 text-xs font-medium text-primary-600 bg-primary-50 rounded mb-2">
                          {standard.category}
                        </span>
                        <h3 className="text-base font-semibold text-gray-800">{standard.title}</h3>
                      </div>
                      {standard.kpi && (
                        <div className="flex items-center gap-1 px-3 py-1.5 bg-green-50 rounded-lg">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-xs font-medium text-green-700">{standard.kpi}</span>
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                      {standard.content}
                    </div>
                  </div>
                ))}
                {filteredStandards.length === 0 && (
                  <div className="py-16 text-center">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-400">暂无匹配的服务标准</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="relative mb-6 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={templateSearch}
                onChange={(e) => setTemplateSearch(e.target.value)}
                placeholder="搜索答复模板标题或内容..."
                className="w-full h-10 pl-10 pr-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="border border-gray-100 rounded-xl p-5 hover:border-primary-200 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="inline-block px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded mb-2">
                        {template.category}
                      </span>
                      <h3 className="text-base font-semibold text-gray-800">{template.title}</h3>
                    </div>
                    <button
                      onClick={() => handleCopy(template.content, template.id)}
                      className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                      title="复制模板"
                    >
                      {copiedId === template.id ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <div className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-3 line-clamp-4">
                    {template.content}
                  </div>
                </div>
              ))}
            </div>
            {filteredTemplates.length === 0 && (
              <div className="py-16 text-center">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400">暂无匹配的答复模板</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Standards;
