# 数益坊教学视频实现评估 & edulab 勾股定理案例对比

> 检查时间：2026-12-28 · 工作目录：`E:/8_github/math-animations-k12`

## 一、这个项目是什么

**数益坊 · K12 数学动画课**，主体是**纯静态 HTML 站点**（无服务端/构建运行时），另有遗留的 Next.js 脚手架（`src/app/`、`package.json`、`AGENTS.md` 描述的是旧架构，静态站并不依赖它）。

- 163 节课时（`site/lessons.py` 为唯一内容源，`site/build.py` 生成 `index.html`、`lessons.html`、`lesson-*.html`）
- 137 支带中文配音的讲解视频 + 26 节高中图文课，652 道随堂练习、5 个互动实验室
- 视频总量约 **587 MB**，66 支 1080p + 72 支 720p（另有 1 个未挂到任何课时的孤儿文件 `h0-yiyuan-erci-budengshi.mp4`）
- 全部 137 支成片都含音轨；除 `gougu-dingli.mp4` 为 60fps 外，其余均为 30fps
- 视觉规范（`DESIGN.md`）：「黑板 × 演算纸」——纸面 `#f7f4ec`、黑板 `#163a35`、粉笔黄 `#f2c14e`

### 现有视频流水线

1. **动画**：Manim Community 0.22.1，逐课手写 Python 场景（`video_build/`，仓库中已缺失；根目录残留 `pythagoras_lesson.py`、`pythagorean_theorem.py`）
2. **配音**：edge-tts（`zh-CN-YunxiNeural`，`rate=-8%`），逐段生成 mp3，按真实时长对齐画面（`narration.py`）
3. **字幕**：Manim `Text(font="Microsoft YaHei")` 直接烧录在画面底部（不用 MathTex，因环境无 TeX）
4. **章节**：`site/extract_chapters.py` 用 ffmpeg `silencedetect` 找 ≥1.5s 静音；找不到时回退到配音分段时长累加，输出 `assets/videos/chapters.json`
5. **页面**：`site/build.py` 生成 `<video preload="none" poster=...>`，`assets/js/site.js` 负责 hover 预热、章节高亮与跳转

## 二、当前实现存在的问题

### 严重（影响功能或可复现性）

1. **章节跳转功能实际是死代码**：`assets/js/site.js` 有完整的 `.chapter[data-t]` 高亮/跳转逻辑，`assets/videos/chapters.json` 有 137 条章节时间，`README.md` 也写明「点击章节按钮直接 currentTime = t」，但 `site/build.py` **从未渲染章节按钮**（全站 HTML 中 `data-t=` 出现 0 次）。`site/check.py` 声称自检「章节数量」，实际并未检查章节；`videoNote` 字段（163 条，含观看提示）同样未被使用。
2. **视频生产源码不可复现**：README 引用的 `video_build/`、勾股定理配音的 `audio_segments/` 均不在仓库中；`pythagoras_lesson.py` 依赖 `audio_segments/timings.json`，`narration.py` 把输出路径写死在 `D:/pythonworkspace/MathAnimations/audio_segments`。`extract_chapters.py` 的回退路径同样指向这两个缺失目录——一旦重跑就会失败，只能依赖已提交的 `chapters.json` 静态产物。
3. **勾股定理动画第 7 幕高亮对象错位**：`pythagoras_lesson.py` 中 `sources = list(sq_red) + list(sq_green)` 后调用 `cell.animate(...).move_to(t)`，直接**原地移动了同一批 mobject**。所以到第 7 幕「两个小正方形面积之和 = 大正方形面积」时，`Indicate(sq_red)` / `Indicate(sq_green)` 高亮的是**已经搬进斜边大正方形里的红/绿格子**，而不是画面上那两个虚线空框。

### 中等（教学严谨性与呈现）

4. **3-4-5 特例被当作任意直角三角形的证明**：视频用「9 格 + 16 格共 25 格铺满 5×5 正方形」解释，这一割补只对整数边长 3、4、5 成立；结尾口播却直接说「对任意直角三角形都成立」，缺少从特例到一般的桥接（例如四个全等三角形拼成 $(a+b)^2$ 的通用面积证明）。
5. **视觉规范不统一**：`pythagoras_lesson.py` 背景为深蓝 `#0f1220`，与全站「黑板墨绿 `#163a35` / 演算纸米白」主题脱节；公式用 Unicode 上标与普通无衬线字体，没有数学斜体与排版层次。
6. **章节时间存在累计漂移**：`gougu-dingli.mp4` 实测 85.88s，用 `silencedetect` 找到的实际口播起点为 11.22 / 22.64 / 35.75 / 44.59 / 52.92 / 58.59 / 67.21 / 74.86s，而 `chapters.json` 为 11.1 / 22.7 / 35.9 / 44.9 / 53.3 / 59.1 / 67.7 / 75.5s（越往后越早，最多偏 ~0.6s）。原因是 `end()` 每段固定少补 0.12s 且 fallback 用配音时长直接累加。
7. **编码规格不统一**：`gougu-dingli.mp4` 是 138 支视频里唯一 60fps 的（6.63MB），其余 30fps；体积/解码成本无谓偏高。音轨平均音量 -27.5 dB、峰值 -5.4 dB，整体偏轻。
8. **`pythagorean_theorem.py` 是未成片的草稿**：用 `a^2` 纯文本，且所谓「欧几里得证明」只画了高线、矩形并高亮，没有全等/相似或面积等价的推理，不能作为独立教学素材。
9. **工程卫生**：`AGENTS.md` 与 `README.md` 架构描述冲突（Next.js vs 纯静态）；`scripts/` 混入大量脚手架脚本；孤儿 mp4 与遗留 `src/` 增加维护成本。

### 做得好的地方

- 结构化内容源 + 自动化测试（`site/check.py`）、封面抽帧、章节数据、离线可用、无第三方请求，站点工程化水平不错
- 勾股定理视频的**「25 个小方格旋转搬进斜边大正方形」**是真动画，动态呈现了面积守恒，比其他纯板书讲解更有直觉冲击力
- 常驻字幕 + 逐段配音对齐，学习节奏可控

## 三、edulab 勾股定理案例（本次演示）

使用本机 edulab 插件的 **`edu-math-video`** 技能（板书模板，风格 `whiteboard` 白板马克笔，配音 `edge` / `zh-CN-XiaoxiaoNeural`）：

- 产物目录：`edulab-gougu-demo/`
  - `lesson.json`：声明式讲稿 + 几何图形 + 动作时间轴（1 段读题 + 4 幕：建模型 → 画正方形 → 得定理 → 举一反三）
  - `preview.html`：浏览器交互预览（播放/暂停、进度条、←/→ 快退快进、**右下角即时切换 chalk / lab / whiteboard / notebook 四种风格**）
  - `video.mp4`：1920×1080 / 30fps / H.264 + AAC，96.36s，4.7MB
  - `audio.wav`、`subtitles.srt`、`timeline.json`、`check/sheet_1.png`（关键帧拼图）
- 自动校验：`warnings = 0`、`layout = 0`（无文字溢出、无标签重叠/出画）
- 教学结构：梯子 3-4-5 生活模型 → 三边正方形面积 $3^2=9$、$4^2=16$、$c^2=25$ → 勾股定理 $a^2+b^2=c^2$ + 斜边条件提醒 → 已知 $c=13,a=5$ 求 $b=12$ 的移项应用与验算

**局限**：板书模板的图形是分步绘制/高亮，没有「25 格逐一飞入斜边正方形」的连续位移动画（那需要选 `handdrawn` 手绘模板手写 `anim.js`）；配音用的是免费兜底引擎 edge，机械感略强于付费 GLM/豆包/MiniMax。

## 四、逐维度对比（哪个更好）

| 维度 | 项目现有 `gougu-dingli.mp4` | edulab 演示案例 | 胜出 |
| --- | --- | --- | --- |
| **「为什么成立」的直觉** | 25 个小方格旋转、搬家、铺满斜边正方形，动态过程看得见 | 静态彩色正方形 + 面积数字 + 文字说明「搬进去正好铺满」 | **项目** |
| **数学严谨性 / 一般化** | 只演示 3-4-5 特例却宣称对任意直角三角形成立 | 同样以 3-4-5 引入，但有适用条件提醒与移项应用/验算；一般化证明也未提供 | **edulab**（略胜） |
| **公式排版与板书层次** | Unicode 上标、无衬线字体，标题/字幕/公式同层级 | KaTeX 数学排版、红色章节标签、便利贴提示、圈画强调、擦黑板翻页 | **edulab** |
| **教学完整度（学→练）** | 只讲定理本身，无变式应用 | 含「已知斜边 13、直角边 5 求另一边」的举一反三 + 易错提醒 | **edulab** |
| **视觉与站点一致性** | 深蓝 `#0f1220`，与全站黑板/演算纸主题不一致 | 白板风格偏独特，但同一份讲稿可一键切 chalk（墨绿黑板）/ notebook 等风格，更容易对齐站点视觉 | **edulab** |
| **交互与复用** | 原生 video + 缺失的章节按钮；每课手写 Python 场景 | 交互预览、逐字字幕 SRT、四风格切换、声明式 JSON 改稿即可重出 | **edulab** |
| **生产自动化 / 质量门禁** | 需 Manim + edge-tts + ffmpeg + 手写音画同步；本仓库源码已缺失 | 自动配音、时长对齐、布局碰撞检测、关键帧拼图，零警告一次通过；约 3 分钟出 MP4 | **edulab** |
| **成片规格** | 85.9s / 1080p / **60fps** / 6.63MB | 96.4s / 1080p / 30fps / 4.7MB | 打平（项目帧率更高但无必要） |

### 结论

**没有绝对的「谁全面更好」，取决于目标：**

- 若评价**「把勾股定理讲得让人一眼看懂为什么」**这一节课本身：**项目现有的 `gougu-dingli.mp4` 在核心动画直觉上更胜一筹**——25 格搬家的连续位移是 edulab 板书模板给不了的；但它的第 7 幕高亮错位、特例当通证、配色脱节、章节按钮缺失是真实硬伤，修掉会更完整。
- 若评价**「作为 137 节课的视频生产方案」**：**edulab 明显更好**。声明式讲稿、KaTeX 排版、自动配音与字幕、自动布局检查、四风格切换与极低的重制成本，正好解决项目当前「每课手写 Manim 脚本、源码与配音数据缺失、章节功能失效、质量靠人工盯」的结构性问题；构建一支 96 秒成片实测约 3 分钟，而 Manim 渲染通常要数倍时长外加逐段调音画同步。

### 建议的落地路径

1. 先修项目侧 3 个硬伤：在 `site/build.py` 输出 `.chapter[data-t]` 按钮（顺便渲染 `videoNote`）；修正 `pythagoras_lesson.py` 第 7 幕高亮对象（改用 `ghost_red`/`ghost_green` 或重新构造原位正方形）；把 `narration.py`/`pythagoras_lesson.py` 路径改为相对路径并补齐 `audio_segments/timings.json`。
2. **混合方案效果最好**：用 edulab 板书模板承载「读题 → 公式推导 → 例题/变式/易错」的标准化讲解，只在需要「图形运动才讲得懂」的课时（如勾股定理的面积搬家、平移旋转、动点）用 `handdrawn` 模板或保留 Manim 做关键动画片段嵌入。这样既保住项目最强的直觉动画，又获得 edulab 的工程化与教学闭环。
3. 统一视觉：勾股定理一类新课选 edulab 的 `chalk` 风格可贴近站点墨绿黑板；如需与纸面主题完全一致，可在 `themes.css` 中补一套「演算纸」主题。

内容由AI生成

---
AIGC:
  Label: "1"
  ContentProducer: 001191340100MA8QP9WJ5400000
  ProduceID: 8dcc2208-b133-47c0-9ae9-63b3e61f7a63:3b20418a-de0b-46fb-8f82-274b86cd31e4
  ReservedCode1: ""
  ContentPropagator: 001191340100MA8QP9WJ5400000
  PropagateID: 8dcc2208-b133-47c0-9ae9-63b3e61f7a63:3b20418a-de0b-46fb-8f82-274b86cd31e4
  ReservedCode2: ""
---
