# CSP 认证备考 · 知识地图 + 刷题计划 + 模考计时

> 面向 **CCF CSP 认证**（Certified Software Professional）的备考工作台：官方赛制、五题策略、知识地图、刷题计划、资料与 4 小时模考计时器。
> 纯静态站点，离线可用。

![预览](docs/preview.png)

## 这是什么

- **赛制速查**：4 小时、5 题、每题 100 分（500 分）——来自 CCF CSP 官网 [简介](https://cspro.org/cms/show.action?code=publish_8ac21fad9d27f22a019f7e5a821c0129&siteid=100000&newsid=bdd5e19686364fcb8256827987436c59&channelid=0000000114)
- **五题策略**：Q1/Q2 基本盘（≤1 小时）、Q3 大模拟（约 45 分钟，当系统工程拆解）、Q4/Q5 深水区（按数据规模拿部分分）——来自 CCF 官方经验分享 [《CSP 题型分析与考场应对策略》](https://cspro.org/cms/show.action?code=publish_8ac21fad9d27f22a019f7e5a821c0129&siteid=100000&newsid=64df9772f13f423fbd9a398cb79991d7&channelid=0000000119)
- **知识地图**：基础（C++/复杂度/排序/二分/前缀和/双指针/分治）→ 数据结构（栈队列/堆/链表/树/并查集/哈希/树状数组/线段树/字符串）→ 算法（贪心/DP/背包/图论/搜索/数论/对拍）→ 大模拟 → 应试策略，共 37 个条目，可勾选
- **刷题计划**：参考官方建议「基础烂熟 → 以题带点刷真题」，分 3 阶段 8 项
- **资料**：全部带来源链接（官方 + 开源 + 刷题站），并标注 **CSP-J/S（青少年信息学奥赛）≠ CCF CSP 认证**
- **模考计时**：4 小时倒计时、时间块划分（Q1+Q2 / Q3 / Q4+Q5）、最后 30 分钟提醒

## 页面

| 页面 | 说明 |
| --- | --- |
| `index.html` | 赛制 / 题型策略 / 知识地图 / 刷题计划 / 资料 |
| `timer.html` | 模考计时器（240 分钟倒计时 + 建议时间块） |

## 数据与正确性

- 赛制、题型、策略均引用 CCF 官方页面（链接见页面「资料与来源」）
- 下次考试时间「第 45 次预计 2027-03-29」是按往年 3/9/12 月规律**推断**，页面已标注「以官网为准」
- 知识点分级是备考建议，不是官方大纲；官方考察范围表述为「程序设计、数据结构、算法、相关数学基础」
- `data/csp.js` 里每条知识点、每份资料都可追溯到出处；发现错误欢迎提 Issue

## 怎么改

编辑 `data/csp.js`：
- `strategy` 五题策略
- `modules` 知识地图（`items` 里加 `{ id, name, desc }`）
- `plan.steps` 刷题计划
- `resources` 资料

勾选状态存在浏览器 `localStorage`（`csp.` 前缀），不进仓库。

## 相关项目

- [保研工作台](https://xinyuzhang610.github.io/baoyan-workbench/)：推免通知、材料清单、信息卡、时间线
- [学习笔记](https://xinyuzhang610.github.io/learning-notes/)：手写风项目复盘 + 跨保计划
- [数模 MathorCup 2026](https://xinyuzhang610.github.io/mathorcup-2026/)：竞赛展示页

## License

MIT