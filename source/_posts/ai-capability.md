---
title: "「用 AI 效率提升 20 倍」到底是什么意思：四个层级"
date: 2026-12-25 11:00:00
tags:
  - AI
  - 智能体
  - 工作流
  - 生产力
categories:
  - visualised-theory
permalink: /visualised-theory/ai-capability/
description: 提示、智能体、工作流、工厂——这四个词天天被混着用，却没人说清差在哪。这篇把四个层级放在同一条时间线上，看每一层加了什么、要你付出多少管理成本，以及"20 倍"这个数字是怎么来的。
---

<link rel="stylesheet" href="/css/visualised-theory.css">
<script src="/js/visualised-theory.js" defer></script>

<div class="vt-root vt-page">

<div class="vt-hero vt-wrap">
<h1 data-typewriter>四个层级</h1>
<p>"用 AI 效率提升 20 倍"——这句话到底指什么？把四个层级放在一条时间线上看。</p>
</div>

<div class="vt-wrap">

<div class="vt-slide vt-reveal">

## "20 倍"这句话从哪来

![20 倍到底指什么](/media/visualised-theory/ai-capability/top.jpg)

四个层级，都在**同一个语言模型**上叠加。看清每一层加了什么，你才知道自己该站在哪一层。

</div>

<div class="vt-slide vt-reveal">

## 同一条时间线上的四层

![时间线上的四层](/media/visualised-theory/ai-capability/play.jpg)

### 第一层 · 对话（Chat）

**你写，AI 答。** 一切的开始。

> **定义**：对话就是和模型聊天——你写指令，它一条条回答。
> **来源**：OpenAI，提示工程指南

```
把这份报告总结成 3 点。
→ 好的：1. … 2. … 3. …
```

### 第二层 · 智能体（Agent）

**AI 自己用工具，在循环里干活。**

> **定义**：智能体是一个在循环中使用工具、并自己决定如何达成目标的语言模型。
> **来源**：Anthropic，《Building effective agents》（2024）

```
规划团队去展会的行程。
→ 打开网页 → 搜航班 → 按价格从低到高给出三个选项
```

关键变化：**你不再逐步指示它，而是给它一个目标，外加一个可以循环的环境。**

### 第三层 · 工作流（Workflow）

**好几个智能体，沿着一条事先定好的路径一步步走。**

> **定义**：工作流把模型和工具的步骤串成一条事先固定的路径。
> **来源**：Anthropic，《Building effective agents》（2024）

```
给一组智能体画流程图，人在环上或环里
```

### 第四层 · 工厂（Factory）

还在成形，但方向已经清楚：**不止一个工作流在跑，而是整个组织被重新组织成一条产线。**

</div>

<div class="vt-slide vt-reveal">

## 为什么 · 怎么做 · 是什么

![为什么 · 怎么做 · 是什么](/media/visualised-theory/ai-capability/about.jpg)

### 大家都说智能体和工作流，却没人说清差在哪

这些词满天飞，"工厂"更是一个连定义都没有共识的词。所以你很难判断**自己需要的是哪一个**。

连"20 倍"本身也是**估算，不是测量**。

### 每一层都在同一个模型上加一样东西

- **对话**：你写指令，模型回答
- **智能体**：它自己决定用什么工具，在循环里推进
- **工作流**：把步骤串成一条事先固定的路径
- **工厂**：把工作流本身变成可复用的产能

### 时间线：从 2022 到 2026

ChatGPT 于 **2022 年 11 月**上线；智能体和工作流在 **2024 年 12 月**有了明确定义；工厂在 **2026 年初**开始浮现。

</div>

<div class="vt-slide vt-reveal">

## 怎么用这个框架

1. **先确认你在哪一层。** 大多数人停在第一层，却因为别人在第三层而焦虑。
2. **每一层都要付管理成本。** 智能体要你定义目标和边界，工作流要你设计路径和关口。
3. **"20 倍"要问：在哪一层、什么任务、测的是什么。** 没有这三个限定，倍数没有意义。

</div>

<details class="vt-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>词混着用</dt>
<dd>提示、智能体、工作流、工厂这些词到处在飞，"工厂"甚至没有公认定义，所以很难判断自己需要哪一个。"20 倍"本身也是估算而非测量。</dd>
<dt>每层加一样东西</dt>
<dd>对话是你写指令模型回答；智能体自己决定工具调用并在循环里推进；工作流把步骤串成事先固定的路径。</dd>
<dt>时间线</dt>
<dd>ChatGPT 2022 年 11 月上线，智能体与工作流 2024 年 12 月被明确定义，工厂 2026 年初浮现。</dd>
</dl>
</details>

</div>
</div>
