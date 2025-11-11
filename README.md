# 个人博客网站

一个简洁美观的个人博客网站，使用纯 HTML、CSS 和 JavaScript 构建，可以轻松部署到 Cloudflare Pages。

## 功能特性

- 📱 响应式设计，支持移动端和桌面端
- 🎨 现代化的 UI 设计
- 📝 博客文章展示和详情页
- 👤 关于页面
- 📧 联系表单
- 🚀 单页应用（SPA）架构
- ⚡ 快速加载，无需构建步骤

## 文件结构

```
.
├── index.html      # 主 HTML 文件
├── styles.css      # 样式文件
├── script.js       # JavaScript 逻辑
└── README.md       # 说明文档
```

## 本地运行

1. 克隆或下载项目文件
2. 使用本地服务器打开 `index.html`
   - 使用 Python: `python -m http.server 8000`
   - 使用 Node.js: `npx serve`
   - 或直接使用 VS Code 的 Live Server 扩展

## 部署到 Cloudflare Pages

### 方法一：通过 GitHub 部署（推荐）

1. **创建 GitHub 仓库**
   - 在 GitHub 上创建一个新仓库
   - 将所有文件推送到仓库

2. **连接 Cloudflare Pages**
   - 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
   - 进入 "Pages" 部分
   - 点击 "创建项目"
   - 选择 "连接到 Git"
   - 授权并选择你的 GitHub 仓库

3. **配置构建设置**
   - 项目名称：自定义你的项目名称
   - 生产分支：`main` 或 `master`
   - 构建设置：
     - 构建命令：留空（纯静态网站不需要构建）
     - 构建输出目录：`/`（根目录）

4. **部署**
   - 点击 "保存并部署"
   - Cloudflare 会自动部署你的网站
   - 部署完成后会提供一个 `*.pages.dev` 域名

### 方法二：直接上传

1. 登录 Cloudflare Dashboard
2. 进入 Pages 部分
3. 点击 "创建项目" → "直接上传"
4. 上传项目文件夹
5. 点击 "部署站点"

## 自定义域名

1. 在 Cloudflare Pages 项目设置中
2. 进入 "自定义域名" 部分
3. 添加你的域名
4. 按照提示配置 DNS 记录

## 自定义内容

### 修改博客文章

编辑 `script.js` 文件中的 `blogPosts` 数组：

```javascript
const blogPosts = [
    {
        id: 1,
        title: '你的文章标题',
        date: '2024-01-15',
        excerpt: '文章摘要',
        tags: ['标签1', '标签2'],
        content: `
            <h2>标题</h2>
            <p>文章内容...</p>
        `
    },
    // 添加更多文章...
];
```

### 修改个人信息

编辑 `index.html` 中的关于页面和联系信息部分。

### 修改样式

编辑 `styles.css` 文件，可以修改颜色、字体、布局等。CSS 变量在文件顶部定义：

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* 更多变量... */
}
```

## 注意事项

- 联系表单目前只是前端演示，实际部署时需要配置后端服务或使用第三方表单服务（如 Formspree、Netlify Forms 等）
- 所有博客文章数据存储在 JavaScript 中，如果需要更复杂的内容管理，可以考虑使用 Headless CMS
- 网站是纯静态的，非常适合部署在 Cloudflare Pages 上

## 许可证

MIT License - 可自由使用和修改

## 支持

如有问题或建议，欢迎提交 Issue 或 Pull Request。
