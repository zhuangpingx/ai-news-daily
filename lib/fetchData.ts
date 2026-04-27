import axios from 'axios';
import Parser from 'rss-parser';
import { format } from 'date-fns';

// 定义数据接口
export interface AINewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  source: 'github' | 'rss';
  date: string;
  stars?: number;
  language?: string;
}

// GitHub仓库接口
interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
}

// RSS条目接口
interface RSSItem {
  title: string;
  link: string;
  contentSnippet?: string;
  isoDate?: string;
}

// 获取GitHub上流行的AI相关仓库
export async function fetchGitHubRepos(): Promise<AINewsItem[]> {
  try {
    // 搜索AI相关的仓库，按星标排序
    const response = await axios.get('https://api.github.com/search/repositories', {
      params: {
        q: 'AI artificial-intelligence machine-learning deep-learning lang:javascript lang:python lang:typescript lang:java lang:go',
        sort: 'stars',
        order: 'desc',
        per_page: 20
      },
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        // 如果没有token，匿名请求限制较低
        // 'Authorization': `token ${process.env.GITHUB_TOKEN}`
      }
    });

    const repos: GitHubRepo[] = response.data.items;

    return repos.map(repo => ({
      id: `github-${repo.id}`,
      title: repo.full_name,
      description: repo.description || 'No description',
      url: repo.html_url,
      source: 'github',
      date: repo.updated_at,
      stars: repo.stargazers_count,
      language: repo.language || 'Unknown'
    }));
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}

// 获取AI相关的RSS新闻
export async function fetchRSSNews(): Promise<AINewsItem[]> {
  const rssFeeds = [
    'https://towardsdatascience.com/feed', // Towards Data Science
    'https://aiweekly.co/issues.rss', // AI Weekly
    'https://feeds.feedburner.com/AmazonWebServicesBlog', // AWS Blog (AI相关)
  ];

  const parser = new Parser();
  const allNews: AINewsItem[] = [];

  for (const feedUrl of rssFeeds) {
    try {
      const feed = await parser.parseURL(feedUrl);

      feed.items?.slice(0, 10).forEach(item => {
        // 过滤出AI相关的内容
        const title = item.title || 'No title';
        const description = item.contentSnippet || item.content || 'No description';
        const url = item.link || '#';
        const date = item.isoDate || new Date().toISOString();

        // 简单的AI关键词过滤
        const aiKeywords = ['AI', 'artificial intelligence', 'machine learning', 'deep learning', 'neural network', 'GPT', 'LLM', 'agent'];
        const hasAIKeyword = aiKeywords.some(keyword =>
          title.toLowerCase().includes(keyword.toLowerCase()) ||
          description.toLowerCase().includes(keyword.toLowerCase())
        );

        if (hasAIKeyword) {
          allNews.push({
            id: `rss-${Date.now()}-${Math.random()}`,
            title,
            description: description.substring(0, 200) + '...',
            url,
            source: 'rss',
            date
          });
        }
      });
    } catch (error) {
      console.error(`Error fetching RSS feed ${feedUrl}:`, error);
      continue;
    }
  }

  // 按日期排序
  return allNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 30);
}

// 获取所有数据（精选15条）
export async function fetchAllData(): Promise<AINewsItem[]> {
  const [repos, news] = await Promise.all([
    fetchGitHubRepos(),
    fetchRSSNews()
  ]);

  // 方案2：分类平衡 - GitHub前8个星标最高，RSS前7个最新
  const topGitHub = repos.slice(0, 8);
  const topRSS = news.slice(0, 7);

  // 合并并按日期排序
  const allData = [...topGitHub, ...topRSS];
  return allData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// 获取当天数据（缓存版）
let cachedData: AINewsItem[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 60 * 60 * 1000; // 1小时缓存

export async function getDailyData(): Promise<AINewsItem[]> {
  const now = Date.now();

  if (cachedData && (now - cacheTimestamp) < CACHE_DURATION) {
    return cachedData;
  }

  cachedData = await fetchAllData();
  cacheTimestamp = now;
  return cachedData;
}