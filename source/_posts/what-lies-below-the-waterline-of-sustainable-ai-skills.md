---
title: 可持续 AI 技能的水面之下
date: 2026-12-25 11:20:00
tags:
  - AI
  - skills
  - 知识管理
  - 上下文工程
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/
description: 什么才叫一个"技能"，描述该怎么写，技能里放什么、什么留在旁边，以及一个共享技能要想不出问题需要什么。这篇把"可持续"这三个字讲透：写下来只要几分钟，让它一直对要付每个月的钱。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>水面之下</h1>
<p>写下一个技能只要几分钟；让它一直保持正确，要付出每个月的成本。这篇讲透水面以下的部分。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## 水面之上与水面之下

![水面之上与水面之下](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/top.jpg)

一艘科考船停在水线上，潜水机器人的灯照向水面之下——你看到的那一小块，只是整座冰山的一角。

**水面之上**（始终在上下文里）：

```
SKILL.md          名字、描述、指令
references/       支撑文件
scripts/          可执行脚本
assets/           模板与素材
```

**水面之下**（按需读取）：

```
CONTEXT.md        项目细节，技能运行时才读
```

> 索引始终是打开的，每张卡片背后是关着的。**技能库真正的重量，全在关着的那些卡片里。**

</div>

<div class="hl-slide hl-reveal">

### 一个每天早上失忆的模型

![一个每天早上失忆的模型](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/a-thought-experiment_an-ai-model-that-forgets-every-morning.jpg)

除非你把它写下来，否则**每一次和 AI 的对话，都是从零开始**——包括你们团队该怎么干活这件事。

控制室的墙上挂着四张卡片：每天早上，那张写着“我们的规矩”的卡片就被撕掉了。

</div>

<div class="hl-slide hl-reveal">

### 技能，把你的流程交给 AI

![技能把流程交给 AI](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/a-thought-experiment_a-skill-hands-the-ai-your-procedure.jpg)

当一个请求**命中了技能的描述**，或者你**直接叫它的名字**，AI 才会把那一个技能读进上下文。

比如这一句：

```
在我们往下走之前，先在这儿挖一把泥。
```

AI 读到的是：

1. 把机器保持在海床上方 2 米
2. 在镜头里找一块平坦的地方
3. 把取样器压进去，密封，抬起

**这是你已经验证过的流程，不是它临场发挥的。**

</div>

<div class="hl-slide hl-reveal">

## 技能是什么

![技能是什么](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-a-skill-is_a-skill-is-a-written-procedure.jpg)

> “技能是包含指令、脚本和资源的文件夹，Claude 可以在需要时加载它们。”——Anthropic，《Introducing Agent Skills》

实际长这样：

```
collect-sediment-sample/
├── SKILL.md                    ← 名称、描述、指令
├── references/
│   └── species-guide.md        ← 物种指南（可选）
├── assets/
│   └── label-template.md       ← 标签模板（可选）
└── scripts/
    └── arm-preset.py           ← 机械臂预设（可选）
```

**三层加载**：

| 层级 | 什么时候进上下文 |
|---|---|
| **概览**（名称 + 描述） | 始终 |
| **详情**（SKILL.md 正文） | 命中时 |
| **附件**（references / scripts / assets） | 真的需要时 |

</div>

<div class="hl-slide hl-reveal">

### 静态上下文与动态上下文

![静态与动态上下文](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-a-skill-is_skills-are-dynamic-context.jpg)

**始终加载的是静态的；技能是按需加载的，所以它是动态的。**

三类东西，三种加载方式：

| | 加载时机 | 例子 |
|---|---|---|
| **指令（Instructions）** | 始终 | 个人偏好、项目简介 |
| **技能（Skills）** | 按需 | 一个具体流程 |
| **连接器（Connectors）** | 按需 | 伸进其它系统的接口 |

</div>

<div class="hl-slide hl-reveal">

### 调用技能的两个方式

![调用技能的两个方式](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-a-skill-is_two-ways-to-call-a-skill.jpg)

**你按名字叫它：**

```
/collect-sediment-sample
```

**或者 AI 从描述里自己挑出来：**

> “取个沉积物样本吧。”

AI 扫过技能索引，看到

```
collect-sediment-sample
  Use when we reach a new site and need a sample from the seabed.
```

**这一行描述，就是全部的触发机制。**

</div>

<div class="hl-slide hl-reveal">

## 什么时候该写一个技能

![什么时候该写一个技能](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/when-to-write-one_the-third-time-is-the-signal.jpg)

**第三次，就是信号。**

| 次数 | 你学到什么 |
|---|---|
| **第 1 次** | 你还在搞清楚需要什么——采多深？标签上写什么？ |
| **第 2 次** | 你开始有章法了——但步骤还凑不齐 |
| **第 3 次** | **你已经知道“做对”长什么样了** |

这时候写下来的流程，才是**经过验证的流程**。

</div>

<div class="hl-slide hl-reveal">

### 但不是每次重复都配得上一个技能

![不是每次重复都配得上一个技能](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/when-to-write-one_not-every-repeat-deserves-a-skill.jpg)

**写得太早，等于把一个没人验证过的流程固化下来。**

一个塞满 47 个技能但大部分“从未测试”的目录，是典型的失败现场：

```
rinse-camera-dome          从未测试
sample-v2                  从未测试
sample-but-faster          从未测试
clean-arm-maybe            从未测试
sample-v3（试这个）         从未测试
collect-sediment-sample    ← 需要
```

**写之前先问三个问题：**

1. 这个任务会**重复**发生吗？
2. 它有**规则**吗？
3. **出错有代价**吗？

三个都是“否”？**那就留在对话里，别写文件。**

</div>

<div class="hl-slide hl-reveal">

### 从一次成功的执行里写出来

![从一次成功的执行里写出来](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/when-to-write-one_write-it-from-a-good-run.jpg)

来源有两个：**你自己的笔记**，或者**让 AI 把这次对话整理成技能**。

关键是每一步都带上**为什么**：

> 1. 把机器保持在海床上方 2 米。**原因：**再往下，推进器会把泥扬起来。
> 2. 慢慢放下机械臂，把取样器压进去。
> 3. 存进去之前先贴标签。**原因：**没贴标签的样芯会搞混。

**只有步骤没有理由的技能，下次模型一变就废了；有理由的技能才能自己适应。**

</div>

<div class="hl-slide hl-reveal">

## 描述：AI 唯一看得见的东西

![描述就是触发器](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/the-label_the-description-is-all-the-ai-sees.jpg)

**AI 起初只看到名称和描述。** 描述决定了技能会不会被加载。

技能索引像一本书的目录——每份 `SKILL.md` 的 front matter 都摊在桌面上：

```
samples                 Samples.
collect-sediment-sample Take a sediment sample at a new site
misc-procedures         Various procedures.
run-camera-survey       Film a strip of seabed
```

</div>

<div class="hl-slide hl-reveal">

### 写那个“时刻”，不是写“内容”

![命名那个时刻，而不是内容](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/the-label_name-the-moment-not-the-content.jpg)

描述要回答两件事：**这个技能做什么**，以及**什么时候该用它**——而且要用**人真的会说的话**。

那天你在船上说的是：

> “在我们往下走之前，先在这儿挖一把泥。”

所以描述就该写成：

> “Take a sediment core. **Use when we reach a new site and need a sample from the seabed**.”

注意后半句——**“到了新采样点、需要取海床样的时候”**。这才是触发的时刻。

</div>

<div class="hl-slide hl-reveal">

### 技能越多，选择越难

![技能越多，选择越难](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/the-label_more-skills-harder-choice.jpg)

长得像的技能会互相干扰：

```
sample-quick          （快速版）
sample-like-ana       （Ana 的写法）
sample-but-faster     （但更快）
sample-v3             （试这个）
collect-sediment-sample-copy  （副本）
```

**每多一个近似的技能，AI 选错的概率就上升一点。** 所以技能库不是只进不出。

</div>

<div class="hl-slide hl-reveal">

## 技能里放什么

![技能里放什么](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-goes-inside_one-skill-one-job.jpg)

**一个技能，一份工作。**

一个技能同时干两件事，就等于两件事都做不好——因为它没法判断“这次该走哪条路”。

</div>

<div class="hl-slide hl-reveal">

### 什么去哪里：这是信息架构

![什么去哪里](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-goes-inside_what-goes-where-is-information-architecture.jpg)

写技能之前先问一个问题：**这份信息属于哪里？**

| 信息 | 该放在 |
|---|---|
| “抓取沉积物样本”这个流程 | **技能**（跨项目通用） |
| “7 号站点的具体水深” | **项目上下文**（每次都在变） |
| “物种名录” | **技能的 references**/（稳定，但要按需读） |
| “标签长什么样” | **技能的 assets**/（模板） |

**把每次都变的东西放进技能，等于给技能设了个到期日。**

</div>

<div class="hl-slide hl-reveal">

### 什么该留在旁边

![什么该留在旁边](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-stays-beside_beside-the-skill.jpg)

**一个好的技能只做一件事。**

要让它在多个项目里都能用，**项目细节就放在它旁边**——放在它运行时会去读的文件里。

</div>

<div class="hl-slide hl-reveal">

### 谁用、用在哪，决定它要多仔细

![谁用、用在哪](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-stays-beside_who-uses-it-and-where.jpg)

| | 范围 | 需要的照料 |
|---|---|---|
| **项目专用** | 只在一个项目里用 | 不用太较真 |
| **通用** | 任何项目都能用 | **很较真** |

</div>

<div class="hl-slide hl-reveal">

### grill-with-docs：把上下文留在技能旁边

![grill-with-docs 把上下文留在技能边](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/what-stays-beside_how-grill-me-and-grill-with-docs-work.jpg)

一个很好的例子（基于 Matt Pocock 的 `grill-with-docs` 技能）：

**每次运行都一样的部分（放在技能里）：**

- 把方案画成一棵决策树
- 一轮里把能问的问题全问了
- 每个问题都给出你的建议答案
- 等用户回答，然后继续
- 用术语表挑战措辞
- 把模糊的词变锋利
- 记录难以逆转的决策

**每次运行才定下来的部分（写在旁边）：**

- `Site`：海床上一个采样点
- `Dive plan`：今天的站点和深度
- `Core`：整体切下来的沉积物样本（避免用 “plug”）
- ADR：`0001-depth-from-dive-plan.md`、`0002-label-cores-by-site.md`

> **访谈的方式不变，每次确定的结论写在旁边**，下一次运行时读它。这就是“上下文留在技能外”的完整含义。

</div>

<div class="hl-slide hl-reveal">

## 共享它

![共享它](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/sharing-it_shared-skills-are-knowledge-articles.jpg)

**一个共享的技能，需要一个负责人、一个版本号和一个复审日期**——这是 Anthropic 的企业指南对每个技能的要求。

```
Collect sediment sample
Use when we reach a new site and need a sample from the seabed.

owner: 实验室团队 · version: 1.3 · review: 三月
```

一份 `SKILL.md` 的 front matter 里就写着这三项：

```yaml
owner: lab-team
version: "1.3"
review_date: 2027-03-01
```

**没有这三样的共享技能，就是一份没有维护责任的文件。**

</div>

<div class="hl-slide hl-reveal">

### 谁来管共享技能库

![谁来管共享技能库](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/sharing-it_who-owns-the-shared-skill-library.jpg)

共享的、通用的技能，需要**规则**：谁能新增、谁来检查、谁负责移除。

**目前还没有公认的做法**——这块仍在形成中。但至少要有：新增要过审、废弃要有人认领、名字要唯一。

</div>

<div class="hl-slide hl-reveal">

### 这个技能真的让事情变好了吗

![这个技能真的让事情变好了吗](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/sharing-it_does-the-skill-make-things-better.jpg)

**用同一个任务跑两遍：一遍带技能，一遍不带。**

因为**一个坏技能可能比没有技能更糟**。

对照检查项：

| 检查项 | 不带技能 | 带技能 |
|---|---|---|
| 保持在海床上方 2 米 | ✗ | ✓ |
| 检查镜头里的松散沉积物 | ✗ | ✓ |
| 样芯管密封 | ✓ | ✓ |
| 样芯超过 30 厘米 | ✗ | ✓ |

还要用**近似的说法**测一遍，看它会不会被误触发：

```
"Take a sediment sample at Site 7."      ← 应该命中
"Get a seabed sample here."              ← 应该命中
"New site: sample the sediment."         ← 应该命中
"Film the seabed at Site 7."             ← 不该命中（近邻）
"Log yesterday's dive."                  ← 不该命中
"Sample the water column here."          ← 不该命中（近邻）
```

</div>

<div class="hl-slide hl-reveal">

## 每个技能都是一笔贷款

![每个技能都是一笔贷款](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/keeping-it-alive_every-skill-is-a-loan.jpg)

**写下来很快；让它一直是对的，要付出每个月的成本。**

每个技能都是一笔**持续计息的贷款**，因为这些事一直在发生：

- 项目细节变了
- 新工具来了
- 描述和别的技能重叠了

</div>

<div class="hl-slide hl-reveal">

### 模型变了，技能没变

![模型变了，技能没变](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/keeping-it-alive_the-model-changes-the-skill-doesn-t.jpg)

**一次模型更新，改变的是“谁在读你的技能”。**

昨天好用的技能，今天可能表现不一样——因为读者变了，读者读法也变了。

**所以模型一升级，就要重新测一遍技能。**

</div>

<div class="hl-slide hl-reveal">

### 退役技能

![退役技能](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/keeping-it-alive_retire-skills.jpg)

**把没人用的技能退掉，正确的那个才好找。**

```
rinse-camera-dome          2 次使用
name-photo-folders         4 次使用
collect-sediment-sample    6 次使用
tuesday-weather-note       3 次使用
crew-coffee-order          5 次使用
dive-log-short             5 次使用

sample-old                 未使用
sample-but-faster          未使用
sample-v3                  未使用
collect-sediment-sample-copy  未使用
label-cores-alt            未使用
```

退掉的技能不是删掉，而是**移出索引**——留个档案，但不再参与选择。

</div>

<div class="hl-slide hl-reveal">

### 整座冰山

![整座冰山](/media/ai-human-in-the-loop/what-lies-below-the-waterline-of-sustainable-ai-skills/keeping-it-alive_the-whole-iceberg.jpg)

把这一整篇收成一张单子：

> **第三次才写技能；用那个时刻来描述它；决定项目细节放在哪儿；共享之前先定好负责人、版本和复审日期。**

```
技能索引        始终加载：名称和描述
   │
Surface        技能按需把验证过的流程交给 AI
   │           在任务真的需要它之前，AI 只读到它的名称和描述
Sunlit 1       从一次成功的执行里写出来
       2       AI 只看得到你的描述
Twilight       一个好技能只做一件事
               要在多个项目里都能用，项目细节就留在它旁边
Midnight 3     共享技能是一篇知识文章
               需要负责人、版本和复审日期
Abyss          让技能保持正确才是工作本身
               模型一更新就重新测一遍，把没人用的退掉
```

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>三种加载层级</dt>
<dd>概览（名称与描述）始终加载；详情（SKILL.md）在命中时加载；附件（references / scripts / assets）只在真的需要时加载。</dd>
<dt>静态与动态</dt>
<dd>始终加载的是静态上下文；技能按需加载，因此属于动态上下文；连接器则伸进其它系统。</dd>
<dt>为什么要写“为什么”</dt>
<dd>只写步骤的技能在模型变化后容易失效；写清每一步的理由，模型才能在新情况下自己调整。</dd>
<dt>grill-with-docs</dt>
<dd>基于 Matt Pocock 的 grill-with-docs 技能：访谈方式每次不变，而每次确定的结论（站点、潜水计划、术语、ADR）写在技能旁边供下次读取。</dd>
<dt>共享技能的三件套</dt>
<dd>负责人、版本、复审日期——Anthropic 的企业指南要求每个技能都具备这三项。</dd>
<dt>退役而非删除</dt>
<dd>把没人用的技能移出索引，让正确的那个更容易被找到；历史保留归档即可。</dd>
</dl>
</details>

</div>
</div>
