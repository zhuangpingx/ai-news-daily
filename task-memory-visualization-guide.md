# Task Memory 可视化功能指南

## 📅 更新日期
2026年4月19日

## 🎯 功能概述

Task Memory技能新增了**Web可视化界面**，通过HTTP服务器提供：
- **实时任务进度跟踪** - 可视化显示所有任务状态
- **RESTful API** - 程序化访问任务数据
- **响应式设计** - 适配桌面和移动端
- **自动刷新** - 每30秒更新数据
- **现代化UI** - 渐变背景、卡片布局、进度条动画

## 🚀 使用方法

### 1. 启动HTTP服务器

```bash
# 在task-memory技能目录中
cd "C:\Users\ASUS\.claude\skills\task-memory"

# 基本启动（仅本地访问）
python task_memory.py serve

# 局域网访问（手机可访问）
python task_memory.py serve --host 0.0.0.0
```

### 2. 访问Web界面

| 访问方式 | URL | 说明 |
|---------|-----|------|
| 本地访问 | http://localhost:8000 | 电脑浏览器直接访问 |
| 局域网访问 | http://192.168.1.10:8000 | 手机需在同一WiFi网络 |
| API端点 | http://localhost:8000/api/* | 程序化数据访问 |

### 3. API接口

```http
GET /api/stats
响应:
{
  "success": true,
  "data": {
    "total_tasks": 4,
    "active_tasks": 3,
    "completed_tasks": 1,
    "total_steps": 18,
    "completed_steps": 7,
    "completion_rate": 38.89,
    "current_task_id": "task_20260417_150040",
    "current_step_index": 5
  }
}

GET /api/tasks
响应:
{
  "success": true,
  "data": {
    "tasks": [
      {
        "id": "task_20260417_150040",
        "description": "任务描述",
        "steps": [...],
        "status": "active",
        "created_at": "2026-04-17T15:00:40.579961",
        "updated_at": "2026-04-18T23:57:22.722774"
      }
    ]
  }
}
```

### 4. 手机访问配置

1. **防火墙设置**（需要管理员权限）：
   ```cmd
   netsh advfirewall firewall add rule name="Task Memory HTTP Server" dir=in action=allow protocol=TCP localport=8000
   ```

2. **网络要求**：
   - 电脑和手机连接**同一WiFi网络**
   - 获取电脑IP地址：`ipconfig | findstr IPv4`
   - 在手机浏览器输入：`http://[电脑IP]:8000`

## 🎨 界面特性

### 视觉设计
- **渐变背景**：蓝紫色渐变（#667eea → #764ba2）
- **卡片布局**：阴影效果、圆角设计
- **状态指示**：彩色徽章标识任务状态
- **进度可视化**：动态进度条显示完成百分比

### 功能组件
1. **统计面板**：总任务数、进行中任务、已完成任务、完成率
2. **任务卡片**：每个任务独立卡片展示
3. **进度条**：直观显示步骤完成情况
4. **步骤详情**：展开查看每个步骤状态和备注
5. **时间信息**：创建和更新时间
6. **自动刷新**：每30秒自动更新数据
7. **响应式布局**：适配不同屏幕尺寸

### 状态标识
- 🟢 **已完成**：绿色徽章，✅ 图标
- 🔵 **进行中**：蓝色徽章，🔄 图标  
- ⚪ **待办**：灰色徽章，⏳ 图标
- 🔴 **已删除**：红色徽章，❌ 图标

## 🛠️ 技术实现

### 服务器架构
```python
# task_memory.py 新增模块
class TaskMemoryHTTPRequestHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        # 处理API请求和HTML页面
        pass

def start_http_server(host='localhost', port=8000):
    # 启动HTTP服务器
    pass
```

### 新增代码模块
1. **HTTP服务器**：基于Python `http.server` 模块
2. **请求路由**：智能识别API请求和HTML页面
3. **CORS支持**：跨域资源共享配置
4. **错误处理**：连接中断、编码异常处理
5. **实时数据**：直接从memory.json读取最新状态

### 前端技术
- **纯HTML/CSS/JavaScript**：无外部依赖
- **响应式设计**：CSS Grid + Flexbox布局
- **动态更新**：JavaScript Fetch API获取数据
- **现代化CSS**：CSS变量、阴影、渐变、过渡动画

## 🔧 故障排除

### 常见问题

#### 1. "打不开"服务器
```bash
# 检查端口占用
netstat -ano | findstr :8000

# 终止现有进程
wmic process where ProcessId=[PID] delete

# 重新启动
python task_memory.py serve --host 0.0.0.0
```

#### 2. 手机无法访问
- 确认防火墙规则已添加
- 检查电脑和手机在同一网络
- 验证IP地址：`ipconfig | findstr IPv4`
- 测试连通性：`ping [手机IP]`

#### 3. 编码问题
- 服务器使用UTF-8编码
- HTML页面指定 `<meta charset="UTF-8">`
- JSON响应正确编码中文字符

#### 4. CORS错误
```python
# 服务器已配置CORS头
self.send_header('Access-Control-Allow-Origin', '*')
self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
```

### 日志查看
```bash
# 服务器日志位于
"C:\Users\ASUS\AppData\Local\Temp\claude\C--Users-ASUS\[session-id]\tasks\[task-id].output"
```

## 📊 与传统方式对比

### 优势对比
| 特性 | 传统CLI | Web可视化 |
|------|---------|-----------|
| **直观性** | 文字日志 | 图形界面、进度条 |
| **实时性** | 手动刷新 | 自动30秒刷新 |
| **访问性** | 本地终端 | 浏览器、手机可访问 |
| **数据查看** | 命令行输出 | 分类统计、可视化 |
| **Token使用** | 较多（文字描述） | 较少（API数据） |

### 适用场景
- **开发过程**：实时跟踪任务进度
- **团队协作**：分享任务状态链接
- **演示展示**：可视化任务完成情况
- **远程监控**：通过手机查看进度

## 🔄 工作流程集成

### 与Claude Code集成
1. **计划任务**：
   ```bash
   /task-memory plan "功能开发" "设计" "编码" "测试"
   ```

2. **更新进度**：
   ```bash
   /task-memory update --status completed --note "设计完成"
   ```

3. **查看进度**：
   - CLI：`/task-memory list`
   - Web：http://localhost:8000
   - API：`curl http://localhost:8000/api/stats`

### 自动化建议
```bash
# 启动Claude时自动启动服务器
# 在.claude/settings.json中添加SessionStart钩子
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "python \"C:\\Users\\ASUS\\.claude\\skills\\task-memory\\task_memory.py\" serve --host 0.0.0.0",
            "timeout": 10,
            "statusMessage": "启动Task Memory可视化服务器..."
          }
        ]
      }
    ]
  }
}
```

## 📈 未来增强

### 计划功能
1. **任务编辑**：通过Web界面修改任务
2. **实时通知**：任务完成时推送通知
3. **数据导出**：导出为CSV/PDF格式
4. **权限控制**：密码保护访问
5. **多语言**：支持中英文界面

### 技术优化
1. **性能优化**：WebSocket实时推送
2. **离线支持**：PWA应用缓存
3. **主题定制**：暗色/亮色主题切换
4. **图表增强**：更多数据可视化图表

## 🎯 总结

Task Memory可视化功能将原本的命令行工具升级为：
- **用户友好**：直观的图形界面
- **多端访问**：支持手机、平板、电脑
- **实时监控**：自动刷新保持数据最新
- **节省Token**：减少文字描述，使用API数据
- **易于集成**：RESTful API支持程序化访问

**访问地址**：http://localhost:8000  
**API文档**：内置于Web界面中  
**源代码**：`C:\Users\ASUS\.claude\skills\task-memory\task_memory.py`

---

*最后更新：2026-04-19*  
*版本：1.0.0*  
*作者：Claude Code*