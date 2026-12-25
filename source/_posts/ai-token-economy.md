---
title: AI 的 Token 经济：把每一欧元的产出算清楚
date: 2026-12-25 10:00:00
tags:
  - AI
  - Token
  - 成本管理
  - 上下文工程
categories:
  - visualised-theory
permalink: /visualised-theory/ai-token-economy/
description: AI 给了你超能力，也悄悄塞给你一份没签过的管理职责。这篇讲清楚 Token 账单怎么来的、注意力在什么时候开始退化，以及怎么用"分层模型 + 三根调节杆"把成本压回合理区间。
---

<link rel="stylesheet" href="/css/visualised-theory.css">
<script src="/js/visualised-theory.js" defer></script>

<div class="vt-root vt-page">

<div class="vt-hero vt-wrap">
<h1 data-typewriter>AI 的 Token 经济</h1>
<p>AI 给了你和你带的团队超能力，但同时也塞给你一份你从没签过的管理职责。这篇把这件事算清楚。</p>
</div>

<div class="vt-wrap">

<div class="vt-slide vt-reveal">

## 先做个思想实验：一位奇怪的外部顾问

设想一下，公司给你指派了一位外部顾问。

履历上写得很漂亮：什么都知道、出活极快、从不推辞、随叫随到。但真正共事几天，你会发现这位顾问有三个致命毛病——**他从不反问、他不按天计费、而且他什么都不记得**。

![一位有着奇怪特质的外部顾问](/media/visualised-theory/ai-token-economy/motivation.jpg)

把这三条对照到 LLM 上：

- **随叫随到，从不推辞** —— 任务再小再偏它都接。你以为这是美德，其实它是在替你做本该由人做的判断。
- **不问问题，只会假设** —— 它按字面理解指令，中间留白的地方自己填。这是最容易出事的地方。
- **按字计费，没有日费** —— 每一次提示、每一次工具调用、每一次返工，都在账单上累加。
- **什么都不记得** —— 每次新对话都从零开始。昨天的活儿对它而言从未发生。

> **顾问这个比喻的价值**：它把一堆抽象的模型机制，翻译成了你本来就熟悉的用人语言。管理 AI 和管理一位超强但有硬伤的外部专家，所需的动作几乎一致——委派、验收、砍掉不划算的部分。

</div>

<div class="vt-slide vt-reveal">

## 一个人被提权，一群人被升级

如果你把 AI 当成一位能力很强的新同事，那你面对的其实是两道门。

![从个人杠杆到组织升级](/media/visualised-theory/ai-token-economy/motivation_lead-one-upskill-many.jpg)

**第一道门 · 个人**：用好 AI 的人，通过指挥"合成劳动力"，个人产出可以放大 5–20 倍。

**第二道门 · 组织**：把整个团队升级成"熟练的指挥者"，让组织整体学会驾驭自动化系统。

> 可以选择不管理它。不管理的人会被管理的人甩开——这不是焦虑话术，而是这两道门的实际落差。

</div>

<div class="vt-slide vt-reveal">

## AI 的四个时代

每一轮新技术，都会催生一门人类必须学会应对的新学科。

![AI 的四个时代](/media/visualised-theory/ai-token-economy/motivation_the-four-eras-of-ai.jpg)

| 时期 | 主导形态 | 对应学科 |
|---|---|---|
| 2022–23 | 对话式工作流 | **提示工程** —— 把话说清楚、给例子、问到位 |
| 2024–25 | 智能体工作流 | **上下文工程** —— AGENTS.md、skills、精简的结构化记忆 |
| 2025–26 | 自主工作流 | **驾驭工程（Harness Engineering）** —— 工具、确定性测试、护栏校验 |
| 2026 → | 循环式工作流 | **Token 经济** —— 每一轮循环都要计价 |

新技术的名字会变，但换挡的规律不变：**上一门学科管"怎么说"，下一门学科管"怎么说才不出事"**。Token 经济就是当前这一门。

</div>

<div class="vt-slide vt-reveal">

## 那张看不见的发票

真请一位外部顾问，3200 欧元的开支要走采购单、要走审批、会有张发票寄到你手上。

![一张看不见的发票](/media/visualised-theory/ai-token-economy/motivation_the-invisible-invoice.jpg)

而 AI 不会给你发票。它只是在你发起的成千上万次微提示里，**悄无声息地累积出同样数额的成本**——每一次 +€0.80、+€1.20、+€0.60。等到月底账单出来时，数字已经和一张真实发票一样大，而你从头到尾没有做过一次审批。

差别只有一个：**费用发生了，但没人签字。**

</div>

<div class="vt-slide vt-reveal">

## 每欧元的产出

于是你开始为一份从没申请过的预算负责。

![每欧元的产出](/media/visualised-theory/ai-token-economy/motivation_outcome-per-euro.jpg)

判断标准不该是"哪个模型最强"，而是**"每欧元买到多少有效产出"**。

- **旗舰模型**：单位质量最好，单位价格也最高。
- **便宜模型**：质量打折，但只要仍然过线，成本优势可能是数量级的。

图里的例子里：设定 93% 的质量门槛，两个模型都过线，便宜的那个每欧元产出约为旗舰的 **5 倍**。

> **另一个现实**：现在的定价大多是被补贴过的——厂商在低于成本地卖智能，以换取采用率。补贴退坡时，能活下来的就是每欧元产出最高的那一档。所以这个指标值得现在就建立，而不是等账单难看时再学。

</div>

<div class="vt-slide vt-reveal">

## 什么是 Token

账单的基本单位是 token——模型处理文本时切分的最小片段。

![什么是 Token](/media/visualised-theory/ai-token-economy/what-is-a-token.jpg)

关键在于计费口径：**你为每一轮"被处理的 token"付费，而不是为"窗口容量"付费**。这句话是后面所有优化的地基——它意味着，即使你只提了一个小问题，只要背景里塞着十万字的历史，每一轮都在为那十万字重复付费。

</div>

<div class="vt-slide vt-reveal">

## 一次真实对话的上下文拆解

![真实上下文拆解](/media/visualised-theory/ai-token-economy/what-is-a-token_live-context-breakdown.jpg)

拆开一次典型的智能体会话，输入侧大致是这几块：

- **系统提示**：规则、工具定义、记忆 —— 通常是最大的一块
- **用户请求**：真正的问题
- **每一轮的思考与工具调用**：模型每次调用工具，工具的完整输出都会被**追加**回历史
- **文件内容**：读进来的代码、文档，整段进入上下文

**每一轮都在重复传输全部历史**。这就是下一节要讲的复利。

</div>

<div class="vt-slide vt-reveal">

## 藏在暗处的计价器

![藏在暗处的计价器](/media/visualised-theory/ai-token-economy/what-is-a-token_cli-vs-web-tool-obscurity.jpg)

为什么用起来完全没有账单感？这是一套有意设计的产品手法：

1. **启动阶段：先让你爽** —— "先用着，额度管够"。智能感像魔法，账单看不见，于是你养成习惯。
2. **上钩之后：计价器消失** —— 你已经用顺手了。额度用完了？"充值即可"。真实费率永远不会出现在界面上。

**模糊性本身就是一种产品模式**：零摩擦启动、形成习惯、月末收到一张出乎意料的账单。对比一下，真正的外部顾问至少会给你一张发票。

</div>

<div class="vt-slide vt-reveal">

## 上下文就是模型的注意力

![上下文就是模型的注意力](/media/visualised-theory/ai-token-economy/managing-context.jpg)

上下文窗口不是"硬盘"，它是模型的**注意力**。

token 不断累积进窗口；窗口越满，注意力的质量越差，关键指令会先被遗忘。表现很像人的**认知体力**：

- 早上九点：清醒
- 中午：还行
- 下午三点：开始分心
- 下午五点：靠惯性运转

</div>

<div class="vt-slide vt-reveal">

## 中间的丢失

![中间的丢失](/media/visualised-theory/ai-token-economy/managing-context_the-lost-middle.jpg)

模型对上下文**开头和结尾**注意力最集中，中间则糊成一条"注意力谷地"。

想象这样一段对话：

```
系统提示：「你是一位资深编码者……」   ←  primacy（首因）
  [第 12 条：读 utils.js]
  [第 13 条：改 api.js]
  [第 14 条：读 config.json]
「为什么构建失败了？」                 ←  recency（近因）
```

当模型被问到"为什么失败"时，最早的系统提示已经在中间被抹平了——于是它可能给出与最初约束相矛盾的建议。这被称为**序列位置效应（serial-position effect）**。

</div>

<div class="vt-slide vt-reveal">

## 容量计与三根调节杆

![容量计与调节杆](/media/visualised-theory/ai-token-economy/managing-context_the-fullness-gauge-and-levers.jpg)

超过一半，模型就开始"丢掉主线"（losing the plot）：

- **50% 以下** —— 清醒区，答案还站得住
- **50% 上下** —— 幻觉开始出现
- **75% 以上** —— 危险区，编造不存在的文件和 API

> 50% 是示意阈值，不是精确数字；但"远未触顶就开始退化"这件事，在各家前沿模型上都能测到。

三根调节杆，按顺序用：

1. **监控 · `/context`** —— 在退化发生前就盯住容量计，趁模型还站得住的时候发现问题。
2. **压缩 · `handoff`** —— 把当前进展总结成一份干净的交接说明，然后从这个交接点重新开始。
3. **换手** —— 该换人的时候换人，别硬撑。

</div>

<div class="vt-slide vt-reveal">

## 智能体循环的成本

![智能体循环的成本](/media/visualised-theory/ai-token-economy/cost-of-agentic-ai.jpg)

这是最容易被低估的一块。看一个真实的小 bug 修复：

| 步骤 | 增量 | 累计 |
|---|---|---|
| 系统提示（规则、工具、记忆） | +35,000 | 35,000 |
| 用户提问（bug 报告） | +1,000 | 36,000 |
| 思考 #1 与工具调用（读文件 #1） | +4,200 | 40,200 |
| 文件 #1 全文（400 行） | +12,000 | 52,200 |
| 思考 #2 与工具调用（读辅助模块） | +4,200 | 56,400 |
| 文件 #2 全文 | +9,000 | 65,400 |
| 思考 #3 与补丁应用 | +8,050 | 73,450 |

**修一个 bug，上下文涨到 73,450 tokens。** 而且这还只是开头——后续每轮测试、每轮反思都会再追加一遍。

</div>

<div class="vt-slide vt-reveal">

## 复利式成本曲线

![复利式成本曲线](/media/visualised-theory/ai-token-economy/cost-of-agentic-ai_the-compounding-cost-curve.jpg)

同一个 bug 修复，换个模型价格就差出一整个数量级：

| 模型 | 单次成本 |
|---|---|
| DeepSeek V4 Pro | $0.11 |
| Claude Sonnet 5 | $0.62 |
| Claude Opus 4.8 | $1.54 |

**输出质量相同，价差约 14 倍。** 放大到真实场景：每人每天修 50 个 bug，就是每人每天 $6 对 $77 的差别——**而且一个功能都还没上线**。

这就是"模型路由"必须存在的原因。

</div>

<div class="vt-slide vt-reveal">

## 模型分层

![模型分层](/media/visualised-theory/ai-token-economy/model-tiers.jpg)

一条工作流，配多个模型。按阶段路由到**性价比最合适**的那个：

**阶段一 · 构思与打磨（网页对话，扁平订阅）**
- 简单调研 → 便宜模型
- 头脑风暴 → 中档模型
- 语音记录 → 便宜模型

**阶段二 · 规格与规划（CLI / 桌面端）**
- PRD 与架构 → 旗舰模型
- 深度调研 → 中档模型，需要时升级到旗舰
- 类型检查 → 中档模型

**阶段三 · 执行（全 CLI）**
- 提交信息 → 便宜模型
- 实现 → 中档模型
- 探索试错 → 最快的模型

> **零边际成本思维**：探索性的对话用扁平订阅（按月付费，随便聊）；真正高杠杆的决策才调用按 token 计费的旗舰模型。**经济上的成熟，就是让引擎成本和任务风险对上号。**

</div>

<div class="vt-slide vt-reveal">

## 工具与建议

![工具与建议](/media/visualised-theory/ai-token-economy/tools-and-tips.jpg)

把上面这些收敛成一张可执行的清单：

1. **先看容量，再看质量。** 每次开工前扫一眼上下文占用；超过一半就压缩。
2. **压缩用交接，不用摘要。** 交接说明要能让人（或另一个会话）无缝接手，而不是笼统的"我们讨论了 X"。
3. **小任务不要用大模型。** 提交信息、格式化、简单调研，都是便宜模型的活。
4. **大模型留给真正的判断。** 架构、关键设计、需要跨很多材料推理的决策。
5. **盯住"每欧元产出"，不是"单次价格"。** 便宜模型多试几轮，往往比旗舰模型一次到位更划算。
6. **把账目显性化。** 每月统计一次 token 消耗和产出对应关系，成本失控都是因为看不见。

</div>

<div class="vt-slide vt-reveal">

## 一句话收尾

AI 的成本不会因为用得多而变贵，只会因为**用得笨**而变贵。

三条主线：把上下文当注意力来管（监控、压缩、换手）、把模型按任务分层来路由、把产出而不是调用次数当衡量标准。

</div>

<details class="vt-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>顾问这个比喻</dt>
<dd>把抽象的 LLM 机制翻译成直觉化的人类管理语言：知识面广、执行快，但存在关键盲区。</dd>
<dt>选择进入管理</dt>
<dd>把 LLM 当成同事，前提是识别它的失效模式，而不是把它当成一个永不出错的搜索神谕。</dd>
<dt>智能体复利</dt>
<dd>每一次工具调用与测试运行都会把完整文件输出追加进历史，输入 token 数呈指数级累积。</dd>
<dt>分层模型栈</dt>
<dd>经济上的成熟 = 让引擎成本与任务风险匹配，并随项目阶段无缝切换模型。</dd>
<dt>零边际成本思维</dt>
<dd>探索性对话用扁平订阅，高杠杆决策才调用按 token 计费的旗舰模型。</dd>
<dt>预算问责</dt>
<dd>为每个任务选对模型档位，是现代工程管理的基本功。</dd>
</dl>
</details>

</div>
</div>
