---
title: 上手：在你的电脑上装好 AI 智能体（Mac / Windows / Linux）
date: 2026-12-25 11:10:00
tags:
  - AI
  - 智能体
  - Claude Code
  - 入门教程
categories:
  - ai-human-in-the-loop
permalink: /ai-human-in-the-loop/setup-ai-agent-and-starter-folder/
description: 从没打开过终端？这篇带你在 20 分钟内装好命令行 AI 智能体、在起始目录里启动它、登录，并跑通你的第一个技能。四个步骤，每一步都有"做到什么样子算成功"的对照。
---

<link rel="stylesheet" href="/css/ai-human-in-the-loop.css">
<script src="/js/ai-human-in-the-loop.js" defer></script>

<div class="hl-root hl-page">

<div class="hl-hero hl-wrap">
<h1 data-typewriter>上手：装好你的 AI 智能体</h1>
<p>从没打开过终端？读完这一页，你已经在终端里跑通了自己的第一个技能。全程约 20 分钟。</p>
</div>

<div class="hl-wrap">

<div class="hl-slide hl-reveal">

## 四个步骤，一张清单

![上手：装好你的 AI 智能体](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/top.jpg)

先勾掉你已经有的部分，右边那张卡会告诉你从哪儿开始：

1. **终端** —— 我知道怎么打开终端
2. **AI 智能体** —— 装好了 / 起始目录下载并解压了 / 智能体在那个目录里启动了 / 我登录了
3. **第一个技能** —— 我跑通了 `hancrafted-check-setup`

</div>

<div class="hl-slide hl-reveal">

### 第一步 · 打开你的终端

![打开你的终端](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-terminal_open-your-terminal.jpg)

**打开它、看一眼、完事。** 看到一个空窗口里有个光标在闪，就说明成功了。

**Mac**：按 `⌘ Space`，输入 `Terminal`，按回车。

**Windows**：按 `Win`，输入 `PowerShell` 或 `Windows Terminal`，回车。

**Linux**：`Ctrl + Alt + T`。

> **觉得别扭是正常的。** 这里没有东西可点——窗口就在等你打字。**设置是任何新工具最难的一步，不是你的问题。**

</div>

<div class="hl-slide hl-reveal">

### 你看到的是什么

![你看到的是什么](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-terminal_what-youre-looking-at.jpg)

五个部分，仅此而已。**四处张望、随手关掉窗口，都不会弄坏任何东西。**

- **提示符（Prompt）** —— 表示“我准备好接收你的下一条命令了”。前面那串字符显示你是谁、在哪个目录，可以忽略。
- **关掉窗口就结束了** —— 想退出，像关任何普通窗口一样关掉就行。

</div>

<div class="hl-slide hl-reveal">

## 第二步 · 安装你的 AI 智能体

![安装你的 AI 智能体](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-ai-agent_install-your-ai-agent.jpg)

打开第一步的终端，粘贴这一行，按回车：

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**成功的标志**：安装器最后打印 `Installation complete`。如果它额外打印了一段关于 PATH 的说明，照着它给的修复方式做。

检查一下：

```bash
claude --version
```

> **公司电脑？先确认再装。**
> - 如果 macOS 索要管理员密码，**停下来问 IT 或组织者**。
> - 用组织批准的智能体和账号。
> - 遇到公司封锁或证书错误，同样停下来。**不要靠关掉安全设置或换网络来绕过封锁。**
> - Claude Code 需要**付费的 Claude 方案**，免费版不包含它。

</div>

<div class="hl-slide hl-reveal">

## 第三步 · 准备你的目录

![准备你的目录](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-folder_download-and-unzip-the-starter-folder.jpg)

智能体需要一个**能干活的地方**。起始压缩包里已经准备好了：

```
hancrafted-workshop-starter/
├── AGENTS.md      ← 在这里怎么干活
├── CLAUDE.md
├── GLOSSARY.md    ← 它认识的词
└── skills/        ← 你的 AI 智能体会做的事
```

**01 · 下载**：把 `hancrafted-workshop-starter.zip` 下载下来。

**02 · 解压**：解压到一个真实的文件夹里。Windows 上右键 → “全部解压缩”。

> **别用“下载”文件夹里的压缩包直接跑智能体**——必须先解压成文件夹，智能体才能在里面找到 `AGENTS.md` 和 `skills/`。

</div>

<div class="hl-slide hl-reveal">

### 第三步（续）· 在这个目录里启动智能体

![在这个目录里启动智能体](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-folder_start-the-agent-inside-that-folder.jpg)

**1 · 在文件夹里打开终端**

Mac 上：在 Finder 里右键 `hancrafted-workshop-starter` → **服务（Services）→ 新建位于文件夹位置的终端窗口**。

菜单里没有？打开一次就行：系统设置 → 键盘 → 键盘快捷键 → 服务，勾选“新建位于文件夹位置的终端窗口”。

**兜底办法**：像第一步那样打开终端，输入：

```bash
cd ~/Downloads/hancrafted-workshop-starter
```

**2 · 启动你的智能体**

```bash
claude
```

这样它才能找到工作坊的文件。

</div>

<div class="hl-slide hl-reveal">

### 第三步（续）· 登录

![登录](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-folder_log-in.jpg)

智能体启动时会让你登录，**只需要做一次**。

- 浏览器会自动打开。**没自动开？** 在终端里按 `c` 复制链接，自己打开。
- 页面上可能显示一串**验证码**，复制它，粘贴回终端。

选账号时：

| 选项 | 适用场景 |
|---|---|
| **1 · 你的 Claude 账号** | Claude Pro、Max、Ultra、Team 或 Enterprise——付费订阅用户选这个 |
| 2 · Claude Console 账号 | 按 API 用量付费，需要有 API credits；不是普通订阅 |
| 3 · 云平台 | Amazon Bedrock、Google Cloud、Microsoft Foundry 等（菜单里叫“第三方平台”）。**公司账号不要选这个** |

> **免费版 Claude 不包含 Claude Code**，你需要一个付费方案。
>
> **工作电脑上**：用组织批准的账号和登录方式，**不要为了绕开拒绝而用个人账号**；也不要共用别人的账号。

</div>

<div class="hl-slide hl-reveal">

## 第四步 · 跑通你的第一个技能

![跑通你的第一个技能](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/your-first-skill_run-your-first-skill.jpg)

在智能体里输入这一行，按回车：

```
/hancrafted-check-setup
```

它会问你要不要继续，选 **1. Yes**（或 **2. Yes, and don't ask again**）。

**成功的标志**：首页打开了。

```
❯ 1. Yes
  2. Yes, and don't ask again
  3. No
```

</div>

<div class="hl-slide hl-reveal">

## 加餐 · 自己搭那条链

![自己搭那条链](/media/ai-human-in-the-loop/setup-ai-agent-and-starter-folder/the-technical-route_set-up-the-matt-pocock-skills-yourself.jpg)

不想用起始压缩包，也行。在你自己的空文件夹里，五行搞定：

```bash
# 1. 装 Node.js（技能安装器依赖它）
#    https://nodejs.org

# 2. 装上 Matt Pocock 的技能
npx skills@latest add mattpocock/skills

# 3. 然后就能用 /hancrafted-check-setup
```

> 用这个方式的话**跳过起始压缩包**，否则 Matt Pocock 的技能会被装两遍。

</div>

<div class="hl-slide hl-reveal">

## 收尾

装完之后，你手上有了三样东西：

1. **一个终端** —— 你已经会用了
2. **一个跑在目录里的智能体** —— 它知道这个目录的规矩
3. **一个能跑的技能** —— 链路打通了

接下来才是真正的工作：**把活儿拆开，一次只交一件，用一段干净的历史。**

</div>

<details class="hl-notes">
<summary>讲者备注 / 背景资料</summary>
<dl>
<dt>为什么要设这道关口</dt>
<dd>付费方案、组织批准的账号、遇到封锁就停——这三条是为了让第一次安装不会变成一次安全事件。</dd>
<dt>最常见的三个卡点</dt>
<dd>① 终端没打开（Mac 上是 <code>⌘ Space</code>）；② 没解压就直接跑（智能体找不到 <code>AGENTS.md</code>）；③ 在错误的目录里启动（智能体看不到工作坊文件）。</dd>
<dt>兜底路径</dt>
<dd>右键菜单不好用时，直接 <code>cd ~/Downloads/hancrafted-workshop-starter</code> 也可以。</dd>
</dl>
</details>

</div>
</div>
