# 数益坊 · K12 数学动画课

用**动画或图文精讲**把公式和定理讲明白，而不是让人背下来。每节课都是同一套结构：

> 生活例子 → 动画 / 图文精讲 → 例题解析 → 易错与举一反三 → 练习巩固

站点是**纯静态 HTML**：没有服务端、没有前端框架、没有构建运行时。双击 `index.html` 就能看，也可以整包扔到任意静态托管上。

当前内容：**171 节课时、171 支 1080p 配音视频、684 道随堂选择题、2 个数学游戏**。每节课都带知识精讲、至少 2 个例题、3 条变式提醒、易错提醒与课标/教材依据。

| 学段 | 课时 | 视频 |
| --- | ---: | ---: |
| 小学 | 70 | 70 |
| 初中（含中考专题、初升高衔接） | 57 | 57 |
| 高中 | 44 | 44 |
| **合计** | **171** | **171** |

逐课时标题、时长与分类见 [`lessons.html`](lessons.html) 与 [`docs/coverage.md`](docs/coverage.md)。

## 内容依据与来源

**本站所有知识点的选取、学段安排与讲解范围均有官方依据，不以个人臆测编排。** 依据体系分三层，可逐课核查：

1. **国家课程标准**（内容要求的根本依据）
   - 小学、初中：[《义务教育数学课程标准（2022年版）》](http://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)，教育部制定，教材〔2022〕2 号印发，[教育部通知](http://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html)。
   - 高中：[《普通高中数学课程标准（2017年版2020年修订）》](https://www.ictr.edu.cn/Uploads/File/2022/04/28/%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%EF%BC%882017%E5%B9%B4%E7%89%882020%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.20220428174241.pdf)，教育部制定，教材〔2020〕3 号印发，[教育部通知](http://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。
2. **教材目录**（册次与单元定位）
   - 小学、初中：北师大版数学（小学 1–6 年级 12 册、初中 7–9 年级 6 册），[小学目录](https://www.renjiaoshe.com/beishidashuxue/)、[初中目录](https://www.renjiaoshe.com/beishidachuzhongshuxue.html)。
   - 高中：人教 A 版（2019）普通高中教科书·数学，必修 2 册 + 选择性必修 3 册，[目录](https://www.shimengyuan.com/banben/296.html)。
3. **逐课对照表**：[`docs/curriculum-sources.md`](docs/curriculum-sources.md) 列出全部 171 节课的「课标条款 + 教材册次单元 + 依据类型（核心 / 课标补齐 / 综合复习 / 衔接）」。同一份依据写在 `site/lessons.py` 每节课的 `source` 字段中，并展示在课时页底部的「依据与出处」区块。

运行 `python site/check.py` 会校验全部 171 节课均具备 `source.standard` 与 `source.textbook`，且逐课对照表无遗漏。

小学、初中（含初升高衔接）129 节另带 `source.textbookAlt` 人教版对照（深圳部分学校使用人教版），课时页「依据与出处」同时显示主版本与对照版本，`lessons.html` 搜索可直接输入人教版章节名（如「人教版 多位数乘一位数」）；高中主依据即人教 A 版，不再重复设对照。

> 8 节按 2022 版课标补齐的小学课时：算盘与珠算入门、东南西北与路线图、年/月/日与 24 时记时法、克/千克/吨、观察物体、奇数偶数与质数合数、不规则图形面积与排水法测体积、圆柱与圆锥。每节均在对照表中注明对应课标条款与主题活动原文。

## 覆盖现状

按北师大版（小学、初中）与人教 A 版（高中）拆成「能独立成课的核心考点」，合计 137 个，**137/137 已完整讲解（100%）**；另补 8 节 2022 版课标小学缺课、7 节中考专题、2 节初升高衔接、5 节小升初衔接复习与若干拆分课，共 171 节。

完整考点矩阵、中考 / 广东新高考 I 卷高频清单、四条学习依赖链和分批生产计划见 **[`docs/coverage.md`](docs/coverage.md)**；逐课依据见 **[`docs/curriculum-sources.md`](docs/curriculum-sources.md)**。加新课前先查这两份表，确认前置是否已讲、依据是否充分。

## 目录结构

```
docs/curriculum-sources.md  171 节课标与教材依据对照表（官方来源清单）
docs/coverage.md            K12 覆盖矩阵（考点、优先级、依赖链、分批计划）
docs/audit.md               内容支撑盘点
docs/content-review-plan.md 知识点复核与视频重制清单
docs/video-rebuild-queue.md edulab 视频重制队列
index.html                 首页
lessons.html               全部课时（全局关键字搜索）
lesson-*.html              171 个课时页（由脚本生成，不要手改）
assets/
  css/site.css             全站样式（黑板 × 演算纸主题）
  js/site.js               入场动效、目录高亮、答题判分、筛选
  videos/*.mp4             171 支 1080p 成片（约 839MB）
  videos/covers/*.jpg      卡片封面（1280×720，懒加载）
  videos/posters/*.jpg     视频封面（播放器 poster）
  videos/chapters.json     每节课的章节起始时间（秒）
games/*.html              2 个数学游戏（独立静态页）
site/
  lessons.py               全部课时文案、题目与依据 source（唯一内容源）
  build.py                 静态页生成器
  check.py                 链接 / 页面 / 答案 / 依据自检
  make_covers.py           用成片抽帧生成卡片封面
  extract_chapters.py      从成片检测章节时间
edulab-handdrawn/          handdrawn 手绘动画的讲稿、动画脚本与预览
edulab-rebuild/            edulab 板书引擎的 lesson.json、预览与字幕
scripts/optimize_videos.py mp4 faststart 预处理（部署前执行）
scripts/compress_videos.py 视频压缩工具（按需）
```

## 家长 3 分钟上手

1. 打开 `index.html`（双击即可，无需安装）或访问线上地址。
2. 按年级选一节课：比如三年级「两位数乘两位数」，先看 1 分钟动画。
3. 做 4 道随堂选择题，答错会自动进错题本，隔天到「错题重练」再练一次，连对 2 次自动移出。
4. 首页可看连续打卡天数、近 7 天答题柱状图与已完成课时。学习记录保存在本机浏览器，不上传。

## 本地预览

```powershell
# 方式一：直接双击 index.html（file:// 协议，视频可正常播放）

# 方式二：起一个自带 Range 的零依赖静态服务（推荐）
node server.cjs
# 打开 http://127.0.0.1:8899/  （可用 node server.cjs 9000 指定端口）
```

> 常见部署问题：Python 自带的 `http.server` 不支持 `Range`，用它预览时拖动视频进度条会回到 0 秒，请改用 `node server.cjs`。GitHub Pages、Nginx、Vercel、OSS 等支持 Range 的托管没有问题；浏览器不支持某视频编码时，课时页提供「点此下载视频」链接。学习记录保存在本机 `localStorage`，不上传、不跨设备同步。

## 改内容 / 加课时

所有文案、公式、题目与依据都在 `site/lessons.py` 的 `LESSONS` 列表里。改完后重新生成页面：

```powershell
python site\build.py     # 输出 index.html、lessons.html、lesson-*.html
python site\check.py     # 链接、题目数、视频封面、source 依据自检
```

新增一节课的最小步骤：

1. 在 `site/lessons.py` 里 `LESSONS.append({...})`，**必须填写 `source.standard`（课标依据）与 `source.textbook`（教材依据）**，字段照抄现有课时，并同步追加到 `docs/curriculum-sources.md`；
2. 把 1080p 成片放到 `assets/videos/<id>.mp4`，成片抽帧放到 `assets/videos/posters/<id>.jpg`；
3. 运行 `python site\make_covers.py <id>` 生成卡片封面；
4. 运行 `python site\build.py`。

按你的要求，课时页**不渲染视频下方的章节时间节点按钮**，回放直接拖动进度条；`assets/videos/chapters.json` 仍保留章节时间点，供统计与后续功能使用。

新增视频若已导出逐句字幕，运行 `python site\make_subtitles.py` 更新 `assets/js/subtitles.js`，课时页会自动显示「字幕」按钮；未导出字幕的课时静默降级。

## 视频流水线

当前全部 171 支视频均为 **1080p、带中文配音**（其中 26 节高中课为 2026-12-31 补制的 edulab 板书视频），按内容类型使用 edulab 的两条路径（均可通过预览页 `preview.html` 直接核对，再导出 MP4）：

- **板书讲解型**（概念、公式、推导、例题）→ `edu-math-video` 的 `lesson.json` 板书引擎（`chalk` / `whiteboard` / `notebook` / `lab` 风格可切换），自动配音、逐字字幕、布局检查，可复现源码在 `edulab-rebuild/<id>/`。
- **手绘动画型**（靠「动」才讲得懂的剪拼、搬格、进退位、竖式分层）→ `edu-math-video` 的 `handdrawn` 模板，手写 `anim.js` 动作与 `script.json` 讲稿，源码在 `edulab-handdrawn/<id>/`。

**朗读文本规范**：所有送进 TTS 的文本一律移除 `[拼音]` 标注、改写为无歧义多音字口语（例如「长度」改为「一共有多少米」），防止 edulab 同音字替换造成「长度→长长」类误读；构建前逐句校验零标注、零替换，并校验字形布局与持续运动。

## 设计规范

配色与排版约定见 `DESIGN.md`，核心是「黑板 × 演算纸」：

- 纸面底色 `#f7f4ec`，正文墨色深绿黑
- 黑板 `#163a35`，粉笔白 `#f4efe2`，粉笔黄 `#f2c14e`
- 标题用衬线字体，公式用等宽字体，正文用系统无衬线
- 移动端断点 900px / 640px，320px 宽下无横向滚动
- 640px 以下学段卡、三步走、课时卡改为横向 scroll-snap 卡片轨道；首页「精选课时」每学段只放 3 节
- 卡片等高由内容决定，封面 `flex: 1` 吸收拉伸高度；标签最多 3 个、单行排列
- 320px 级小屏隐藏品牌副标题、收紧导航字号与间距，保证「首页 / 全部课时 / 数学游戏」单行显示

## 浏览器行为说明

- **入场动效**：`.reveal` 元素默认可见，只有在 `html` 带 `js-reveal` 类（脚本正常执行）时才隐藏并逐步显现；另有 1.6 秒兜底，避免脚本异常或截图工具导致内容空白。
- **随堂练习**：选择题点击后立即锁定、标出正确项并显示解析；顶部进度条与得分同步更新，「再做一次」可重置；答错自动进错题本，按 1 / 2 / 4 / 7 / 15 天间隔重复安排复习。
- **课时卡**：整张卡片都是链接（封面、标题、标签任意位置点击都能进入课时），角标与时长只是视觉信息。
- **课时搜索**：`lessons.html` 顶部搜索框按关键字**全局检索**（跨小初高，空格分词，需全部命中）；支持 `lessons.html?q=勾股` 直达、清除按钮与 Esc 清空。
- **横向卡片轨道**：640px 以下每个大类都是一排可左右滑动的卡片。
- **视频加载**：封面按需懒加载；课时页 `<video preload="none">` 先只显示海报，悬停 / 触摸 / 键盘聚焦时才读取元数据，点播放前不下载视频本体；部署前跑 `python scripts/optimize_videos.py` 把 mp4 索引（moov）移到文件开头（无损 remux）。
- **低龄友好**：播放器右上角内嵌 `0.75× / 1× / 1.25×` 倍速（记忆偏好）；有字幕数据的 54 节课可点「字幕」显示逐句字幕；小学课时在知识精讲前显示「今天要弄明白」一句话学习目标。
- **课堂模式**：课时页点「课堂模式」或加 `?classroom=1`，隐藏导航与装饰、放大字号；点「随堂出题」可暂停视频并全屏弹出一道未做的随堂选择题（30 秒倒计时、即时判分）。
- **错题重练**：`review.html` 只练到期的错题，连对 2 次自动移出错题本；学习记录保存在本机 `localStorage`，不上传、无导入导出。
- **无第三方请求**：全站无统计脚本、无外部字体或 CDN，可离线使用。
