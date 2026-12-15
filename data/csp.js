// CCF CSP 认证备考：规则、知识地图、刷题计划、资料
// 依据：CCF CSP 官网「简介」(2026-08-03) + 官方经验分享《CSP 题型分析与考场应对策略》(2026-03-12)
window.CSP = {
  updated: '2026-12-15',
  exam: {
    name: 'CCF CSP 认证（Certified Software Professional）',
    short: '软考？不是。CSP 是中国计算机学会（CCF）的软件能力认证，保研/考研复试/求职都认。',
    facts: [
      { k: '形式', v: '上机编程，共 5 道题，每题 100 分，总分 500 分' },
      { k: '时长', v: '4 小时（240 分钟）' },
      { k: '考察范围', v: '程序设计、数据结构、算法、相关数学基础（CCF 统一命题、统一评测）' },
      { k: '考试时间', v: '每年约 3 次（3 月、9 月、12 月）；第 44 次为 2026-12-13，下次预计 2027 年 3 月下旬（以官网为准）' },
      { k: '报名', v: 'cspro.org 实名注册 → 报名考试 → 选考点 → 缴费；校内团报更便宜' },
      { k: '认可度', v: '部分高校作为保研条件/考研复试参考/加分；企业招聘优先通道' },
    ],
  },
  // 官方经验：五道题阶梯式分布
  strategy: [
    { id: 'q1', name: 'Q1', tag: '基本盘', target: '20—30 分钟', points: '基础数据结构、简单模拟、基础数学推导', tip: '目标：又快又稳拿满分。读题仔细，先草稿纸上过边界条件，注意数据规模。' },
    { id: 'q2', name: 'Q2', tag: '基本盘', target: '20—30 分钟', points: '基础数据结构、排序/二分、简单图或数学', tip: '和 Q1 一起控制在 1 小时内解决，给后面留足时间。' },
    { id: 'q3', name: 'Q3', tag: '分水岭', target: '40—50 分钟', points: '超长题干的大模拟：规则解析、文本处理、业务逻辑', tip: '不要一上来写代码。花 15—20 分钟拆解成流程图，设计结构体和独立小函数，模块化降低调试难度。' },
    { id: 'q4', name: 'Q4', tag: '深水区', target: '40—60 分钟', points: '图论（最短路/MST）、高级数据结构（线段树）、复杂 DP', tip: '看数据规模拿部分分：小数据写 O(n²) 暴力或基础模拟，投入产出比高于死磕正解。' },
    { id: 'q5', name: 'Q5', tag: '深水区', target: '40—60 分钟', points: '图论、树、数学推导、复杂状态设计', tip: '同样先写暴力/特殊性质骗分；不追求满分，追求总分最大。' },
  ],
  // 知识地图：按「基础 → 数据结构 → 算法 → 大模拟 → 应试」
  modules: [
    {
      id: 'basic', name: '① 语言与基础', color: '#3f7d5a',
      desc: 'C++ 是考场上最稳的选择（STL 齐全、性能好）；先把基础写熟到不用想。',
      items: [
        { id: 'b1', name: 'C++ 输入输出与快读', desc: 'cin/cout 关闭同步、scanf/printf；大数据量注意 I/O 效率' },
        { id: 'b2', name: '复杂度分析', desc: '能根据数据规模估算 O(n²) / O(n log n) / O(n) 的可行性' },
        { id: 'b3', name: '枚举与模拟', desc: '按题意逐步模拟，边界与特殊值先想清楚' },
        { id: 'b4', name: '排序', desc: 'sort 自定义比较；归并/快排思想；稳定排序' },
        { id: 'b5', name: '二分查找', desc: '整数二分模板、二分答案、边界处理' },
        { id: 'b6', name: '前缀和与差分', desc: '一维/二维前缀和、区间加、差分数组' },
        { id: 'b7', name: '双指针 / 滑动窗口', desc: '有序数组、区间计数、最长/最短区间' },
        { id: 'b8', name: '递归与分治', desc: '递归出口、分治拆分、复杂度主定理（会用即可）' },
      ],
    },
    {
      id: 'ds', name: '② 数据结构', color: '#2f6f8f',
      desc: 'CSP 常考：栈/队列/堆/树/并查集/哈希/线段树。能自己手写，不只靠 STL。',
      items: [
        { id: 'd1', name: '栈与队列', desc: '单调栈、单调队列；括号匹配、表达式求值' },
        { id: 'd2', name: '堆 / 优先队列', desc: 'priority_queue；TopK、合并、Dijkstra 辅助' },
        { id: 'd3', name: '链表', desc: '数组模拟链表（next/prev）、双向链表' },
        { id: 'd4', name: '树与二叉树', desc: '前中后序/层序遍历、BST、树的重心、LCA' },
        { id: 'd5', name: '并查集', desc: '路径压缩 + 按秩合并；连通块、Kruskal' },
        { id: 'd6', name: '哈希表 / set / map', desc: '计数、去重、有序集合（multiset / set）' },
        { id: 'd7', name: '树状数组', desc: '单点修改 + 前缀查询、区间修改' },
        { id: 'd8', name: '线段树', desc: '区间查询/修改、懒标记（CSP 高级题常见）' },
        { id: 'd9', name: '字符串基础', desc: 'KMP、字符串哈希、Trie（字典树）' },
      ],
    },
    {
      id: 'algo', name: '③ 算法', color: '#b5651d',
      desc: '高频：贪心、DP、图论、搜索。先学「能用起来」的版本，再补优化。',
      items: [
        { id: 'a1', name: '贪心', desc: '排序后贪、区间调度、反悔贪心（了解）' },
        { id: 'a2', name: '动态规划入门', desc: '线性 DP、状态设计、转移方程、初始化/边界' },
        { id: 'a3', name: '背包问题', desc: '01 背包、完全背包、多重背包、分组背包' },
        { id: 'a4', name: '区间 / 树形 DP', desc: '石子合并模型、树上选点' },
        { id: 'a5', name: '图论基础', desc: 'BFS/DFS、连通性、二分图判定、拓扑排序' },
        { id: 'a6', name: '最短路', desc: 'Dijkstra（堆优化）、Floyd、SPFA（少用）' },
        { id: 'a7', name: '最小生成树', desc: 'Kruskal + 并查集、Prim' },
        { id: 'a8', name: '搜索与剪枝', desc: 'DFS 回溯、剪枝、记忆化搜索' },
        { id: 'a9', name: '数论基础', desc: 'gcd/lcm、素数筛、快速幂、同余与逆元' },
        { id: 'a10', name: '对拍与调试', desc: '生成随机数据 + 暴力 + 正解对拍；常见 WA/TLE/RE 排查' },
      ],
    },
    {
      id: 'sim', name: '④ 大模拟专项', color: '#6b5b95',
      desc: 'Q3 是 CSP 的分水岭：题干长、逻辑多、纯工程能力，不涉及高深算法。',
      items: [
        { id: 's1', name: '长题干拆解', desc: '先圈题干里的「规则/格式/数据范围」，再画流程图' },
        { id: 's2', name: '字符串解析', desc: 'split、按行读、状态机、容错' },
        { id: 's3', name: '面向对象 / 结构体封装', desc: '把实体和操作封成结构体与函数' },
        { id: 's4', name: '模块化与命名', desc: '拆成独立小函数，逐一测试；变量命名清晰' },
        { id: 's5', name: '大模拟真题练习', desc: '找 2—3 道历年 Q3 限时手写，练「拆 + 写 + 调」' },
      ],
    },
    {
      id: 'exam', name: '⑤ 应试策略', color: '#8a7663',
      desc: '来自 CCF 官方对高分考生的访谈：时间分配与得分策略决定最终排位。',
      items: [
        { id: 'e1', name: '先易后难', desc: '按 Q1→Q2→Q3→Q4→Q5 做；卡住超过 15 分钟先跳' },
        { id: 'e2', name: '按数据规模拿分', desc: '看测试点数据范围，先写暴力/特殊性质版本' },
        { id: 'e3', name: '时间预算', desc: '前两题 ≤1 小时；Q3 约 45 分钟；Q4/Q5 剩余时间' },
        { id: 'e4', name: '提交前检查', desc: '数据范围（long long）、数组大小、初值、边界、文件读写' },
        { id: 'e5', name: '模考至少 2 次', desc: '4 小时 5 题完整限时，用模拟系统/真题环境' },
      ],
    },
  ],
  // 刷题计划（可勾选）
  plan: {
    title: '刷题计划（参考官方建议：基础烂熟 → 以题带点刷真题）',
    steps: [
      { id: 'p1', name: '第 1 阶段（2 周）', items: [
        { id: 'p1-1', name: 'LeetCode Hot 100 过一遍（数组/字符串/哈希/双指针/栈/队列/链表/树）', desc: '每天 2—3 题，重点在写对 + 说清复杂度' },
        { id: 'p1-2', name: '洛谷 / NowCoder 入门题 30 道', desc: '熟悉 C++ 手写与 OJ 提交' },
      ]},
      { id: 'p2', name: '第 2 阶段（2 周）', items: [
        { id: 'p2-1', name: 'DP 专题：线性/背包/区间（各 10—15 题）', desc: '参考代码随想录 / 题单' },
        { id: 'p2-2', name: '图论专题：BFS/DFS/最短路/MST/拓扑（各 5—8 题）', desc: '手写邻接表 + 堆优化 Dijkstra' },
        { id: 'p2-3', name: '大模拟 2 道：限时 40 分钟手写', desc: '练模块化拆解' },
      ]},
      { id: 'p3', name: '第 3 阶段（考前 2 周）', items: [
        { id: 'p3-1', name: 'CSP 历年真题：做 3—5 套（限时 4 小时）', desc: '官方模拟系统 sim.csp.thusaac.com' },
        { id: 'p3-2', name: '每题写题解/记录卡点', desc: '错题归类：题意、算法、实现、边界' },
        { id: 'p3-3', name: '考前 3 天：回顾模板 + 只做简单题保持手感', desc: '别在考前学新算法' },
      ]},
    ],
  },
  // 资料（全部带来源，正确性可追溯）
  resources: [
    { name: 'CCF CSP 认证官网', url: 'https://cspro.org', desc: '报名、考试通知、成绩查询、往期真题入口', tag: '官方' },
    { name: 'CSP 简介（官方）', url: 'https://cspro.org/cms/show.action?code=publish_8ac21fad9d27f22a019f7e5a821c0129&siteid=100000&newsid=bdd5e19686364fcb8256827987436c59&channelid=0000000114', desc: '考试形式（5 题 500 分）、考察范围（程序设计/数据结构/算法/数学）', tag: '官方' },
    { name: '往期真题模拟系统', url: 'https://sim.csp.thusaac.com/', desc: '官方在线模拟评测（报名后可用兑换码）', tag: '官方' },
    { name: '真题解析（CCF 数字图书馆）', url: 'https://dl.ccf.org.cn/albumList/albumSecondary.html?xl=CSP&selectType=hy', desc: 'CCF 官方真题解析', tag: '官方' },
    { name: 'CSP 高分说：题型分析与考场策略', url: 'https://cspro.org/cms/show.action?code=publish_8ac21fad9d27f22a019f7e5a821c0129&siteid=100000&newsid=64df9772f13f423fbd9a398cb79991d7&channelid=0000000119', desc: 'Q1/Q2 基本盘、Q3 大模拟、Q4/Q5 拿部分分（官方经验分享）', tag: '官方' },
    { name: 'CCF-CSP-CheatSheet', url: 'https://github.com/PassionBUT/CCF-CSP-CheatSheet', desc: 'CSP 认证备考指南 + 考场速查表 + 算法模板（★45）', tag: '开源' },
    { name: 'Hello 算法', url: 'https://github.com/krahets/hello-algo', desc: '动画图解数据结构和算法（★133k），入门友好', tag: '开源' },
    { name: '代码随想录', url: 'https://programmercarl.com/', desc: '按题型分类的刷题路线与题解（中文，免费）', tag: '刷题路线' },
    { name: 'OI-Wiki', url: 'https://oi-wiki.org/', desc: '算法竞赛知识百科：数据结构、图论、DP 模板', tag: '知识库' },
    { name: 'algorithm-visualizer', url: 'https://github.com/algorithm-visualizer/algorithm-visualizer', desc: '算法可视化平台（★49.7k）：看 BFS/DP/排序怎么一步步跑（要挂代理）', tag: '开源' },
    { name: '代码随想录（GitHub）', url: 'https://github.com/youngyangyang04/leetcode-master', desc: '《代码随想录》LeetCode 刷题攻略（★62.9k）：200 道经典题目顺序 + 60 万字详解', tag: '刷题路线' },
    { name: '洛谷', url: 'https://www.luogu.com.cn/', desc: '国内题号最全的 OJ；可找 CSP 真题与题单', tag: '刷题' },
    { name: 'mingyush/csp', url: 'https://github.com/mingyush/csp', desc: '⚠️ 这是 CSP-J/S（青少年信息学奥赛）资料库，不是 CCF CSP 认证；入门算法可参考，别混淆赛制', tag: '注意区分' },
  ],
  // 模考计时
  mock: {
    totalMinutes: 240,
    blocks: [
      { id: 'q12', name: 'Q1 + Q2', minutes: 60, tip: '基本盘，目标满分' },
      { id: 'q3', name: 'Q3 大模拟', minutes: 45, tip: '先拆解再写，模块化' },
      { id: 'q45', name: 'Q4 + Q5', minutes: 135, tip: '先暴力拿部分分' },
    ],
  },
};
