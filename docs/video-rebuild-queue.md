# 数益坊：接下来要做的视频清单（edulab 重制队列）

> 基于当前在线版本 `618d2637` 生成 · 163 节课 / 137 支视频 / 26 节高中图文课

## 一、当前进度

已用 edulab 完成的 4 支（均已替换到 `assets/videos/`、同步封面/海报/章节并推送）：

| 课时 id | 标题 | 年级 | 现时长 | 用的模板 |
| --- | --- | --- | ---: | --- |
| `gougu-dingli` | 勾股定理 | 八年级 | 130s | edu-math-video 板书（互动课堂口吻，whiteboard） |
| `coushifa` | 凑十法 | 一年级 | 50s | handdrawn 手绘动画 |
| `pingjun-shu` | 平均数 | 四年级 | 61s | handdrawn 手绘动画 |
| `sanjiaoxing-mianji` | 三角形的面积 | 五年级 | 64s | handdrawn 手绘动画 |

剩余：**72 支 720p 待升级 + 26 节图文课暂无视频**；65 支 1080p 中除上述 4 支外，未发现内容硬伤，暂不动。

模板选择原则：**图形要靠「动」才讲得懂** → `handdrawn`（手写 anim.js，动作自由，支持中英双语字幕）；**概念/公式/推理板书** → `lesson.json` 板书引擎（`chalk` / `whiteboard` / `notebook` / `lab` 四风格切换，自动配音、逐字字幕、布局校验）。

朗读文本一律去掉 `[拼音]` 标注并改写为无歧义口语，防止「长度→长长」类同音字误读。

## 二、P0：视频里还留着内容硬伤，必须最先重做（2 支）

上一轮修 6 处硬伤时只重出了 3 支视频（`coushifa`、`pingjun-shu`、`sanjiaoxing-mianji`），下面 2 支**文字已修、视频仍是旧口播**，属于「页面与视频说法不一致」：

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `duishu-hanshu` | 对数与对数函数 | 高一 | 111s | 文字已修「a>1 向下 / 0<a<1 向上」，**视频仍是旧口播**；重做必须分底数 |
| `sanjiao-hengbian` | 三角恒等变换 | 高一 | 116s | 文字已补辅助角 `cosφ、sinφ` 条件，**视频仍是旧口播**；重做须补 a>0 讨论 |

→ 推荐 `edu-math-video` 板书（`chalk`），互动课堂口吻，重出 1080p/30fps。

## 三、P1：高中 720p 板书推导型（11 支，含集合/函数/不等式/三角）

这批和刚做好的勾股定理一样，是「老师黑板前一步步推导」的最佳场景，可直接把现成 `knowledge` 转成 `lesson.json`，自动化程度最高：

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `h0-yinshi-fenjie` | 因式分解强化 | 初升高衔接 | 206s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `jihe-yunsuan` | 集合的概念与运算 | 高一 | 91s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `chongyao-tiaojian` | 充分条件与必要条件 | 高一 | 92s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `liangci-mingti` | 全称量词与存在量词 | 高一 | 83s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `budengshi-xingzhi` | 不等式的性质 | 高一 | 82s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `jiben-budengshi` | 基本不等式 | 高一 | 86s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `hanshu-gainian` | 函数的概念与表示 | 高一 | 88s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `hanshu-xingzhi` | 单调性、奇偶性与周期性 | 高一 | 90s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `mihanshu` | 幂函数 | 高一 | 82s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `hanshu-moxing` | 函数模型及应用 | 高一 | 82s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |
| `zhishu-hanshu` | 指数与指数函数 | 高一 | 115s | 板书推导：`chalk` / `notebook`，公式用 KaTeX |

## 四、P2：初中 720p 板书推导型（24 支）

沿用 `gougu-dingli` 的互动课堂板书；优先 `gougu-nidingli`（与勾股成正反对照）：

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `gougu-nidingli` | 勾股定理的逆定理 | 八年级 | 180s | 优先：与已重做的勾股定理配套 |
| `hanshu-yici` | 函数概念与一次函数 | 八年级 | 220s | 板书推导：`chalk` / `whiteboard` |
| `pinlv-gailv` | 频率与概率 | 八年级 | 217s | 板书推导：`chalk` / `whiteboard` |
| `erci-genshi` | 二次根式 | 八年级 | 192s | 板书推导：`chalk` / `whiteboard` |
| `eryuan-yici` | 二元一次方程组 | 八年级 | 191s | 板书推导：`chalk` / `whiteboard` |
| `yiyuan-budengshi` | 一元一次不等式（组） | 八年级 | 184s | 板书推导：`chalk` / `whiteboard` |
| `fanbili-hanshu` | 反比例函数 | 八年级 | 174s | 板书推导：`chalk` / `whiteboard` |
| `teshu-pingxing-sibianxing` | 特殊平行四边形 | 八年级 | 201s | 板书推导：`chalk` / `whiteboard` |
| `xiangsi-sanjiaoxing` | 相似三角形 | 八年级 | 179s | 板书推导：`chalk` / `whiteboard` |
| `shitu-touying` | 视图与投影 | 八年级 | 214s | 板书推导：`chalk` / `whiteboard` |
| `yiyuan-erci-fangcheng` | 一元二次方程 | 九年级 | 206s | 板书推导：`chalk` / `whiteboard` |
| `erci-fangcheng-yingyong` | 一元二次方程的应用 | 九年级 | 231s | 板书推导：`chalk` / `whiteboard` |
| `yuan-jiben-xingzhi` | 圆的基本性质 | 九年级 | 199s | 板书推导：`chalk` / `whiteboard` |
| `lieju-fa-gailv` | 列举法求概率 | 九年级 | 200s | 板书推导：`chalk` / `whiteboard` |
| `ruijiao-sanjiao-hanshu` | 锐角三角函数 | 九年级 | 217s | 板书推导：`chalk` / `whiteboard` |
| `jie-zhijiao-sanjiaoxing` | 解直角三角形 | 九年级 | 195s | 板书推导：`chalk` / `whiteboard` |
| `fangcheng-budengshi-yingyong` | 方程与不等式应用 | 九年级 | 219s | 板书推导：`chalk` / `whiteboard` |
| `hanshu-fangcheng-tuxiang` | 函数与方程、不等式的图像 | 九年级 | 187s | 板书推导：`chalk` / `whiteboard` |
| `tongjitu-xuanze` | 统计图的选择与综合实践 | 九年级 | 185s | 板书推导：`chalk` / `whiteboard` |
| `zhijiao-sanjiaoxing` | 直角三角形的性质 | 八年级 | 58s | 板书推导：`chalk` / `whiteboard` |
| `fangcha` | 方差 | 八年级 | 60s | 板书推导：`chalk` / `whiteboard` |
| `kexue-jishufa` | 科学记数法 | 七年级 | 63s | 板书推导：`chalk` / `whiteboard` |
| `daishushi-qiuzhi` | 代数式求值 | 七年级 | 57s | 板书推导：`chalk` / `whiteboard` |
| `tixing-tuxing` | 梯形 | 八年级 | 63s | 板书推导：`chalk` / `whiteboard` |

## 五、P3：中考专题 7 支 + 高中/初中动态演示型（19 支）

### 5.1 中考专题（板书，可批量套模板）

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `zhongkao-shu-yu-shi` | 数与式（中考专题） | 中考专题 | 188s | 复习课：`notebook`，突出模型与易错 |
| `zhongkao-fangcheng-budengshi` | 方程与不等式（中考专题） | 中考专题 | 183s | 复习课：`notebook`，突出模型与易错 |
| `zhongkao-hanshu-yingyong` | 函数及其应用（中考专题） | 中考专题 | 176s | 复习课：`notebook`，突出模型与易错 |
| `zhongkao-sanjiaoxing-sibianxing` | 三角形与四边形（中考专题） | 中考专题 | 187s | 复习课：`notebook`，突出模型与易错 |
| `zhongkao-yuan-sanjiao-hanshu` | 圆与三角函数（中考专题） | 中考专题 | 167s | 复习课：`notebook`，突出模型与易错 |
| `zhongkao-tongji-gailv` | 统计与概率（中考专题） | 中考专题 | 170s | 复习课：`notebook`，突出模型与易错 |
| `zhongkao-yazhou-jieti` | 压轴题拆解（中考专题） | 中考专题 | 185s | 复习课：`notebook`，突出模型与易错 |

### 5.2 高中动态演示型（handdrawn）

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `h0-erci-hanshu-gen` | 二次函数图像与根的分布 | 初升高衔接 | 178s | 函数/单位圆/根分布需要连续运动 |
| `hanshu-lingdian` | 函数的零点 | 高一 | 80s | 函数/单位圆/根分布需要连续运动 |
| `sanjiao-dingyi` | 三角函数定义与诱导公式 | 高一 | 107s | 函数/单位圆/根分布需要连续运动 |
| `sanjiao-tuxiang` | 三角函数图像与性质 | 高一 | 99s | 函数/单位圆/根分布需要连续运动 |

### 5.3 初中动态演示型（handdrawn）

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `quandeng` | 全等三角形 | 八年级 | 236s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `duicheng-dengyao` | 轴对称与等腰三角形 | 八年级 | 230s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `pingxing-xingzhi` | 平行四边形 | 八年级 | 172s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `erci-hanshu` | 二次函数 | 九年级 | 189s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `zhixian-yuan-weizhi` | 直线与圆的位置关系 | 九年级 | 188s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `yuan-zhong-jisuan` | 圆中的计算 | 九年级 | 189s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `chigui-zuotu` | 尺规作图 | 九年级 | 181s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |
| `weisi` | 图形的位似 | 九年级 | 62s | 剪拼/重合/折纸/画弧/作辅助线需要动画 |

## 六、P4：小学 720p（16 支，其中 14 支动态）

### 6.1 动态演示型（handdrawn，沿用已跑通的 `edulab-handdrawn` 工程）

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `tuiwei-jianfa` | 退位减法 | 一年级 | 114s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `bai-yinei-jiajian` | 100 以内加减法 | 一年级 | 122s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `liangwei-cheng-liangwei` | 两位数乘两位数 | 三年级 | 98s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `chufa-liangwei` | 除数是两位数的除法 | 四年级 | 82s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `jieti-celue` | 解决问题的策略 | 四年级 | 82s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `sanjiaoxing-neijiaohe` | 三角形的认识 | 四年级 | 82s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `changfangti-zhankaitu` | 长方体的展开图 | 五年级 | 76s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `biaomianji` | 长方体和正方体的表面积 | 五年级 | 79s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `zhexian-tongjitu` | 折线统计图 | 五年级 | 79s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `tansuo-guilv` | 探索规律 | 四年级 | 71s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `weizhi-shunxu` | 位置与顺序 | 一年级 | 70s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `renminbi-renshi` | 认识人民币 | 一年级 | 49s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `dapei-tuili` | 数学广角：搭配与推理 | 三年级 | 58s | 小棒/摆图/连线/展开/撕角，动作即教学 |
| `queding-weizhi` | 确定位置 | 五年级 | 61s | 小棒/摆图/连线/展开/撕角，动作即教学 |

### 6.2 板书型（可暂缓）

| 课时 id | 标题 | 年级 | 现时长 | 建议动作 / 重点 |
| --- | --- | --- | ---: | --- |
| `gujisuan` | 估算 | 三年级 | 72s | 低优先，概念讲解为主 |
| `shuju-diaocha` | 数据收集与整理 | 三年级 | 54s | 低优先，概念讲解为主 |

## 七、P5：26 节高中图文课（新增视频，不是重制）

这些课是有意设计为「文字 + 例题 + 变式 + 练习」的，不是漏视频。若以后要补，知识点文本现成，可半自动生成 `lesson.json` 批量出片；`shuangquxian`（双曲线例 2）与 `daoshu-gainian`（导数概念）刚修过错题，补视频务必基于修后文本：

| 课时 id | 标题 | 年级 | 备注 |
| --- | --- | --- | --- |
| `xiangliang-yunsuan` | 平面向量的线性运算 | 高一 | 图文精讲，可批量转板书视频 |
| `xiangliang-shuliangji` | 数量积与坐标运算 | 高一 | 图文精讲，可批量转板书视频 |
| `jie-sanjiaoxing` | 正弦定理与余弦定理 | 高一 | 图文精讲，可批量转板书视频 |
| `fushu` | 复数 | 高一 | 图文精讲，可批量转板书视频 |
| `liti-chubu` | 立体几何初步 | 高一 | 图文精讲，可批量转板书视频 |
| `kongjian-xiangliang` | 空间向量与立体几何 | 高二 | 图文精讲，可批量转板书视频 |
| `zhixian-fangcheng` | 直线与方程 | 高二 | 图文精讲，可批量转板书视频 |
| `yuan-fangcheng` | 圆的方程 | 高二 | 图文精讲，可批量转板书视频 |
| `sanshitu` | 三视图与空间想象 | 高一 | 图文精讲，可批量转板书视频 |
| `tuoyuan` | 椭圆 | 高二 | 图文精讲，可批量转板书视频 |
| `shuangquxian` | 双曲线 | 高二 | 刚修过例题/表述，补视频务必用修后文本 |
| `paowuxian` | 抛物线 | 高二 | 图文精讲，可批量转板书视频 |
| `zhixian-yuanzhuiquxian` | 直线与圆锥曲线 | 高二 | 图文精讲，可批量转板书视频 |
| `zhuiquxian-zonghe` | 圆锥曲线综合 | 高三 | 图文精讲，可批量转板书视频 |
| `shulie-gainian` | 数列的概念与通项 | 高二 | 图文精讲，可批量转板书视频 |
| `dengbi-shulie` | 等比数列 | 高二 | 图文精讲，可批量转板书视频 |
| `shulie-qiuhe` | 数列求和 | 高二 | 图文精讲，可批量转板书视频 |
| `daoshu-gainian` | 导数的概念与运算 | 高二 | 刚修过例题/表述，补视频务必用修后文本 |
| `daoshu-yingyong` | 导数的应用 | 高三 | 图文精讲，可批量转板书视频 |
| `jishu-yuanli` | 计数原理 | 高二 | 图文精讲，可批量转板书视频 |
| `pailie-zuhe` | 排列与组合 | 高二 | 图文精讲，可批量转板书视频 |
| `erxiangshi` | 二项式定理 | 高二 | 图文精讲，可批量转板书视频 |
| `suiji-shijian-gailv` | 随机事件与概率 | 高二 | 图文精讲，可批量转板书视频 |
| `suiji-bianliang` | 离散型随机变量及其分布 | 高二 | 图文精讲，可批量转板书视频 |
| `chouyang-guji` | 抽样与样本估计 | 高二 | 图文精讲，可批量转板书视频 |
| `huigui-duli` | 回归分析与独立性检验 | 高三 | 图文精讲，可批量转板书视频 |

## 八、执行顺序与验收口径

1. **P0（2 支）** → 立刻消除视频与文字的矛盾；

2. **P1（11 支）** → 高中 720p 板书批量化，统一 1080p/30fps + KaTeX + 逐字字幕 + SRT + 可复现 `lesson.json`；

3. **P2 先做 `gougu-nidingli`**，再按章推进其余 23 支；

4. **P3/P4 动态课**沿用 `edulab-handdrawn` 的 `anim.js + engine.js + build_audio.py` 流程，每支验收：配音文本零拼音标注、章节时间与静音缝对齐、封面/海报抽帧更新、`site/check.py` 报 `broken=0`。


**不建议动**：65 支 1080p 中无硬伤的 61 支（含刚替换的 4 支），先保留现有动态质量。
