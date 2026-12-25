---
title: AI 的注意力跨度：它不是忘了，是不看了
date: 2026-12-25 10:10:00
tags:
  - AI
  - 上下文窗口
  - 注意力
  - 工作流设计
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/ai-attention-span/
description: 长对话会像长途电话一样丢中间。AI 的注意力跨度就是它的上下文窗口——一份必须主动管理的有限资源。这篇讲清它为什么丢、丢了什么，以及怎么用"一件事一个对话 + 交接单"的习惯把损失降到最低。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>AI 的注意力跨度</h1>
<p>长对话会像长途电话一样丢掉中间。这一篇讲清 AI 为什么丢、丢了什么，以及你该怎么管住它。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## 先做个思想实验

接下来这段时间，**你就是那个 AI**。请集中注意力。

先从一件你亲身经历过的事说起。

### 一通长途电话

你打了一通电话，本来只想把一件事定下来。一小时后挂断，你记得开头的几句、结尾的几句，中间某个特别有意思的瞬间——但**当初打电话要解决的那件事，反倒还没落实**。

![一通长途电话](/media/ai-human-in-the-loop/ai-attention-span/thought-experiment_the-long-phone-call-story.jpg)

这在心理学里叫**首因效应（primacy effect）**：开场第一句定下了整通对话的框架，后面所有内容都在这个框架里被理解。

</div>

<div class="hl-slide hl-reveal">

### AI 也会忘中间

现在把角色交回给 AI。一场长的 AI 对话，形状和那通电话一模一样：

- **最开始的几条指令**会被真正用上
- **最新的几条消息**会被真正用上
- **夹在中间的东西**——包括你自己第一条消息里定的那些约束——会丢

![AI 也会忘中间](/media/ai-human-in-the-loop/ai-attention-span/thought-experiment_ai-forgets-the-middle-too.jpg)

> 跟姐姐打电话，忘掉一个细节只是好笑；跟有 deadline 的项目打交道，忘掉一个细节就是真金白银。

</div>

<div class="hl-slide hl-reveal">

## AI 的注意力从哪来

上面是现象，这里是原因：**AI 是怎么“端着”这段对话的**。

### 上下文窗口

每发一条消息，整段对话都会被重新交给模型一次。而这段空间是有限的——它叫**上下文窗口（context window）**。

![上下文窗口](/media/ai-human-in-the-loop/ai-attention-span/the-ais-attention-span_the-context-window.jpg)

你在聊天框里看到的文字，只是窗口里的一小部分。

</div>

<div class="hl-slide hl-reveal">

### 窗口填满之后

随着对话把窗口填满：

- 只有**最初几行**和**最新几条**保持锐利
- 其余部分开始模糊，包括**你自己的第一条消息**
- 有一个**被反复提及的细节**会存活下来
- 回答质量下滑——这叫**上下文腐坏（context rot）**

![窗口填满之后](/media/ai-human-in-the-loop/ai-attention-span/the-ais-attention-span_what-happens-when-the-bar-fills-up.jpg)

</div>

<div class="hl-slide hl-reveal">

### 注意力是一份预算

把注意力想象成 **100 个单位**。

绝大部分分给了最初几行和最新消息；中间的一切——包括你的第一条消息——分到剩下的那点，越往后越薄，薄到不值得信任。

![注意力是一份预算](/media/ai-human-in-the-loop/ai-attention-span/the-ais-attention-span_attention-is-a-budget.jpg)

这个现象有个学名：**Lost in the Middle（迷失在中间）**。

有意思的是，**中间并非绝对均匀地淡出**：如果你反复提到某个细节（比如“有 60 位素食者”），它会在中间位置鼓出一个尖峰，始终保持清晰。而只说过一次的预算数字（“3 万欧”），很快就淡了。

> **另一个要点**：模型“拥有”上下文不等于“用得上”上下文。就像你姐姐偷偷录下了整通电话，她仍然找不到第 1 小时 13 分 17 秒时你说的那句话——录音完整，找出那一句话才是难点。窗口满了也一样。

</div>

<div class="hl-slide hl-reveal">

### 到目前为止我们学到了

长对话之所以像长途电话，是因为**AI 的注意力跨度就是它的上下文窗口**——一份需要你主动管理的有限资源。

![我们学到了什么](/media/ai-human-in-the-loop/ai-attention-span/the-ais-attention-span_what-we-learned-so-far.jpg)

| 人类注意力 | AI 的注意力 |
|---|---|
| 会疲劳，需要休息 | 窗口有上限，会被填满 |
| 中间的对话容易忘 | 中间的上下文会淡出 |
| 反复提的会记得牢 | 反复提的会保持锐利 |
| “记全了”和“想起来了”是两回事 | “装下了”和“用上了”是两回事 |

</div>

<div class="hl-slide hl-reveal">

## 窗口里到底装了什么

你以为窗口里只有你和 AI 的对话？**不是。**

![上下文窗口里到底有什么](/media/ai-human-in-the-loop/ai-attention-span/what-fills-the-window_whats-really-in-the-window.jpg)

在你打出第一个字之前，窗口里已经装着：

- **起始指令（Starting instructions）** —— 应用偷偷塞给 AI 的隐藏指令：它是谁、该怎么回答、可以用哪些工具。它们在最顶部，并且**每一条消息都会带着它们一起走**。
- **记忆（Memory）** —— 应用替你存的笔记，每次也一起带过去。

</div>

<div class="hl-slide hl-reveal">

### 一个“无辜”的问题

聊天框里你只写了一句话，窗口里却塞进了二十页。

![一个无辜的问题](/media/ai-human-in-the-loop/ai-attention-span/what-fills-the-window_one-innocent-question.jpg)

例子：AI 读了一个 `catering-offers.pdf`。对于超过 10 页的 PDF，工具会**按最多 20 页一段**读取，输出是**页面文字 + 页面截图**，平均**每页约 2,700 tokens**。

一次看似普通的“帮我看看这个报价单”，可能瞬间吃掉几万 token。

</div>

<div class="hl-slide hl-reveal">

### 聊天看起来一样，窗口却不同

左边是压缩前的完整窗口，右边是**自动压缩（auto-compaction）之后的同一个窗口**。屏幕上，你看到的仍然是一段连续不断的对话。

![聊天看起来一样](/media/ai-human-in-the-loop/ai-attention-span/what-fills-the-window_you-cant-watch-the-meter.jpg)

> **这就是为什么不能靠眼睛判断**：你无法直接看出窗口里还有多少、哪部分已经被压缩掉了。所以你需要下面这些习惯，而不是一个仪表盘。

</div>

<div class="hl-slide hl-reveal">

## 管住它：靠习惯，不靠仪表盘

读不到仪表，就只能靠习惯。

### 日常习惯

![日常习惯](/media/ai-human-in-the-loop/ai-attention-span/managing-the-attention-span_everyday-habits.jpg)

- **把项目拆成“活”**，一个对话只干一件活
- **每次只带一份简短的交接说明**进入下一个对话
- 这样新对话开箱就是**小而锐利**的

</div>

<div class="hl-slide hl-reveal">

### 大一点的项目怎么办

![大项目的工作流](/media/ai-human-in-the-loop/ai-attention-span/managing-the-attention-span_the-workflow-for-bigger-projects.jpg)

- 先把项目**拆开**
- 留**一个对话当规划者**，负责拆解和分派
- **每一步都开一个新对话**，干完交回一个小结果

一句话：**一个对话干所有事，是所有问题的根源。**

</div>

<div class="hl-slide hl-reveal">

### 人在回路的工作流

![人在回路的工作流](/media/ai-human-in-the-loop/ai-attention-span/managing-the-attention-span_human-in-the-loop-workflow.jpg)

这是完整版的流程，也是这个系列后面几集会反复用到的骨架。

以“策划公司今年的夏季派对”为例（200 名员工，欧洲五个办公室，六月底）：

- **规划者对话**负责准备每一次交接
- **执行者对话**负责干活
- **你是船长**，在每两个环节之间检查每一份产出

</div>

<div class="hl-slide hl-reveal">

### 恭喜

![你已经知道它的手感了](/media/ai-human-in-the-loop/ai-attention-span/managing-the-attention-span_now-you-know-how-it-feels.jpg)

你现在知道它是什么手感了。

再练一遍？还是过一分钟就忘？

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>即使是长输入模型也测到了</dt>
<dd>相关信息在输入的开头或结尾被用得最好，在中间最差——这一点在专门为长上下文设计的模型上同样成立（Liu et al., <i>Lost in the Middle</i>）。</dd>
<dt>开头自带吸引力</dt>
<dd>输入最前面的若干 token 会形成“注意力沉淀（attention sink）”，哪怕它们本身不携带什么信息（Xiao et al., <i>Efficient Streaming Language Models with Attention Sinks</i>）。</dd>
<dt>两种位置效应</dt>
<dd>因果掩码让注意力偏向更早的位置，相对位置编码又偏好邻近的 token，两者与“早期位置日益重要”之间存在权衡。两者共同造成中间塌陷是基于此的推断，论文摘要并未直接陈述。</dd>
<dt>塌陷强度会变</dt>
<dd>输入填到窗口约一半时，中间的塌陷最严重；再往后，开头的优势会消退，结尾的优势仍然保留（Veseli et al., <i>Positional Biases Shift as Inputs Approach Context Window Limits</i>）。</dd>
<dt>是“植入事实”，不是聊天产品</dt>
<dd>这些研究是把事实植入输入再测试能否取回，并没有测试当前的聊天产品，所以把它们套用到聊天场景是一种推断。</dd>
</dl>
</details>

</div>
</div>
