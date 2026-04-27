# Task Memory 技能完整指南

## 📅 更新日期
2026年4月19日（新增Web可视化功能）

## 🎯 概述

Task Memory是一个**自动任务推进和记忆管理系统**，专门为Claude Code设计。它提供：

- **任务规划与跟踪** - 结构化分解任务为步骤
- **自动进度更新** - 系统化记录工作进展  
- **记忆持久化** - JSON存储任务状态，Markdown日志
- **可视化界面** - Web仪表板实时查看进度
- **API接口** - 程序化访问任务数据

## 🚀 核心功能

### 1. 基础任务管理
- `plan` - 创建新任务并分解步骤
- `update` - 更新步骤状态和备注
- `log` - 添加详细日志条目
- `list` - 查看所有任务
- `show` - 显示当前任务详情
- `prune` - 清理旧任务释放空间
- `genlog` - 生成完整执行日志

### 2. 自动推进系统
- `auto` - 计划任务并准备自动推进
- `autostart` - 自动启动会话任务（如无当前任务）

### 3. Web可视化（2026/04/19新增）
- HTTP服务器提供实时仪表板
- RESTful API接口
- 响应式设计支持手机访问
- 30秒自动刷新数据

## 📋 快速开始

### 安装与设置
Task Memory已作为Claude Code全局技能安装：
```
技能路径：C:\Users\ASUS\.claude\skills\task-memory
```

### 基本工作流
```bash
# 1. 计划新任务
/task-memory plan "开发用户认证系统" "设计数据库" "实现API" "编写前端" "测试部署"

# 2. 更新进度
/task-memory update --status in_progress --note "开始设计数据库架构"
/task-memory update --status completed --note "数据库设计完成"

# 3. 添加日志
/task-memory log "发现现有认证系统的安全漏洞"

# 4. 查看状态
/task-memory list
/task-memory show

# 5. 生成报告
/task-memory genlog
```

## 🔧 详细命令参考

### `plan` - 创建任务计划
```bash
/task-memory plan "任务描述" "步骤1" "步骤2" "步骤3" ...
```
**参数**：
- 第一个参数：任务描述
- 后续参数：任务步骤（至少1个）

**示例**：
```bash
/task-memory plan "重构API服务" \
  "分析现有代码" \
  "设计新架构" \
  "实现核心功能" \
  "编写单元测试" \
  "性能优化"
```

### `update` - 更新步骤状态
```bash
/task-memory update --status [pending|in_progress|completed] --note "备注信息"
```
**状态说明**：
- `pending`：待办（默认）
- `in_progress`：进行中
- `completed`：已完成

**自动推进**：标记步骤为`completed`后，系统自动推进到下一步

### `log` - 添加日志条目
```bash
/task-memory log "详细的日志信息，包含技术细节和发现的问题"
```
日志会被记录到`execution_log.md`，便于后续查阅和分析。

### `list` - 查看任务列表
显示所有任务的概要信息：
- 任务ID和描述
- 当前状态（进行中/已完成/待办）
- 创建和更新时间
- 步骤完成情况

### `show` - 显示任务详情
显示当前活动任务的完整详情：
- 所有步骤及状态
- 每个步骤的备注和更新时间
- 任务总体进度百分比

### `prune` - 清理记忆
```bash
/task-memory prune --max-tasks 10
```
保留最近N个任务，清理旧任务释放存储空间。

### `genlog` - 生成执行日志
生成格式化的Markdown日志文件（`execution_log.md`），包含：
- 所有任务的完整历史
- 每个步骤的状态和备注
- 时间线视图

## 🤖 自动使用规范

根据用户的记忆配置，Task Memory应该**自动集成到所有软件工程任务中**：

### 自动工作流要求
1. **开始新任务时**必须调用：
   ```bash
   /task-memory plan "任务描述" "步骤1" "步骤2" ...
   ```

2. **完成每个实质性步骤**时必须调用：
   ```bash
   /task-memory update --status completed --note "完成说明"
   ```

3. **重要发现或决策**必须记录：
   ```bash
   /task-memory log "发现的问题或决策细节"
   ```

4. **任务完成后**可清理：
   ```bash
   /task-memory prune --max-tasks 10
   ```

### 为什么需要自动化
- **避免手动记录**：系统化跟踪工作进度
- **确保进度被记录**：每个步骤都有明确的状态更新
- **便于回顾分析**：完整的执行日志可供后续查阅
- **集成Claude工作流**：与Claude Code任务系统无缝对接

## 🌐 Web可视化功能（新增）

### 启动HTTP服务器
```bash
# 本地访问（默认）
cd "C:\Users\ASUS\.claude\skills\task-memory"
python task_memory.py serve

# 局域网访问（手机可访问）
python task_memory.py serve --host 0.0.0.0
```

### 访问方式
| 类型 | URL | 说明 |
|------|-----|------|
| Web界面 | http://localhost:8000 | 可视化仪表板 |
| 手机访问 | http://192.168.1.10:8000 | 需同一WiFi网络 |
| API统计 | http://localhost:8000/api/stats | 统计数据JSON |
| API任务 | http://localhost:8000/api/tasks | 任务列表JSON |

### 界面特性
- **现代化设计**：渐变背景、卡片布局、阴影效果
- **实时数据**：30秒自动刷新
- **进度可视化**：动态进度条显示完成百分比
- **状态标识**：彩色徽章标识不同状态
- **响应式布局**：适配桌面和移动端
- **详细视图**：展开查看每个步骤的备注和时间

### API接口文档
```http
GET /api/stats
响应：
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
响应：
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

### 手机访问配置
1. **防火墙设置**（管理员权限）：
   ```cmd
   netsh advfirewall firewall add rule name="Task Memory HTTP Server" dir=in action=allow protocol=TCP localport=8000
   ```

2. **网络要求**：
   - 电脑和手机连接同一WiFi
   - 获取电脑IP：`ipconfig | findstr IPv4`
   - 手机访问：`http://[电脑IP]:8000`

## 📁 文件结构

### 核心文件
```
C:\Users\ASUS\.claude\skills\task-memory\
├── task_memory.py          # 主程序（含HTTP服务器）
├── SKILL.md               # 技能描述文档
├── memory.json            # 任务数据存储（JSON格式）
├── execution_log.md       # 执行日志（Markdown格式）
├── server.log            # HTTP服务器日志
└── main.py               # 入口脚本
```

### 数据格式说明

**memory.json** 结构：
```json
{
  "current_task_id": "task_20260417_150040",
  "current_step_index": 1,
  "tasks": [
    {
      "id": "task_20260417_150040",
      "description": "任务描述",
      "steps": [
        {
          "id": "step_1",
          "description": "步骤描述",
          "status": "completed",
          "created_at": "2026-04-17T15:00:40.579961",
          "updated_at": "2026-04-18T23:57:22.722774",
          "note": "步骤备注"
        }
      ],
      "created_at": "2026-04-17T15:00:40.579961",
      "updated_at": "2026-04-18T23:57:22.722774",
      "status": "active"
    }
  ]
}
```

**execution_log.md** 格式：
```markdown
# Task Execution Log
Generated: 2026-04-18T23:57:49.108416

## Task: 任务名称
- ID: task_20260417_150040
- Status: active
- Created: 2026-04-17T15:00:40.579961
- Updated: 2026-04-18T23:57:22.722774

### Steps:
1. **步骤名称** - completed
   Note: 步骤详细备注
   Updated: 2026-04-18T23:57:22.722774
```

## 🔗 与Claude Code集成

### 最佳实践
1. **开始Claude会话时**：
   ```bash
   /task-memory autostart --desc "Claude开发会话"
   ```

2. **执行复杂任务时**：
   ```bash
   # 先规划
   /task-memory plan "修复登录bug" "重现问题" "分析原因" "编写修复" "测试验证"
   
   # 逐步更新
   /task-memory update --status in_progress --note "正在重现问题..."
   /task-memory update --status completed --note "问题已重现，发现是cookie过期时间设置错误"
   ```

3. **查看进度时**：
   - CLI：`/task-memory list` 或 `/task-memory show`
   - Web：http://localhost:8000
   - API：`curl http://localhost:8000/api/stats`

### 自动启动配置
在`.claude/settings.json`中添加SessionStart钩子：
```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "python \"C:\\Users\\ASUS\\.claude\\skills\\task-memory\\task_memory.py\" autostart --desc \"Claude开发会话\"",
            "timeout": 10,
            "statusMessage": "启动Task Memory会话跟踪..."
          }
        ]
      }
    ]
  }
}
```

## 🛠️ 故障排除

### 常见问题

#### 1. 技能无法调用
```bash
# 检查技能是否安装
claude skill list | grep task-memory

# 重新加载技能
claude skill reload task-memory
```

#### 2. 服务器无法启动
```bash
# 检查端口占用
netstat -ano | findstr :8000

# 终止现有进程
wmic process where ProcessId=[PID] delete

# 重新启动
python task_memory.py serve --host 0.0.0.0
```

#### 3. 手机无法访问
- 确认防火墙规则已添加
- 检查电脑和手机在同一网络
- 验证IP地址：`ipconfig | findstr IPv4`
- 测试连通性：`ping [手机IP]`

#### 4. 数据损坏
```bash
# 备份现有数据
cp memory.json memory.json.backup

# 检查JSON格式
python -m json.tool memory.json

# 如果损坏，从日志重建
/task-memory genlog
```

### 日志位置
- **服务器日志**：`C:\Users\ASUS\AppData\Local\Temp\claude\C--Users-ASUS\[session-id]\tasks\[task-id].output`
- **访问日志**：`server.log`（技能目录中）
- **执行日志**：`execution_log.md`

## 📊 使用场景示例

### 场景1：功能开发
```bash
# 规划
/task-memory plan "实现用户个人资料页面" \
  "设计UI组件" \
  "创建API端点" \
  "前端集成" \
  "测试验证" \
  "部署上线"

# 开发过程更新
/task-memory update --status in_progress --note "设计组件库中..."
/task-memory log "决定使用Tailwind CSS简化样式开发"
/task-memory update --status completed --note "UI组件设计完成"
```

### 场景2：Bug修复
```bash
# 规划修复流程
/task-memory plan "修复支付失败问题" \
  "重现问题" \
  "分析日志" \
  "定位根本原因" \
  "编写修复代码" \
  "测试修复" \
  "部署验证"

# 实时跟踪
/task-memory update --status in_progress --note "正在分析服务器日志..."
/task-memory log "发现第三方支付API响应超时问题"
/task-memory update --status completed --note "问题定位完成，需要增加超时重试机制"
```

### 场景3：团队协作
```bash
# 共享进度链接
echo "实时任务进度：http://192.168.1.10:8000"

# API集成
curl http://localhost:8000/api/stats | jq '.data.completion_rate'

# 生成报告
/task-memory genlog
# 分享execution_log.md给团队成员
```

## 🎯 最佳实践建议

### 任务规划
1. **拆解要具体**：步骤应该是可执行的具体行动
2. **规模适中**：每个步骤应在2-4小时内完成
3. **包含验证**：每个功能开发后应有测试步骤
4. **预估时间**：在备注中记录实际耗时，便于后续估算

### 进度更新
1. **及时更新**：完成步骤后立即更新状态
2. **详细备注**：记录关键发现、决策和问题
3. **状态准确**：正确使用pending/in_progress/completed
4. **日志补充**：重要的技术细节用log命令记录

### 可视化利用
1. **实时监控**：开发时保持浏览器打开仪表板
2. **团队共享**：通过局域网IP共享进度链接
3. **API集成**：其他工具可通过API获取进度数据
4. **移动查看**：通过手机随时查看任务状态

## 🔮 未来发展方向

### 计划功能
1. **任务编辑**：通过Web界面修改任务描述和步骤
2. **实时通知**：任务完成时推送桌面/手机通知
3. **数据导出**：导出为CSV/PDF格式报告
4. **权限控制**：密码保护访问和API密钥
5. **多语言支持**：中英文界面切换
6. **图表增强**：更多数据可视化图表类型

### 技术优化
1. **性能优化**：WebSocket替代轮询实现实时推送
2. **离线支持**：PWA应用支持离线查看
3. **主题定制**：暗色/亮色主题切换
4. **数据库后端**：可选SQLite/PostgreSQL存储
5. **插件系统**：第三方扩展支持

## 💡 小贴士

### 效率提升
- 使用`auto`命令快速开始自动推进任务
- 设置SessionStart钩子自动启动会话跟踪
- 将常用任务模板保存为脚本
- 使用API集成到现有工作流中

### 故障预防
- 定期使用`prune`清理旧任务
- 备份`memory.json`重要数据
- 检查`execution_log.md`的完整性
- 监控服务器日志中的错误信息

### 协作技巧
- 通过Web界面共享实时进度
- 使用`log`命令记录重要决策依据
- 生成`execution_log.md`作为工作交接文档
- 利用API将进度集成到项目管理工具

## 📞 支持与反馈

### 问题报告
1. 检查`server.log`和`execution_log.md`
2. 尝试`/task-memory list`查看任务状态
3. 重启HTTP服务器：`python task_memory.py serve`
4. 如有数据问题，从备份恢复`memory.json`

### 技能路径
```
主程序：C:\Users\ASUS\.claude\skills\task-memory\task_memory.py
数据文件：memory.json, execution_log.md
Web界面：http://localhost:8000
API文档：内置于Web界面
```

### 版本信息
- **当前版本**：1.0.0（含Web可视化）
- **最后更新**：2026年4月19日
- **主要功能**：任务管理、自动推进、Web可视化、API接口
- **兼容性**：Claude Code全局技能，Python 3.8+

---

*文档维护：Claude Code*  
*最后更新：2026-04-19*  
*版本：1.0.0*