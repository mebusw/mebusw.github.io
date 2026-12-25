---
title: 软件生态：AI 把压力推到了你团队的哪一环
date: 2026-12-25 10:50:00
tags:
  - AI
  - 系统思考
  - 组织设计
  - 效能
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/software-ecology/
description: 公司是一个由人、角色和工具、用交接连起来的生态系统。加速其中一环，压力就会传导到其它环，直到客户。这篇用一条可运行的"工厂"说明：AI 提升的是效率，不是效果。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>软件生态</h1>
<p>AI 把压力推到了你团队的哪一环？跑一遍你自己的工厂，看看答案。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## 客户真正想要的，AI 版

![AI 把压力推到了你团队的哪一环](/media/ai-human-in-the-loop/software-ecology/top.jpg)

一个可运行的工厂：设置你的模型、机械机制、显示方式，然后看压力落在哪。

</div>

<div class="hl-slide hl-reveal">

## 公司是一个生态系统

![公司是一个生态系统](/media/ai-human-in-the-loop/software-ecology/play.jpg)

公司不是一棵部门树，而是一个**由人、角色和工具组成、靠交接连起来的生态系统**。

**改掉其中一环，然后看压力怎么穿过其余所有环，一路传到客户那里。**

这条传送带上跑的不是零件，是一份需求：

```
新客户 → 订单/承诺范围 → 需求/brief → bug 报告 → 规格 → 代码变更 → 代码评审 → 测试通过的变更 → 发布 → 回答 → 客户
```

每个工位都有自己的容量和交接延迟。**瓶颈不在最慢的工位，而在堆积的地方。**

</div>

<div class="hl-slide hl-reveal">

## 两个场景，两种结局

![两个场景，两种结局](/media/ai-human-in-the-loop/software-ecology/play.jpg)

### 场景一：带 AI 加速的 Bug 螺旋

AI 加速了一个工位，**bug 又绕回了原来的位置**。产出上去了，缺陷照样回来。

### 场景二：先有清晰需求，再上 AI

好的需求一直都很重要。区别在于：**有了 AI，坏需求意味着"更快地把坏东西送出去"**。

> 这两幕剧的区别不在 AI，在**需求清不清楚**。AI 不会替你把需求变清楚，只会把需求的不清楚放大。

</div>

<div class="hl-slide hl-reveal">

## 每个工位上有两个旋钮

![每个工位上有两个旋钮](/media/ai-human-in-the-loop/software-ecology/about.jpg)

点开任何一个工位（比如 **Analysis：把 brief 变成规格**），你会看到：

- **人做什么**：给领域建模、定架构、写规格
- **工具与产出**：规格、ADR、设计、数据模型
- **有 AI 在这里时**：起草规格、起草多套架构方案、把规格和 brief 对照检查

然后是那两个决定一切的旋钮：

| 旋钮 | 含义 | AI 的影响 |
|---|---|---|
| **效率（Efficiency）** | 产出 | **大幅提升**（示例里 88% → 220%） |
| **效果（Effectiveness）** | 结果 | **基本不动**（示例里 91% → 93%） |

> 换个说法：**AI 把产出拉上去了，没把结果拉上去。** 写规格从来都是最难的那部分，现在依然是最难的那部分——只是它更快地产生了更多不够好的规格。

</div>

<div class="hl-slide hl-reveal">

## 三条方法

### 加速一处，压力就会传导

在《Software Engineering at the Tipping Point》里，Adam Bender 把公司描述成一个**社会技术生态系统**：人、文化和工具，共同构建组织所奖励的东西。

**AI 会放大已经存在的东西。** 代码写得更快，就意味着有更多东西要构建、要评审、要支持——如果下游没跟上，压力就会在那里堆积。

### 问"为什么"和"如果不是呢"

Bender 给的工具是：**看邻居、看容量、看反馈回路、看瓶颈，永远不要只看一个节点。**

在这个页面里，你可以：

- 走一遍 **谁做什么 / 理论上 / 实践中** 三个视角
- 跑某个场景的巡演
- 点开工位，看它交给下游什么

### 看森林，别看树

每个工位都是**人和工具**的组合，都有两个旋钮。AI 拉高效率，不动效果。

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>这个模型是什么</dt>
<dd>一个示意模型，不是实测数据。数字用于说明机制，比例关系才是重点。</dd>
<dt>Adam Bender 的软件生态</dt>
<dd>在《Software Engineering at the Tipping Point》里，Adam Bender 把公司描述成一个社会技术生态系统：人、文化和工具，共同构建组织所奖励的东西。AI 放大已有的部分——代码更快，就意味着更多东西要构建、评审和支持。</dd>
<dt>两条工具建议</dt>
<dd>看邻居、看容量、看反馈回路、看瓶颈，永远不要只看一个节点。这里对应三个视角、场景巡演，以及点开工位看它交给下游什么。</dd>
<dt>规格一直是最难的部分</dt>
<dd>每个工位效率和效果两个旋钮，AI 只提升效率。写规格从来是难点，现在依然是。</dd>
</dl>
</details>

</div>
</div>
