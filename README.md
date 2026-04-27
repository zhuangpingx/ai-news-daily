# AI Daily Digest

一个集中展示当日最新AI信息的网站，包括热门开源项目、最新技术文章和研究进展。网站支持手机和电脑访问，每日自动更新。

## 功能特性

- 🔥 **每日自动更新**：通过GitHub Actions定时抓取最新数据
- 📱 **响应式设计**：完美适配手机和电脑浏览器
- 🚀 **实时数据**：从GitHub和AI新闻源获取最新内容
- 🎨 **现代化界面**：使用Next.js和Tailwind CSS构建
- ⚡ **高性能**：服务端渲染，快速加载

## 数据来源

1. **GitHub热门仓库**：搜索AI相关的热门开源项目
2. **AI新闻RSS**：
   - Towards Data Science
   - AI Weekly
   - AWS Blog (AI相关内容)

## 本地开发

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 环境变量

创建 `.env.local` 文件：

```env
# GitHub API令牌（可选，提高请求限制）
GITHUB_TOKEN=your_github_token_here
```

### 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm start
```

## 部署

### Vercel（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-daily-digest)

1. 将项目推送到GitHub
2. 在Vercel中导入项目
3. 添加环境变量 `GITHUB_TOKEN`（可选）
4. 部署完成

### 其他平台

也支持部署到Netlify、Railway等支持Next.js的平台。

## 自动更新

项目配置了GitHub Actions工作流，每天UTC时间0点自动运行数据更新脚本。

如需手动触发更新：
1. 进入GitHub仓库的Actions页面
2. 选择"Daily Data Update"工作流
3. 点击"Run workflow"

## 自定义配置

### 修改数据源

编辑 `lib/fetchData.ts` 文件：

- 修改GitHub搜索关键词
- 添加或移除RSS订阅源
- 调整数据过滤规则

### 修改样式

项目使用Tailwind CSS，可以直接修改组件类名或编辑 `app/globals.css`。

### 添加新功能

- **数据库存储**：将数据保存到数据库（如PostgreSQL、MongoDB）
- **用户收藏**：添加用户认证和收藏功能
- **邮件订阅**：每日推送精选内容到邮箱
- **更多数据源**：添加Arxiv、Hugging Face等AI平台

## 项目结构

```
ai-daily-digest/
├── app/                    # Next.js App Router
│   ├── api/               # API路由
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── lib/                   # 工具函数
│   └── fetchData.ts       # 数据抓取逻辑
├── scripts/               # 脚本
│   └── update-data.js     # 数据更新脚本
├── .github/workflows/     # GitHub Actions
│   └── daily-update.yml   # 每日更新工作流
└── public/                # 静态资源
```

## 许可证

MIT

## 贡献

欢迎提交Issue和Pull Request！

1. Fork项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建Pull Request
