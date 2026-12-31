---
AIGC:
  Label: "1"
  ContentProducer: 001191340100MA8QP9WJ5400000
  ProduceID: e7dbbcdc-8272-4392-84ec-a96881e51cbc:6e106dc1-a856-4d27-90c2-30f8c7566a86
  ReservedCode1: ""
  ContentPropagator: 001191340100MA8QP9WJ5400000
  PropagateID: e7dbbcdc-8272-4392-84ec-a96881e51cbc:6e106dc1-a856-4d27-90c2-30f8c7566a86
  ReservedCode2: ""
---
# 数益坊 · 当前状态与待办交接

> 更新时间：2026-12-31（第二轮收尾）· 本轮改动已提交并推送上线（本地 `3b44294`，远端 `main` `0882f767`，两棵树一致 `73eb0843`）

## 一、已经完成并上线（截至 `250cb38`，无需重做）

| 项 | 状态 |
|---|---|
| 内容与依据 | 171 课时、684 道选择题、171 节 `source` 依据、`docs/curriculum-sources.md` 与 `site/check.py` `[SOURCES]` 校验齐全 |
| 学习闭环 | 稳定题目 ID、`assets/js/progress.js`、`assets/js/question-bank.js`、`review.html` 错题重练（Leitner 1/2/4/7/15 天）；约定键名 `learn:wrong:math` / `learn:srs:math` / `learn:daily:math` / `learn:done:math` / `learn:streak` |
| 文件清理 | 早期脚手架文件已删除，全站 `check.py` 通过 |
| 第二批 | 低龄友好（0.75×/1×/1.25× 倍速、小学「今天要弄明白」）、课堂模式（`assets/js/classroom.js`、`?classroom=1`、随堂出题）、`assets/js/subtitles.js`、`site/make_subtitles.py` |
| 本地预览 | `server.cjs` 支持 Range / 206 |
| 规则遵守 | 章节时间按钮 0、互动实验室引用 0；播放器倍速保留 |

## 二、2026-12-31 第二轮已完成（本地待提交）

| 项 | 状态 |
|---|---|
| 换行符清理 | 59 个 `lesson-*.html` 的 CRLF/LF 差异已清；`site/build.py` 写文件统一 `newline="\n"`，重建不再产生换行符噪声 |
| 教材版本映射 | 小学 / 初中（含初升高衔接）129 节新增 `source.textbookAlt`（人教版对照）；课时页「依据与出处」显示「教材对照」；`lessons.html` 搜索支持人教版章节名（含「人教版 三年级上册」省略学段写法）；`docs/curriculum-sources.md` 增加「人教版对照」列；`check.py` 校验 `missing_textbookAlt=0`、`alt_not_in_doc=0` |
| 三站 localStorage 键统一 | 数学站：`learn:*:math`；英语站：`learn:wrong/srs/daily/done/goal:english`（旧 `flashcard:*` 学习键首次打开自动迁移）；语文站：`learn:done:chinese`、`learn:game:chinese`（旧 `moyun_progress_v2` / `moyun_game_v2` 自动迁移）、`learn:daily:chinese`；三站共用 `learn:streak`（语文站标记已学即写入每日记录与打卡） |
| 26 节高中图文课补视频 | 26 节全部补齐 edulab 板书视频（1920×1080、24fps、中文配音、逐句字幕）；`assets/videos/<id>.mp4`、`posters/`、`covers/`、`chapters.json` 同步；`site/lessons.py` 填入 `video` 与 `videoNote`；`edulab-rebuild/<id>/` 保留 `lesson.json`、`subtitles.srt` |
| 字幕 | 按约定不给旧视频补字幕；新视频自带 SRT，`assets/js/subtitles.js` 覆盖从 28 节增至 54 节 |
| 文档口径 | `README.md`、`docs/audit.md`、`docs/coverage.md`、`docs/hs-plan.md`、`docs/content-review-plan.md`、`docs/video-rebuild-queue.md` 全部刷新为 171 节 / 171 支 1080p 视频 |

`site/check.py` 结果：`[LINKS] broken=0`、`[PAGES] lesson pages=171`、`[SOURCES] lessons=171 missing_standard_or_textbook=0 missing_textbookAlt=0 alt_not_in_doc=0`、`[PROGRESS] assets_ok=True pages_without_stable_qid=0`、`[PASS] all checks passed`。

## 三、剩余 / 说明

1. **提交与推送**：数学站本轮 300 个文件（含 26 支新 mp4、198MB）已提交并推送上线，仓库 topics 已设为 `k12-math`、`education`、`math-animation`、`manim`、`static-site`、`html`、`vanilla-js`、`edtech`、`chinese`；英语站（`assets/app.js`、`skills/english-textbook-flashcards/templates/site/assets/app.js`、`README.md`）与语文站（`index.html`、`game/index.html`、`README.md`）仍为本地未提交改动。
2. **体积**：`assets/videos` 现约 839MB（171 支，`du` 约 870M）；新视频以 CRF 24 压缩，仍在 GitHub Pages 1GB 限制内。
3. **字幕覆盖**：剩余 117 支旧视频无独立字幕，按约定不再补做。
4. **可选延展**：高中主依据即人教 A 版，未设 `textbookAlt`（如需要可再补北师大版高中对照）；26 节新视频为纯板书，如需要可再补函数图像 / 立体几何图。

## 四、推送方式备忘

本机 `github.com:443` git 通道传输 >100MB 会被重置，需读取环境变量 `GITHUB_TOKEN` 走 GitHub Git Data API（`POST /git/blobs` 逐个上传缺失 blob → `POST /git/trees` → `POST /git/commits` → `PATCH /git/refs/heads/main`）；远端树与本地树 SHA 一致即可确认无遗漏，推送后 `git fetch origin main` 同步本地引用。
