# 钓鱼志

这是一个适合部署到 GitHub Pages 的钓鱼主题科普网站，当前已经从单页升级为多页面静态站，适合继续扩展成搜索流量站。

## 当前页面

- `index.html`：首页
- `news.html`：新闻动态专题
- `tips.html`：实战技巧专题
- `tutorials.html`：入门教程专题
- `methods.html`：钓鱼方法
- `species.html`：鱼类图鉴
- `gear.html`：渔具选择
- `articles.html`：精选文章
- `faq.html`：常见问答
- `article-beginner-kit.html`：新手装备文章示例
- `article-summer-crucian.html`：季节技巧文章示例
- `article-first-trip-mistakes.html`：新手避坑文章
- `article-first-method.html`：钓法选择文章
- `article-autumn-carp-depth.html`：秋季技巧文章
- `article-cooling-fish-bite.html`：天气鱼情文章
- `article-first-rod.html`：鱼竿导购文章
- `article-budget-combo.html`：预算装备文章
- `category-beginner.html`：新手入门分类页
- `category-seasonal.html`：季节技巧分类页
- `category-gear-guides.html`：装备导购分类页

## 当前特性

- 多页面静态结构，适合 SEO
- 统一页头页脚与站内导航
- 新闻、技巧、教程三个专题页
- 多张站内插图资源
- 钓鱼方法、鱼类图鉴、渔具推荐三大内容页
- 文章聚合页、问答页、文章详情页示例
- 分类页结构，适合继续往下堆更多文章
- 留言板预留，支持后续接入 giscus
- 广告位、`ads.txt`、`robots.txt`、`sitemap.xml` 已预留

## 本地预览

直接打开 `index.html` 即可，也可以启动静态服务器预览。

## GitHub Pages

如果仓库保持公开，可以在仓库 `Settings` -> `Pages` 中选择：

- `Source`: `Deploy from a branch`
- `Branch`: `main`
- `Folder`: `/root`

## 留言板启用

当前留言板预留的是 `giscus`：

1. 仓库开启 `Discussions`
2. 打开 [giscus 官网](https://giscus.app/zh-CN)
3. 获取仓库配置
4. 填入 [assets/script.js](E:\WebPrj\钓鱼\assets\script.js)
5. 将 `enabled: false` 改成 `enabled: true`

## 后续推荐继续补的内容

- 新手入门专题页
- 季节出钓专题页
- 不同鱼种的详细文章页
- 渔具评测和预算推荐页
- 常见问题页
- 月度出钓建议页
- 每个分类下继续补 5 到 10 篇详情文章
