---
title: 从共享理解到共享上下文
date: 2026-12-25 12:10:00
tags:
  - AI
  - 上下文工程
  - 需求工程
  - 知识管理
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/from-shared-understanding-to-shared-context/
description: AI 让每个工位都变快了，但整条线并没有变快。这篇从一只秋千讲起，讲清"价值一直是翻译"、"上下文就是需求"这个判断、上下文腐坏的四种形态，以及怎么让 AI 反过来盘问你，把需求问成一页工单。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>从共享理解到共享上下文</h1>
<p>AI 扔飞镖的速度更快了，但落在哪儿，取决于你递给它什么。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## AI 扔得更快，落点由你决定

![AI 扔得更快，落点由你决定](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/top.jpg)

> **AI 把每一支飞镖都扔得更快。它们落在哪儿，由你递给 AI 的东西决定——也就是那个智能体。而一次 AI 访谈，能和你一起把准星调细。**

</div>

<div class="hl-slide hl-reveal">

### 思想实验：客户真正想要什么

![客户真正想要什么](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/a-thought-experiment_what-the-customer-really-wanted.jpg)

客户说：

> “我想要一个能挂在门口的铁架秋千。”

**他要的不是秋千。** 他要的是“孩子能在院子里玩”，而且要**经得住**.

> **AI 造不出正确的秋千，但它能以十倍的速度造出错误的秋千。**

</div>

<div class="hl-slide hl-reveal">

### 每个工位都上了 AI

![每个工位都上了 AI](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/a-thought-experiment_what-happens-with-ai.jpg)

```
销售 → 设计 → 构建 → 评审 → 交付
```

**每个工位都跑得更快，文档在“要检查的地方”堆成了山。**

> 2025 年的数据：高 AI 采用率的团队，**省下的创建时间被重新花在了检查上**。**“向评审环节转移”是实测到的；“原因在上游”只是推断。**

</div>

<div class="hl-slide hl-reveal">

### 目标是整条线的速度

![整条线能承受的速度](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/a-thought-experiment_speed-the-whole-line-can-carry.jpg)

**目标是“一条更快但仍然平衡的线”，而不是“一个特别快的工位”。**

```
销售 20/天  设计 20/天  构建 20/天  评审 20/天  交付 20/天
```

**每根柱子一样高，队列一样短。** 收益来自整条线，而不是某一个工位。

</div>

<div class="hl-slide hl-reveal">

## 价值一直是翻译

![价值一直是翻译](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/every-product-is-a-translation_value-was-always-translation.jpg)

一个产品、一项服务、一场演讲——**每一个都在把“某个人想要的东西”翻译成“能解决真问题的东西”。**

客户说的是：

> “我想要上班不用一身汗。”

**这不是需求，是意图。** 翻译得越好，结果越准。

</div>

<div class="hl-slide hl-reveal">

### 定义与构建

![定义与构建](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/every-product-is-a-translation_defining-and-building.jpg)

**每一份努力都会分成两半：定义要做什么，和把它做出来。**

| | AI 的作用 |
|---|---|
| **构建** | **直接加速** |
| **定义** | **只能猜你脑子里的东西——除非它开口问** |

> 这就是为什么“让 AI 帮你写需求”经常不管用：它猜的是**最常见的答案**，不是你脑子里的那个。

</div>

<div class="hl-slide hl-reveal">

### 精确与准确，是两件事

![精确与准确](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/every-product-is-a-translation_precision-and-accuracy.jpg)

- **精确（Precise）**：别人拿到它，**一个问题都不用问**就能做出来。
- **准确（Accurate）**：做出来的东西**符合意图，解决了真问题**。

**两个都要。**

```
        精确    不精确
准确    ✓ 交付  ✗ 做对了但没用
不准确  ✗ 漂亮但错的  ✗ 全错
```

**最危险的是“精确但不准确”**：做得很漂亮，方向完全错了——**而且看起来非常专业。**

</div>

<div class="hl-slide hl-reveal">

## 上下文就是需求

![上下文就是需求](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/context-is-the-requirement_what-the-ai-actually-sees.jpg)

> **上下文工程 = 决定 AI 看得到什么，就像需求决定团队做什么一样。**

**AI 是从窗口里工作的**：它必须知道的关于你任务的事，**只有在窗口里，它才知道**。

（窗口会掉中间这件事，前面已经讲透了：只有最初几行和最新消息保持锐利。）

</div>

<div class="hl-slide hl-reveal">

### 上下文工程，就是给智能体做需求工程

![上下文工程就是需求工程](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/context-is-the-requirement_context-engineering-is-requirements-engineering-for-agents.jpg)

Google 的定义：

> **上下文工程是“为 AI 智能体提供关于你的代码库、架构、约定和意图的丰富、结构化信息”这门实践。**

把它当作一条需求来读：

> “一辆能骑到公司的城市自行车，周五之前要能骑。”

**这是一条需求。** 少了它，后面的一切都是猜。

</div>

<div class="hl-slide hl-reveal">

### 静态上下文与动态上下文

![静态与动态上下文](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/context-is-the-requirement_static-and-dynamic-context.jpg)

**静态的是上班前就布置好的，动态的是上班期间送来的——它们落在同一张工作台上。**

| **07:00 · 上班前（静态）** | **10:30 · 上班中（动态）** |
|---|---|
| 钉在板上的工单、记忆文件 | 从库房取来的零件（检索） |
| 常备规章、系统提示 | 打给供应商的电话（网页搜索） |
| 第一份工单、初始提示 | 当前这个活儿的项目文件夹 |

</div>

<div class="hl-slide hl-reveal">

### 工作台是你在管

![工作台是你在管](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/context-is-the-requirement_you-run-the-bench.jpg)

**工作台上有什么**：工单、第 3 版图纸、四把扳手。
**没放上去的**：第 1 版图纸、所有型号的目录。

两件事：

1. **落在台上的东西** —— 像第一天带新同事那样，把它交代清楚
2. **活儿往哪走** —— 跑偏了，你来扳回来

</div>

<div class="hl-slide hl-reveal">

### 工作台上的四种脏

![工作台上的四种脏](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/context-is-the-requirement_context-rot.jpg)

**塞得越满的工作台，未必是更好的工作台。** 四种脏东西：

| 症状 | |
|---|---|
| **卡住的事实** | 一个错误的事实赖着不走 |
| **过期的事实** | 曾经正确，现在不是了 |
| **冲突的事实** | 两条互相矛盾的说法并存 |
| **堆积的事实** | 事实太多，反而淹没了重点 |

> 这四种脏的名字借自 Drew Breunig 和 IBM 的说法。

</div>

<div class="hl-slide hl-reveal">

### 保持台面干净

![保持台面干净](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/context-is-the-requirement_keeping-the-bench-clean.jpg)

**一种脏，对应一种清理动作。**

| 症状 | 清理 |
|---|---|
| 卡住的事实 | 拿图纸和真车对一遍 |
| 过期的事实 | 定一个失效时间，过期就重写 |
| 冲突的事实 | 挑一个，另一个删掉 |
| 堆积的事实 | **换一张干净的台面** |

> **有时候最干净的修复，就是换一张干净的台面**——也就是开一个新对话。

</div>

<div class="hl-slide hl-reveal">

## 给智能体造上下文：元提示

![元提示](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/creating-context-for-agents_meta-prompting.jpg)

**用一个独立的会话来替你写上下文**：AI 问，你答，然后台面上得到一份干净工单。

```
AI：春季高峰前必须准备好什么？
你：每辆出租自行车都保养过，并且订满 40 个维修档期。
AI：谁订这些档期，怎么订？
你：前台，电话和现场都接。
```

> **你只需要回答，不用从零写提示词。你答得好，比你写得好。**

</div>

<div class="hl-slide hl-reveal">

### Grill-me：让 AI 盘问你

![Grill-me](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/creating-context-for-agents_grill-me.jpg)

Matt Pocock 的 `grill-me` 技能：**AI 一轮一轮地问，你一轮一轮地答，最后一轮结束后它把规格写出来——一页纸的工单。**

以“自行车车间的春季保养周”为例：

**第 1 轮 · 目标**

- 这一周是给老客户还是新客户准备的？
- 春季高峰前必须准备好什么？
- 谁订这些档期，怎么订？
- 哪些车不在范围内？

</div>

<div class="hl-slide hl-reveal">

### BRIEF

![BRIEF](/media/ai-human-in-the-loop/from-shared-understanding-to-shared-context/creating-context-for-agents_brief.jpg)

前面那个“顾问”系列里的五个动作，今天这场实操展示了其中三个：

| | |
|---|---|
| **R**equirements first | 需求先行——工单上写清楚 |
| **I**nterview yourself | 让 AI 反过来问你 |
| **F**resh for each piece | 每块内容都开一个新对话 |

**这一整套做下来，台面上得到的是一份一页纸的工单——而不是一堆散落的对话。**

</div>

<div class="hl-slide hl-reveal">

## 收尾

回到那条秋千：

- **AI 扔得更快** —— 这是既定事实
- **落点由你决定** —— 上下文就是需求
- **让 AI 盘问你** —— 你答得比写得好
- **然后换一张干净的台面** —— 开新对话

**四个动作，一个目标：把秋千做成客户真正想要的那个东西。**

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>AI 与评审转移</dt>
<dd>2025 年高 AI 采用率团队的数据显示，省下的创建时间被重新花在了检查上；向评审转移是实测，原因在上游属于推断。</dd>
<dt>上下文工程的定义</dt>
<dd>引自 Google：“为 AI 智能体提供关于你的代码库、架构、约定和意图的丰富、结构化信息”。</dd>
<dt>四种上下文腐坏</dt>
<dd>卡住的事实、过期的事实、冲突的事实、堆积的事实——名字借自 Drew Breunig 和 IBM。</dd>
<dt>精确 vs 准确</dt>
<dd>精确是别人不用问就能做出来；准确是结果符合意图并解决了真问题。最危险的是精确但不准确。</dd>
</dl>
</details>

</div>
</div>
