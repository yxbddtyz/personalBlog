// 博客文章数据
const blogPosts = [
    {
        id: 1,
        title: '欢迎来到我的博客',
        date: '2024-01-15',
        excerpt: '这是我的第一篇博客文章，介绍这个博客的创建初衷和未来计划。',
        tags: ['博客', '介绍'],
        content: `
            <h2>欢迎</h2>
            <p>欢迎来到我的个人博客！这是一个全新的开始，我将在这里分享我的技术学习、项目经验和生活感悟。</p>
            
            <h2>关于这个博客</h2>
            <p>这个博客使用纯 HTML、CSS 和 JavaScript 构建，部署在 Cloudflare Pages 上。它展示了如何创建一个简单而优雅的个人博客网站。</p>
            
            <h2>未来计划</h2>
            <p>我计划在这个博客上分享：</p>
            <ul>
                <li>技术教程和最佳实践</li>
                <li>项目开发经验</li>
                <li>学习心得和思考</li>
                <li>生活感悟</li>
            </ul>
            
            <p>感谢你的访问，希望你能在这里找到有价值的内容！</p>
        `
    },
    {
        id: 2,
        title: '如何部署网站到 Cloudflare Pages',
        date: '2024-01-20',
        excerpt: '详细介绍如何将静态网站部署到 Cloudflare Pages，包括步骤和注意事项。',
        tags: ['部署', 'Cloudflare', '教程'],
        content: `
            <h2>什么是 Cloudflare Pages？</h2>
            <p>Cloudflare Pages 是一个 JAMstack 平台，可以快速部署静态网站和前端应用。它提供全球 CDN、自动 HTTPS 和 Git 集成。</p>
            
            <h2>部署步骤</h2>
            <h3>1. 准备项目</h3>
            <p>确保你的项目包含所有必要的文件（HTML、CSS、JS 等）。</p>
            
            <h3>2. 创建 GitHub 仓库</h3>
            <p>将你的项目推送到 GitHub 仓库。</p>
            
            <h3>3. 连接 Cloudflare Pages</h3>
            <p>在 Cloudflare Dashboard 中：</p>
            <ul>
                <li>进入 Pages 部分</li>
                <li>点击 "创建项目"</li>
                <li>连接你的 GitHub 账户</li>
                <li>选择你的仓库</li>
            </ul>
            
            <h3>4. 配置构建设置</h3>
            <p>对于纯静态网站，通常不需要构建步骤。直接部署即可。</p>
            
            <h3>5. 部署</h3>
            <p>Cloudflare Pages 会自动检测推送并部署你的网站。每次推送到主分支都会触发新的部署。</p>
            
            <h2>优势</h2>
            <ul>
                <li>免费套餐足够个人使用</li>
                <li>全球 CDN 加速</li>
                <li>自动 HTTPS</li>
                <li>Git 集成，自动部署</li>
                <li>自定义域名支持</li>
            </ul>
        `
    },
    {
        id: 3,
        title: '现代 Web 开发最佳实践',
        date: '2024-01-25',
        excerpt: '分享一些现代 Web 开发的最佳实践，包括代码组织、性能优化和用户体验。',
        tags: ['Web开发', '最佳实践', '前端'],
        content: `
            <h2>代码组织</h2>
            <p>良好的代码组织是维护大型项目的基础。以下是一些建议：</p>
            
            <h3>文件结构</h3>
            <pre><code>project/
├── index.html
├── styles/
│   └── main.css
├── scripts/
│   └── main.js
└── assets/
    └── images/</code></pre>
            
            <h3>模块化</h3>
            <p>将代码拆分成小的、可重用的模块。每个模块应该有单一职责。</p>
            
            <h2>性能优化</h2>
            <h3>图片优化</h3>
            <p>使用现代图片格式（WebP、AVIF），压缩图片大小，使用懒加载。</p>
            
            <h3>代码分割</h3>
            <p>只加载当前页面需要的代码，减少初始加载时间。</p>
            
            <h3>缓存策略</h3>
            <p>合理使用浏览器缓存和 CDN 缓存，减少重复请求。</p>
            
            <h2>用户体验</h2>
            <h3>响应式设计</h3>
            <p>确保网站在各种设备上都能良好显示。</p>
            
            <h3>加载状态</h3>
            <p>为用户提供清晰的加载反馈，避免空白页面。</p>
            
            <h3>错误处理</h3>
            <p>优雅地处理错误情况，提供有用的错误信息。</p>
            
            <h2>可访问性</h2>
            <p>使用语义化 HTML，提供适当的 ARIA 标签，确保键盘导航可用。</p>
        `
    },
    {
        id: 4,
        title: 'JavaScript 异步编程入门',
        date: '2024-02-01',
        excerpt: '介绍 JavaScript 中的异步编程概念，包括 Promise 和 async/await 的使用。',
        tags: ['JavaScript', '异步编程', '教程'],
        content: `
            <h2>什么是异步编程？</h2>
            <p>异步编程允许代码在等待某些操作（如网络请求）完成时继续执行其他任务，而不是阻塞整个程序。</p>
            
            <h2>回调函数</h2>
            <p>传统的异步编程使用回调函数：</p>
            <pre><code>setTimeout(() => {
    console.log('延迟执行');
}, 1000);</code></pre>
            
            <h2>Promise</h2>
            <p>Promise 提供了更优雅的异步处理方式：</p>
            <pre><code>fetch('/api/data')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));</code></pre>
            
            <h2>async/await</h2>
            <p>async/await 让异步代码看起来像同步代码：</p>
            <pre><code>async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}</code></pre>
            
            <h2>最佳实践</h2>
            <ul>
                <li>总是处理错误情况</li>
                <li>避免回调地狱</li>
                <li>使用 Promise.all 并行执行多个异步操作</li>
                <li>合理使用 async/await，不要过度使用</li>
            </ul>
        `
    }
];

// 页面导航功能
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

function showHome() {
    showPage('home');
    renderBlogPosts();
}

function showAbout() {
    showPage('about');
}

function showContact() {
    showPage('contact');
}

function showPost(postId) {
    showPage('post');
    renderPostDetail(postId);
}

// 渲染博客文章列表
function renderBlogPosts() {
    const postsContainer = document.getElementById('blogPosts');
    if (!postsContainer) return;
    
    postsContainer.innerHTML = blogPosts.map(post => `
        <div class="blog-card" onclick="showPost(${post.id})">
            <div class="blog-card-date">${formatDate(post.date)}</div>
            <h2 class="blog-card-title">${post.title}</h2>
            <p class="blog-card-excerpt">${post.excerpt}</p>
            <div class="blog-card-tags">
                ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

// 渲染文章详情
function renderPostDetail(postId) {
    const post = blogPosts.find(p => p.id === postId);
    const postDetailContainer = document.getElementById('postDetail');
    
    if (!post || !postDetailContainer) {
        postDetailContainer.innerHTML = '<p>文章未找到</p>';
        return;
    }
    
    postDetailContainer.innerHTML = `
        <div class="post-detail-header">
            <h1 class="post-detail-title">${post.title}</h1>
            <div class="post-detail-meta">
                <span>📅 ${formatDate(post.date)}</span>
                <span>🏷️ ${post.tags.join(', ')}</span>
            </div>
        </div>
        <div class="post-detail-content">
            ${post.content}
        </div>
    `;
}

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}年${month}月${day}日`;
}

// 移动端导航菜单切换
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // 点击菜单项后关闭移动端菜单
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // 联系表单处理
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            // 这里可以添加实际的表单提交逻辑
            // 例如发送到后端 API 或使用第三方服务
            alert('感谢你的留言！我会尽快回复。\n\n注意：这是一个演示，实际部署时需要配置后端服务。');
            
            // 重置表单
            contactForm.reset();
        });
    }
    
    // 初始化：显示首页并渲染文章列表
    showHome();
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
