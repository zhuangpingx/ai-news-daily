#!/usr/bin/env node

/**
 * 每日数据更新脚本
 * 可以配置为cron job每天运行，刷新数据缓存
 */

const axios = require('axios');
const Parser = require('rss-parser');

async function fetchGitHubRepos() {
  console.log('Fetching GitHub repos...');

  const token = process.env.GITHUB_TOKEN;
  const headers = {
    'Accept': 'application/vnd.github.v3+json'
  };

  if (token) {
    headers['Authorization'] = `token ${token}`;
  }

  try {
    const response = await axios.get('https://api.github.com/search/repositories', {
      params: {
        q: 'AI artificial-intelligence machine-learning deep-learning lang:javascript lang:python lang:typescript lang:java lang:go',
        sort: 'stars',
        order: 'desc',
        per_page: 30
      },
      headers
    });

    console.log(`Fetched ${response.data.items.length} GitHub repos`);
    return response.data.items;
  } catch (error) {
    console.error('Error fetching GitHub repos:', error.message);
    return [];
  }
}

async function fetchRSSNews() {
  console.log('Fetching RSS news...');

  const rssFeeds = [
    'https://towardsdatascience.com/feed',
    'https://aiweekly.co/issues.rss',
    'https://feeds.feedburner.com/AmazonWebServicesBlog',
  ];

  const parser = new Parser();
  const allNews = [];

  for (const feedUrl of rssFeeds) {
    try {
      const feed = await parser.parseURL(feedUrl);
      console.log(`Fetched ${feed.items?.length || 0} items from ${feedUrl}`);

      feed.items?.slice(0, 15).forEach(item => {
        const title = item.title || 'No title';
        const description = item.contentSnippet || item.content || 'No description';
        const url = item.link || '#';
        const date = item.isoDate || new Date().toISOString();

        const aiKeywords = ['AI', 'artificial intelligence', 'machine learning', 'deep learning', 'neural network', 'GPT', 'LLM', 'agent'];
        const hasAIKeyword = aiKeywords.some(keyword =>
          title.toLowerCase().includes(keyword.toLowerCase()) ||
          description.toLowerCase().includes(keyword.toLowerCase())
        );

        if (hasAIKeyword) {
          allNews.push({
            title,
            description: description.substring(0, 200) + '...',
            url,
            date,
            source: 'rss'
          });
        }
      });
    } catch (error) {
      console.error(`Error fetching RSS feed ${feedUrl}:`, error.message);
      continue;
    }
  }

  console.log(`Filtered ${allNews.length} AI-related news items`);
  return allNews;
}

async function updateData() {
  console.log('Starting daily data update...');
  console.log('Date:', new Date().toISOString());

  const [repos, news] = await Promise.all([
    fetchGitHubRepos(),
    fetchRSSNews()
  ]);

  const allData = [...repos, ...news];
  console.log(`Total items fetched: ${allData.length}`);

  // 这里可以添加数据存储逻辑，比如保存到数据库或文件
  // 目前只是打印摘要
  console.log('\n=== Update Summary ===');
  console.log(`GitHub Repos: ${repos.length}`);
  console.log(`AI News: ${news.length}`);
  console.log(`Total: ${allData.length}`);
  console.log('=====================\n');

  console.log('Update completed successfully');
}

// 如果直接运行此脚本
if (require.main === module) {
  updateData().catch(error => {
    console.error('Update failed:', error);
    process.exit(1);
  });
}

module.exports = { updateData };