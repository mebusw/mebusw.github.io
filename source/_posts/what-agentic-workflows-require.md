---
title: 智能体工作流对人和组织的要求
date: 2026-12-25 11:30:00
tags:
  - AI
  - 智能体
  - 工作流
  - 组织设计
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/what-agentic-workflows-require/
description: 智能体是什么、智能体工作流是什么、每个任务该让人走多远、每个人需要哪三种能力，以及组织必须先提供什么。这篇从一场派对的失败出发，推导出一整套可落地的设计原则。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>智能体工作流对人和组织的要求</h1>
<p>每个人都交付了，加起来却什么都不是。这篇从一次失败出发，推导出人和组织各自要准备什么。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## 每个人都交付了，加起来却什么都不是

![每个人都交付了，加起来却什么都不是](/media/ai-human-in-the-loop/what-agentic-workflows-require/top.jpg)

先看一场派对的翻车现场，再回头看智能体工作流对人和组织意味着什么。

</div>

<div class="hl-slide hl-reveal">

## 思想实验：你是唯一的那一环

![你是唯一的那一环](/media/ai-human-in-the-loop/what-agentic-workflows-require/a-thought-experiment.jpg)

你为一场派对雇了四位很优秀的外部顾问：**场地勘察、餐饮、交通、流程**。

**你是他们之间唯一的连接。** 每份任务书上都写着同样的五个字：*策划公司夏季派对，200 人，五个办公室，6 月 20 日*。

**目标**：6 月 20 日，所有人一起庆祝，并且都安全到家。

</div>

<div class="hl-slide hl-reveal">

### 四种失败

![四种失败](/media/ai-human-in-the-loop/what-agentic-workflows-require/a-thought-experiment_the-thought-experiment.jpg)

四位顾问**每个人都精确完成了任务书上要求的**，但没有一样凑得起来：

- **彩弹 ×200** —— 但 10 位坐轮椅的同事没被算进去
- **目标“一起”** —— 达成
- **目标“安全到家”** —— 没达成

根子在于：**他们之间不互相说话，除非你让他们说。**

</div>

<div class="hl-slide hl-reveal">

### 换成智能体，同样的失败

![换成智能体，同样的失败](/media/ai-human-in-the-loop/what-agentic-workflows-require/a-thought-experiment_now-with-agents.jpg)

把同样四份任务书交给四个智能体，**同样的四种失败会在 2 分钟内到齐，而不是 2 周**。

原因有三层：

| | |
|---|---|
| **训练语料是公开文本** | 你公司内部的那套话不在里面 |
| **罕见的事实学得很差** | 200 人里有 10 位坐轮椅，这种组合它没见过 |
| **所以上下文必须随任务一起给** | 不给，它就补一个“典型答案” |

> AI 把“做”的环节加速了，但它**没法凭空补出没人给过的上下文**。

</div>

<div class="hl-slide hl-reveal">

## 两个要站稳的词

![两个要站稳的词](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-an-agentic-workflow-is_what-an-agent-is.jpg)

### 智能体（Agent）

> **智能体是一个在循环中使用工具、直到目标达成为止的语言模型。**

对照**对话**：你写，AI 答——那是入口。智能体多了一层：**它自己在循环里决定用什么工具。**

</div>

<div class="hl-slide hl-reveal">

### 智能体工作流

![智能体工作流](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-an-agentic-workflow-is_what-an-agentic-workflow-is-slide.jpg)

> **智能体工作流是一个结构化的过程：智能体在其中做决策、采取行动、协调任务，人工介入降到最少。你设计路径，智能体在里面循环推进，直到它认为做完了。**

一条真实的工作流长这样：

```
规划  →  一份 epic 计划
需求  →  你签字确认过的工单
研究  →  每个数字都有出处
汇总  →  一页纸的派对方案
```

</div>

<div class="hl-slide hl-reveal">

## 你能走多远，是每个任务自己选的

![你能走多远](/media/ai-human-in-the-loop/what-agentic-workflows-require/how-far-you-step-out_in-on-or-out-of-the-loop.jpg)

**同一条工作流，对三个不同的任务，可以有三种人工介入强度。**

| 级别 | 含义 |
|---|---|
| **人在环内（in the loop）** | 智能体必须先得到人批准才能行动 |
| **人在环上（on the loop）** | 智能体自己行动，人可以事后否决 |
| **人在环外（out of the loop）** | 智能体全权负责，人只看结果 |

</div>

<div class="hl-slide hl-reveal">

### 信任决定你能走多远

![信任决定你能走多远](/media/ai-human-in-the-loop/what-agentic-workflows-require/how-far-you-step-out_reviewability-sets-the-distance.jpg)

> **一个任务能走多远，取决于它挣来的信任是否覆盖它需要的信任。而“检查”就是挣信任的手段。**

看两个例子：

**宾客名单**（200 人，5 个办公室）

- **需要的信任**：漏掉一个人，一封邮件就能修
- **挣来的信任**：拿人数和每个办公室的花名册对一下——**不需要人**
- → 所以它可以走得很远

**场地**（6 月 20 日，容纳 200 人）

- **需要的信任**：更高——场地订错要赔钱
- → 所以需要更多人工检查

三个动作，缺一不可：

1. **为可复核而设计**
2. **挣到信任**
3. **然后才走得远**

</div>

<div class="hl-slide hl-reveal">

## 每个人需要的三种能力

![每个人需要的三种能力](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-each-person_plan-back-from-the-goal.jpg)

### 从目标倒推

**倒推**从目标出发，把它拆成“要达成目标，之前必须先成立什么”，一直拆到你今天站着的这一步。

- **把目标写成结果**。它告诉你什么时候算做完。
- **标出你控制不了的部分**，绕开它规划。
- **找出那些没人认领的任务**——它们会藏在自己的子目标下面。

> 这套方法本身并不新鲜：项目管理里关键路径法的**逆推**（backward pass）就是从固定完成日期往回排。新的地方在于——**智能体在目标明确时表现明显更好；目标不写清楚，精度就要打折。**

</div>

<div class="hl-slide hl-reveal">

### 在接缝处定契约

![在接缝处定契约](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-each-person_contracts-at-the-seams.jpg)

> **按契约设计**：协作建立在契约之上——契约写明双方的义务和收益。**约定一个任务收到什么、交出什么，而不是它内部怎么做。**

厨房的例子：

- **餐饮线**保证进去的是什么
- **厨房**保证出来的是什么

**每一行都归属一方。** 内部怎么做，留给内部。

</div>

<div class="hl-slide hl-reveal">

### 复核结果

![复核结果](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-each-person_reviewing-the-result.jpg)

> **验证（verification）** 检查结果是否符合它的**契约**；**确认（validation）** 检查结果是否符合**目标**。**第二道检查，才是人的部分。**

一份结果，查两遍：

**1 · 验证（对着契约）**

- 活动适合 200 人
- 在预算内
- 在 6 月 20 日

**2 · 确认（对着目标）**

- 所有人都一起庆祝了吗
- 每个人都安全到家了吗

</div>

<div class="hl-slide hl-reveal">

## 组织结构陷阱

![组织结构陷阱](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-the-organisation_the-org-chart-trap.jpg)

> **康威定律**：人们设计出来的东西，会复制“谁跟谁说话”的结构。**而人们为自己画的工作流，本身就是一种设计。**

一个典型的委员会会画出这样的工作流：

```
1 给勘察组下任务书   2 列出区域      3 长名单场地
4 打 40 个电话       5 核对日期      6 考察北区
7 考察南区           8 给场地打分     9 比价格
10 二次考察          11 选出 3 家     12 汇报
13 投票              14 订场地       15 订 200 份餐
16 订火车
```

**16 步，但每一步都是“谁做什么”，不是“要达成什么”。**

> 康威定律在实证研究里相当稳固（70% 的公司研究发现中出现）——**但把它套用到工作流上是我的推断，不是实测结论。**

</div>

<div class="hl-slide hl-reveal">

### 从目标重新设计

![从目标重新设计](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-the-organisation_designed-ai-first.jpg)

**之前**：委员会的草案，16 步。
**之后**：从目标重画，5 份任务书，**每一根箭头上都有一份契约**。

三条原则：

1. **从结果出发。** 角色说明谁能脱身；结果说明需要什么。
2. **每个里程碑都有一份契约，内部留自由。**
3. **砍掉接缝。** 把那些“产出不了任何可复核之物”的步骤合并掉。

> **第一版设计很少是最好的版本：从目标重画一遍。**

</div>

<div class="hl-slide hl-reveal">

### 你要在团队里找什么

![你要在团队里找什么](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-the-organisation_what-to-look-for-in-your-team.jpg)

**在每个人身上：**

- 从目标拆解工作
- 在接缝处写契约
- 对着契约和目标复核

**在组织身上：**

- **清晰的目标** —— 一个能衡量的结果，比如“每个人都安全到家”
- **团队之间的契约** —— 每个接缝上都有：收到什么、交出什么、谁来检查
- **每个任务的监督策略** —— 在环内 / 在环上 / 在环外
- **围绕目标的工作流** —— 而不是围绕组织架构图

</div>

<div class="hl-slide hl-reveal">

### 从一篇文章到一套测验题

![从一篇文章到一套测验题](/media/ai-human-in-the-loop/what-agentic-workflows-require/what-it-requires-of-the-organisation_from-article-to-quiz.jpg)

**一条完整的智能体工作流，可以把任意一篇知识文章、一个 PDF 或一个 URL，变成一套测验题。**

每一步都在环内 / 环上 / 环外，每次交接都有一份契约。

**四步把它变成你自己的：**

1. **挑一个反复发生的流程。** 标出每一步：谁做，在环内 / 环上 / 环外。
2. **先写契约。** 这个任务收到什么、交出什么、别人怎么检查它。
3. **警惕康威定律。** 如果工作流照着今天的人怎么干活来画，就围绕目标重画。
4. **培养三种能力。** 拆解、交接、复核。

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>四个失败的共同点</dt>
<dd>智能体加速了执行，但补不出没人给过的上下文。同样的四种失败，2 周变成 2 分钟。</dd>
<dt>倒推</dt>
<dd>关键路径法的逆推就是从固定完成日期往回排；新的地方是智能体在目标明确时明显更好，目标不写清就掉精度。</dd>
<dt>契约式设计</dt>
<dd>协作建立在契约上：约定任务收到什么、交出什么，内部怎么做留自由。</dd>
<dt>康威定律</dt>
<dd>在实证研究中相当稳固（70% 的公司研究），但把它套用到工作流上是推断而非实测。结论是：第一版设计很少最好，从目标重画。</dd>
</dl>
</details>

</div>
</div>
