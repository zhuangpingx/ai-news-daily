import { getDailyData } from '@/lib/fetchData';
import { format } from 'date-fns';
import { AINewsItem } from '@/lib/fetchData';

export default async function Home() {
  const data = await getDailyData();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 头部 */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                AI Daily Digest
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                每日更新的AI资讯：热门开源项目、最新技术文章、研究进展
              </p>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              最后更新: {format(new Date(), 'yyyy-MM-dd HH:mm')}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">GitHub热门仓库</h3>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              {data.filter(item => item.source === 'github').length}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">今日收录</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI新闻文章</h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
              {data.filter(item => item.source === 'rss').length}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">今日收录</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">总计</h3>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
              {data.length}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">条资讯</p>
          </div>
        </div>

        {/* 数据列表 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">今日AI资讯</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              精选15条（8个热门仓库 + 7条最新新闻），按时间排序，每日自动更新
            </p>
          </div>

          {data.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">正在加载数据...</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {data.map((item) => (
                <li key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-6 py-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.source === 'github'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                              : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          }`}>
                            {item.source === 'github' ? 'GitHub' : '新闻'}
                          </span>
                          {item.source === 'github' && item.stars && (
                            <span className="inline-flex items-center gap-1 text-yellow-600 dark:text-yellow-400 text-sm">
                              <span>★</span>
                              <span>{item.stars.toLocaleString()}</span>
                            </span>
                          )}
                          {item.source === 'github' && item.language && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                              {item.language}
                            </span>
                          )}
                          <span className="text-gray-500 dark:text-gray-400 text-sm ml-auto">
                            {format(new Date(item.date), 'MM-dd HH:mm')}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 页脚说明 */}
        <div className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>数据来源：GitHub API、AI相关RSS订阅 • 更新时间：每日凌晨自动刷新</p>
          <p className="mt-2">本网站为响应式设计，支持手机和电脑访问</p>
        </div>
      </main>
    </div>
  );
}
