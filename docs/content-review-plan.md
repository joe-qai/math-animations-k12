---
AIGC:
  Label: "1"
  ContentProducer: 001191340100MA8QP9WJ5400000
  ProduceID: 3ec64514-55e7-46d6-bff2-6ef52cbf5877:f7f8f29d-a6b1-409f-b821-73572724451a
  ReservedCode1: ""
  ContentPropagator: 001191340100MA8QP9WJ5400000
  PropagateID: 3ec64514-55e7-46d6-bff2-6ef52cbf5877:f7f8f29d-a6b1-409f-b821-73572724451a
  ReservedCode2: ""
---
# 数益坊：知识点复核与视频重制清单

> 审计日期：2026-12-28 · 范围：163 节课（`site/lessons.py`）、901 个知识块、652 道练习、137 支视频、`chapters.json`、`site/*.py`
> 方法：数据一致性脚本 + 数学表述人工复核 + 视频规格与章节静音对齐抽测

## 一、总览结论

- 内容整体质量不错：652 道练习的选项与解析数值一致，137 支视频全部有音轨，章节时间与音频静音缝对齐良好（抽测 12 支，漂移 ≈ 0.00s；此前估计的 0.1–0.6s 漂移不成立，这里更正）。
- 但确实找到 **6 处确定的内容/推导硬伤**，其中 3 处已同步进入视频，需要文案与视频一起改。
- 视频层面：**72 支仍是 720p**（小学 16 / 初中 39 / 高中 17），65 支 1080p；除刚替换的勾股外，**源码几乎全部缺失**（根目录仅 5 个 `.py`，README 指向的 `video_build/` 不存在），无法微调单帧，只能整支重制。

## 二、必须复核并修改的知识点（6 处）

| # | 课时 id | 位置 | 问题 | 建议改法 |
|---|---|---|---|---|
| 1 | `pingjun-shu` 平均数（小学） | 概念「平均数在什么范围」+ 视频第 4 节标题 | 写「平均数**一定比最大的数小，比最小的数大**」。全相等数据（5、5、5）时平均数为 5，等于最大值也等于最小值，命题不成立 | 改为「平均数**不大于最大值、不小于最小值**；只有所有数都相等时才取等号」；视频第 4 节与讲稿同步改 |
| 2 | `pingjunshu` 平均数、中位数、众数（初中） | 概念「平均数在什么范围」 | 同上：「一定介于最小值和最大值之间」未处理全相等情形 | 同上统一口径 |
| 3 | `sanjiaoxing-mianji` 三角形的面积（小学） | 概念「先把它放进长方形」+ 视频第 2–4 节 | 给底 6 高 4 的**任意**三角形套 6×4 长方形，声称「沿对角线剪开正好得到两个完全一样的三角形，其中一个就是要求的那块地」。这只在**直角三角形**时成立，却用来推导一般三角形面积公式，属于错误直觉 | 直接用「两个完全一样的三角形拼成平行四边形」（本课例 2 已有正确论证）；若保留长方形模型，必须明确限定为直角三角形并说明推广路径 |
| 4 | `shuangquxian` 双曲线（高中图文） | 例 2「由渐近线设方程」 | 渐近线 `y = ±x/2`、过点 `(2, 1)` —— 该点恰在渐近线上，**不存在**这样的双曲线；正文最后写「需重新核对题目选取的点」，把未修正的错题留在正式内容里 | 换不在渐近线上的点，例如 `(4, √3)`：代入 `x²/(4k²) − y²/k² = 1` 得 `4/k² − 3/k² = 1` ⇒ `k = 1`，方程 `x²/4 − y² = 1`，验证成立 |
| 5 | `duishu-hanshu` 对数与对数函数（高中） | 概念「对数函数的图像」 | 「`x` 趋近 0 时图像**向下**无限延伸」只对 `a > 1` 成立；`0 < a < 1` 时是向上无限延伸 | 分底数讨论：`a > 1` 向下、`0 < a < 1` 向上 |
| 6 | `sanjiao-hengbian` 三角恒等变换（高中） | 公式「辅助角公式」 | `a sinx + b cosx = √(a²+b²) sin(x+φ)`、`tanφ = b/a` 未限定 `a > 0`；`a < 0` 时 φ 需加 π，否则合成结果符号错 | 补「`a > 0` 时 `tanφ = b/a`」，或说明 φ 由 `cosφ = a/√(a²+b²)`、`sinφ = b/√(a²+b²)` 共同确定 |

另有 1 处草稿残留：`daoshu-gainian` 易错第 1 条「导数是极限，不是 **average rate**」→ 改「不是平均变化率」。

## 三、建议做「条件清单」统一复核的知识族

扫描到 87 处含「一定 / 永远 / 总是」的绝对化表述，绝大多数成立，重点复核以下边界前提是否在**文字与视频口播里同时说清**：

- 取值范围与等号边界：`fenshu-chengchu`（除以一个数要排除 0）、`pingjun-shu` / `pingjunshu`、`yuan-zhouchang`（π≈3.14 是近似值，不是精确等于）、`ruijiao-sanjiao-hanshu`（0 < sinA < 1 对锐角成立）
- 定义域 / 参数条件：`fenshi`（分母≠0）、`fenshi-fangcheng`（增根）、`erci-genshi`（被开方数≥0）、`fanbili-hanshu`（k≠0、x≠0）、`erci-hanshu`（a≠0）、`zhishu-hanshu`（a>0 且≠1）、`duishu-hanshu`（真数>0、底数限制）、`jiben-budengshi`（a,b>0 且等号可取）
- 几何存在与判定条件：`gougu-nidingli`（先找最长边）、`tuoyuan`（2a>2c）、`shuangquxian`（0<2a<2c）、`paowuxian`（焦点不在准线上）、`yuan-jiben-xingzhi`（垂径定理须「直径⊥弦」）、`zhixian-yuan-weizhi`（切线判定两条件）、`xiangsi-sanjiaoxing`（两边成比例须配夹角）
- 中考专题模型表述：`zhongkao-yazhou-jieti`（一线三等角、手拉手模型的适用图形）、`zhongkao-sanjiaoxing-sibianxing`（中点四边形与对角线条件）

## 四、站点结构性问题（与视频交付直接相关）

1. **章节按钮是死代码**：`assets/js/site.js` 有 `.chapter[data-t]` 的跳转与高亮逻辑，`chapters.json` 有 137 条时间，但 `site/build.py` 从未输出 `data-t=` 按钮（全站 HTML 命中 0 次）。修好这个，所有视频立刻获得章节跳转能力，性价比高于重制视频。
2. **`videoNote` 字段未被页面使用**：137 条逐课观看提示全部闲置。
3. **3 个失效实验链接**（`python site/check.py` 报 `broken=3`）：`lesson-chengfa.html → labs/multiplication.html`、`lesson-gougu.html → labs/pythagoras.html`、`lesson-sanjiaoxing.html → labs/area.html`；实际实验/游戏在 `games/`，且无对应页面。
4. **孤儿视频**：`assets/videos/h0-yiyuan-erci-budengshi.mp4` 未挂到任何课时。
5. **26 节高中图文课（H4–H8）无视频**：`docs/hs-plan.md` 明确为有意设计，不是缺漏；若未来要补齐，edulab 板书模板是最省力路径。

## 五、哪些视频该用 edulab 重制（分级决策）

核心判断：**edulab 的 `chalk / lab / whiteboard / notebook` 板书模板擅长「审题→推导→例题→变式」的讲解型老师视频；需要「图形真实运动」才能讲懂的课，板书模板会损失核心价值。**

### P0｜必须重制（内容推导错 + 视频也讲了错）

| 课时 | 规格 | 理由 | 建议方式 |
|---|---|---|---|
| `sanjiaoxing-mianji` 三角形的面积 | 54s / 720p | 视频第 2–4 节「沿对角线剪开」的错误推导，且分辨率低 | **edulab 重制**（用两个全等三角形拼平行四边形，互动口吻） |
| `pingjun-shu` 平均数 | 1080p | 视频第 4 节标题「平均数一定在最大和最小之间」 | 改文案后**edulab 重制**或仅重录该节 |
| `duishu-hanshu` 对数与对数函数 | 720p | 对数函数图像只讲向下渐近，漏 0<a<1 分类；且是 720p | **edulab 重制**（板书推导型，顺带补分类） |

### P1｜推荐分批重制为 edulab 老师板书视频（72 支 720p 中的推导型）

统一到 1080p / 30fps、声明式 `lesson.json`、自动配音对齐、逐句中文高亮字幕、SRT、四风格切换、布局自检；口吻统一升级为「先提问、再一起推」的课堂版。

- **初中 39 支 720p 中的推导型（约 30 支）**：`quandeng`、`gougu-nidingli`、`duicheng-dengyao`、`hanshu-yici`、`pinlv-gailv`、`erci-genshi`、`eryuan-yici`、`yiyuan-budengshi`、`fanbili-hanshu`、`pingxing-xingzhi`、`teshu-pingxing-sibianxing`、`xiangsi-sanjiaoxing`、`shitu-touying`、`yiyuan-erci-fangcheng`、`erci-fangcheng-yingyong`、`erci-hanshu`、`yuan-jiben-xingzhi`、`zhixian-yuan-weizhi`、`yuan-zhong-jisuan`、`lieju-fa-gailv`、`ruijiao-sanjiao-hanshu`、`jie-zhijiao-sanjiaoxing`、`fangcheng-budengshi-yingyong`、`hanshu-fangcheng-tuxiang`、`chigui-zuotu`、`tongjitu-xuanze`、`zhongkao-*`（7 支）、`fangcha`、`kexue-jishufa`、`daishushi-qiuzhi`、`weisi`、`tixing-tuxing`
- **高中 17 支 720p 全部是板书推导型**：`h0-yinshi-fenjie`、`h0-erci-hanshu-gen`、`jihe-yunsuan`、`chongyao-tiaojian`、`liangci-mingti`、`budengshi-xingzhi`、`jiben-budengshi`、`hanshu-gainian`、`hanshu-xingzhi`、`mihanshu`、`hanshu-lingdian`、`hanshu-moxing`、`zhishu-hanshu`、`sanjiao-dingyi`、`sanjiao-tuxiang`、`sanjiao-hengbian`
- **小学 16 支 720p**：其中 `tuiwei-jianfa`、`bai-yinei-jiajian`、`liangwei-cheng-liangwei`、`chufa-liangwei`、`jieti-celue` 等竖式/算法类可用板书模板；`changfangti-zhankaitu`、`biaomianji`、`zhexian-tongjitu`、`gujisuan`、`tansuo-guilv`、`weizhi-shunxu`、`renminbi-renshi`、`dapei-tuili`、`shuju-diaocha`、`queding-weizhi`、`sanjiaoxing-neijiaohe` 含操作/图形动作，建议用 `handdrawn` 或保留原片。

### P2｜需保留动态演示，不要换成静态板书模板

核心靠「动」才讲得懂的课（约 87 支标题/章节含剪、拼、移、旋转、翻折、展开、割补、搬等动作词），典型：

`coushifa`、`chengfa-yiyi`、`chufa-yiyi`、`pingxing-mianji`、`tixing-mianji`、`yuan-mianji`、`pingyi-xuanzhuan`、`changfangti-tiji`、`yuan-zonghe`、`zhengfan-bili`、`shitu-touying`、`chouyang-guji` 等。

- 若要重制，选 **edulab `handdrawn` 模板**（手写 canvas 动画 + 中英双语字幕，动作最自由）或保留 Manim。
- **特别提醒**：刚替换的新版勾股定理视频虽然口吻与板书更好，但**丢掉了旧版「25 格旋转飞进斜边正方形」的连续动画**——而那一幕正是旧版最强的教学价值。若要两全，建议用 `handdrawn` 模板再做一个保留方格搬运动画的勾股版本。

### 暂不重制（保留）

65 支 1080p（小学 46 / 初中 18 / 高中 1）+ 新勾股 = 66 支 1080p：规格统一、章节对齐准确、无已发现内容硬伤。优先做站点侧「章节按钮 + videoNote」打通，而不是重制视频。

### 26 节高中图文课（无视频）

不属于「视频重制」，但若未来补视频，可从现成 `knowledge` 块半自动生成 `lesson.json` 初稿，用 edulab 板书模板批量出片。

## 六、推荐执行顺序

1. **先修 6 处内容硬伤**（文案 + `pingjun-shu`、`sanjiaoxing-mianji` 对应视频），成本低、收益最直接。
2. **打通 `site/build.py` 章节按钮渲染 + `videoNote` 展示 + 修复 3 个失效链接**，让现有 137 支视频立刻可用、可跳转。
3. **用 edulab 批量重制 72 支 720p 中的推导型**（优先 P0 三支 + 高中 17 支 + 初中高频易错），统一到 1080p 互动课堂版，并把 `lesson.json` 纳入仓库使视频可复现。
4. **动态演示课按需用 `handdrawn` 模板试点 2–3 支**（建议先试 `sanjiaoxing-mianji` 与勾股方格搬家），验证效果后再决定是否推广。
