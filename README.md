# 钓鱼志

这是一个适合挂在 GitHub Pages 上的钓鱼主题科普网站，定位是：

- 做钓鱼知识内容
- 吸引搜索流量
- 预留广告位与导购位
- 用留言板提升互动和停留时间

## 目录结构

```text
.
├─ index.html
├─ assets
│  ├─ script.js
│  └─ style.css
├─ README.md
├─ robots.txt
├─ sitemap.xml
└─ ads.txt
```

## 本地预览

直接双击 `index.html` 就能打开，也可以在当前目录启动静态服务器后访问本地地址。

## 挂载到 GitHub Pages

1. 在 GitHub 新建一个仓库。
2. 把当前目录内容上传到仓库根目录。
3. 进入仓库 `Settings` -> `Pages`。
4. 在 `Build and deployment` 中选择：
   - `Source`: `Deploy from a branch`
   - `Branch`: `main` / `/root`
5. 保存后等待几分钟，GitHub 会生成你的站点地址。

## 如果你想用 git 命令上传

在当前目录执行：

```powershell
git add .
git commit -m "feat: 初始化钓鱼科普网站"
git remote add origin 你的仓库地址
git push -u origin main
```

如果你还没有远程仓库，就先去 GitHub 创建一个空仓库，再把仓库地址填到上面的命令里。

## 启用留言板

这个项目预留了 `giscus` 评论系统，它基于 GitHub Discussions，适合静态站。

### 步骤

1. 先把这个项目推到 GitHub。
2. 在仓库设置中开启 `Discussions`。
3. 打开 [giscus 官网](https://giscus.app/zh-CN)。
4. 按提示选择你的仓库和分类。
5. 拿到以下信息后，填入 [assets/script.js](E:\WebPrj\钓鱼\assets\script.js)：
   - `repo`
   - `repoId`
   - `category`
   - `categoryId`
6. 把 `enabled: false` 改成 `enabled: true`。

## 接广告建议

你现在的目标是“增加点击率并挂广告获取收益”，这套站点结构比较适合下面这条路线：

1. 先持续写文章页和专题页。
2. 等内容量起来后接入 Google AdSense。
3. 增加渔具推荐页、测评页、对比页。
4. 如果后面做短视频，可以把视频流量反哺到网站。

### 广告与收录基础文件

- [ads.txt](E:\WebPrj\钓鱼\ads.txt) 已预留，后续把 `pub-XXXXXXXXXXXXXXXX` 改成你的广告发布商 ID。
- [robots.txt](E:\WebPrj\钓鱼\robots.txt) 已预留，后续把域名改成你的真实域名。
- [sitemap.xml](E:\WebPrj\钓鱼\sitemap.xml) 已预留，后续把站点地址替换成你的真实地址。

## 推荐优先新增的内容

- 新手第一次钓鱼怎么准备
- 鲫鱼、鲤鱼、翘嘴、黑鱼的习性专题
- 常见渔具怎么选
- 不同季节怎么选钓位
- 下雨天、闷热天、降温天是否适合出钓

## 后续可以继续帮你做的内容

- 增加更多页面，做成完整内容站
- 接入真实留言板
- 增加文章详情页
- 做 SEO 基础优化
- 加入广告脚本预留位
- 帮你继续整理并推送到 GitHub
