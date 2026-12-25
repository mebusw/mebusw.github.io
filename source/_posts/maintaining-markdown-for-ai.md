---
title: 为 AI 维护 Markdown：可验证的那一半归你
date: 2026-12-25 11:50:00
tags:
  - AI
  - Markdown
  - 知识管理
  - 文档即上下文
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/maintaining-markdown-for-ai/
description: AI 把写文档的成本打下去了，却把验证文档的成本抬上去了。活儿转移了——而验证那一半，谁也替不了你。这篇讲清 Markdown 在 AI 工作流里的位置、力气该花在哪三条边界上，以及怎么用确定性工具把机器那一半管住。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>为 AI 维护 Markdown</h1>
<p>AI 把写文档的成本打下去了，却把验证文档的成本抬了上去。活儿转移了——而验证那一半，谁也替不了你。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## Markdown 在 AI 工作流里的位置

![Markdown 在 AI 工作流里的位置](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/markdown-in-ai-workflows.jpg)

一个纯文本文件，底下没有任何机械结构。**真正重要的是它被怎么消费、什么时候被消费。**

一种格式，承担了六类上下文里的三类：

| | 例子 | 什么时候付费 |
|---|---|---|
| **知识（Knowledge）** | `# 员工入职` —— 第一周配置手册 | **按需取用时**才付 token |
| **指令（Instructions）** | `AGENTS.md` | 每轮都在付 |
| **记忆（Memory）** | 会话里的笔记 | 每轮都在付 |

**渐进式披露（progressive disclosure）** 是这里的关键：文档可以告诉你“我在哪”，然后等真的被问到再加载细节。

</div>

<div class="hl-slide hl-reveal">

## 产量跑赢复核

![产量跑赢复核](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/volume-outruns-review.jpg)

**两件不同的事在同时变难：**

- **单份文档**：维护的工作量在衰减（写完就不动了），但**漂移（drift）持续攀升**——文档和现实越来越对不上。
- **整个文档集**：需要维护的**表面积比文件数量涨得更快**。

> **这两条曲线交叉的地方，就是活儿转移的地方。**

</div>

<div class="hl-slide hl-reveal">

## 力气花在哪：三条边界

![力气花在哪](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/where-the-effort-goes.jpg)

| | 谁来做 |
|---|---|
| **机器能查的** | 语法和结构检查，毫秒级、确定性、不需要模型 |
| **AI 能加速的** | 把散文和源手册对照，标出差异 |
| **只有人能判断的** | 这条政策还在生效吗？负责人对吗？ |

</div>

<div class="hl-slide hl-reveal">

### 机器能查什么

![机器能查什么](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/where-the-effort-goes_what-the-machine-verifies.jpg)

**语法和结构检查**：确定性、毫秒级、不需要语言模型。

> **机器检查能证明文件在机械上是完好的，但它无法判断这条政策是否还生效。**

</div>

<div class="hl-slide hl-reveal">

### AI 能加速什么

![AI 能加速什么](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/where-the-effort-goes_what-ai-accelerates.jpg)

**把文档正文和源手册交叉比对，标出可能不一致的地方，供人复核。**

一个真实的观察：

> 比对 `onboarding.md` 和它链接的 People Ops 手册。**手册第 4 节把设备交付周期从 5 个工作日改成了 7 个工作日。**

接着是一个提议：

> 建议更新第 15 行，并通知招聘经理。

**建议本身又快又准，但它仍然是一个未经验证的断言。**

</div>

<div class="hl-slide hl-reveal">

### 什么只能由人来判断

![什么只能由人来判断](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/where-the-effort-goes_what-remains-human.jpg)

> **这是任何机器和语言模型都无法知道的事实真相。**

- 这条政策还在生效吗？
- 负责人还是他吗？
- 这个例外现在还适用吗？

**当它错的时候，责任在你。** 所以这一半不能外包。

</div>

<div class="hl-slide hl-reveal">

## Google OKF

![Google OKF](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/google-okf.jpg)

**一套标准化的 frontmatter schema，用来治理 AI 知识库。**

来源（provenance）、信任分级（trust tiers）、生命周期（lifecycle）字段，**直接写在 Markdown 里，和内容放在一起**：

```yaml
---
type: steering
title: Information Architecture Vision
generated:
  by: anthropic/claude-opus-5
  at: 2026-09-18T12:15:52Z
stale_after: 2026-09-21T00:00:00Z
---
```

> 这是 Google Cloud Platform 发布的 **Open Knowledge Format v0.2** 开放规范，面向“由智能体维护的知识库”。

</div>

<div class="hl-slide hl-reveal">

## 给 AI 掌舵

![给 AI 掌舵](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/steering-the-ai.jpg)

**一份文档可以告诉你“该有多少人相信它”。**

不是完全的信任，而是**一个保得住的下限**，以及**一个可靠的信号——告诉你什么时候该有人上场**。

</div>

<div class="hl-slide hl-reveal">

### 跑在一个 100% 确定性的内核上

![确定性内核](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/steering-the-ai_deterministic-core.jpg)

**一个机制，三个触发点，一个确定性内核。**

**三个入口触发器：**

1. **智能体读取时** —— 预读钩子在文档注入上下文之前拦截
2. **Git 提交时** —— pre-commit 的 husky 闸门拦截不合规的 frontmatter
3. **（第三个触发点）**

> 关键在于：**这一步完全不需要模型参与。** 模型再聪明也不该被请来做格式检查。

</div>

<div class="hl-slide hl-reveal">

### 现场演示

![现场演示](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/steering-the-ai_live-demo.jpg)

**跑给你看。**

| | |
|---|---|
| **被检查的文件** | `docs/handbook/onboarding.md` |
| **向智能体提出的问题** | “新员工第一周的入职步骤是什么？” |

</div>

<div class="hl-slide hl-reveal">

### 功能路线图

![功能路线图](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/steering-the-ai_feature-roadmap.jpg)

**三个已发布，三个在计划中。**

| 状态 | 功能 |
|---|---|
| ✓ | **Frontmatter linting** —— 按路径声明字段约束 |
| ✓ | **Staleness checking** —— 用 `stale_after` 对照一个明确时刻 |
| ✓ | **Markdown harness skill** —— 用于安装和配置 harness 的技能 |
| ○ | **Drift detection** —— 相对 git commit diff 的语义检查 |
| ○ | **Corpus validation** —— 跨文件引用完整性 |
| ○ | **GitHub Action** —— 在 CI 流水线里自动验证 |

</div>

<div class="hl-slide hl-reveal">

## 验证的那一半归你

![验证的那一半归你](/media/ai-human-in-the-loop/maintaining-markdown-for-ai/the-verifying-half-is-yours.jpg)

回到那张维恩图，把人的那一块点亮，其余全部压暗。

**没有新东西要读。活儿转移了，它转移到了你手上。**

具体来说：

- **机器**守住格式和结构
- **AI**加快交叉比对
- **你**守住“这是不是真的”这一条线

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>三种加载成本</dt>
<dd>知识按需取用时才付费，指令和记忆每轮都在付——这决定了文档该怎么写、怎么拆。</dd>
<dt>单份文档 vs 整个文档集</dt>
<dd>单份文档的维护量在衰减、漂移在攀升；跨文档集时维护表面积涨得比文件数快。两条曲线交叉处就是工作转移处。</dd>
<dt>三条边界</dt>
<dd>机器自动化语法与结构检查；AI 加速散文与源手册的交叉比对；只有人能判断政策是否仍生效、负责人是否正确。</dd>
<dt>工具</dt>
<dd>markdown-harness（<code>github.com/hancrafted/markdown-harness</code>）为机器那一半提供确定性内核；schema 参考 Google Cloud Platform 的 Open Knowledge Format v0.2。</dd>
</dl>
</details>

</div>
</div>
