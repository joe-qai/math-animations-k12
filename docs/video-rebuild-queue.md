# 数益坊 · 视频重制队列（已全部销项）

> 基于当前在线版本更新 · 171 节课 / 171 支 1080p 视频（2026-12-31 补齐 26 节高中板书视频）

## 一、当前状态

| 学段 | 课时 | 视频 | 分辨率 | 说明 |
| --- | ---: | ---: | --- | --- |
| 小学 | 70 | 70 | 全部 1080p | 含 8 节 2022 版课标补齐课；6 支 handdrawn 手绘动画，其余 edulab 板书 |
| 初中 | 57 | 57 | 全部 1080p | `gougu-dingli` 已重制；其余原片无硬伤，保留 |
| 高中 | 44 | 44 | 全部 1080p | `duishu-hanshu`、`sanjiao-hengbian` 已重制；原 26 节图文精讲已补齐 edulab 板书视频 |

**结论：72 支 720p 已全部清零，P0/P1/P2/P3/P4 重制队列全部销项。**

## 二、edulab 两条可复现流水线

- **板书讲解型**（概念、公式、推导、例题）→ `edu-math-video` 的 `lesson.json` 板书引擎，源码在 `edulab-rebuild/<id>/`（`lesson.json`、`preview.html`、`subtitles.srt`、`timeline.json`）。
- **手绘动画型**（靠「动」才讲得懂的剪拼、搬格、进退位、竖式分层）→ `handdrawn` 模板，源码在 `edulab-handdrawn/<id>/`（`anim.js`、`script.json`、`engine.js` 等）。

朗读文本规范：移除 `[拼音]` 标注、改写为无歧义口语；送进 TTS 的文本须零标注、零同音字替换（避免「长度→长长」类误读）。

## 三、逐句字幕覆盖

`assets/js/subtitles.js` 由 `python site/make_subtitles.py` 从 54 份 edulab SRT 生成，课时页仅在有字幕数据时显示「字幕」按钮；其余 117 支视频静默降级，不显示空按钮。

## 四、后续新增视频验收口径

1. 朗读文本零 `[拼音]` 标注、零同音字替换；
2. 1080p / 30fps（或 24fps）带中文配音；
3. 封面/海报抽帧同步；
4. `chapters.json` 时间点落在成片时长内（页面不显示章节按钮）；
5. `python site/check.py` 报 `[PASS] all checks passed`；
6. 若涉及知识点，同步填写 `site/lessons.py` 的 `source` 依据并更新 `docs/curriculum-sources.md`；
7. 完成后立即推送，触发 GitHub Pages 自动发布。
