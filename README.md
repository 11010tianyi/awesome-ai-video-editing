# Awesome AI Video Editing

> v2.0（2026-12-09）：先选生产链，再选工具。三条链、七段工序和四条配方写在 [视频生产系统 v2.0](docs/视频生产系统-v2.md)。2026-12-30 把链 B 拆成「AI 制片工作室」和「生成上游」。

---

## 先做这个决定

| 你现在有什么 | 走哪条链 | 第一份文档 | 第一件工具 |
|:---|:---|:---|:---|
| 口播、Vlog，素材已经拍完 | 剪已有素材 | [生产系统 · 配方 A](docs/视频生产系统-v2.md#recipe-a) | 剪映；按字幕删句子用 AutoCut 或 FunClip |
| 长视频要切成竖屏短视频 | 剪已有素材 | [生产系统 · 配方 B](docs/视频生产系统-v2.md#recipe-b) | 本地用 Clips Kitty，上传用 shortshort |
| 画面还不存在，要做电影级短剧 | 生成镜头 | [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md) | 先写一镜提示词；完整 skill 先不装 |
| 要在一个项目里管剧本、角色、分镜和成片 | 生成镜头 | [生产系统 · 配方 C](docs/视频生产系统-v2.md#recipe-c) | 先看学习文档。国内短剧平台看小云雀或即梦短剧工作室；要开源本地部署看 Toonflow-app |
| 同一模板要换数据反复出片 | 代码生成 | [demo/remotion](demo/remotion/README.md) | Remotion |
| 要让 Agent 改一条真实时间线 | 剪已有素材 + Agent 层 | [生产系统 · Agent 层](docs/视频生产系统-v2.md#agent-layer) | CutVoke |
| 要让 Agent 改剪映 / CapCut 自己的草稿 | 剪已有素材 + Agent 层 | [生产系统 · Agent 层](docs/视频生产系统-v2.md#agent-layer) | capcut-cli。只要用 Python 生成草稿，用 pyJianYingDraft |

工序、衔接方式和验收单在 [视频生产系统 v2.0](docs/视频生产系统-v2.md)。下面的表格仍是工具条目本身。

---

## 项目简介

本项目整理 **剪已有素材**、**生成镜头**、**代码生成视频** 三条生产链，并附有本地示例和学习文档。工具全景主要面向已有剪辑基础的视频创作者，以及要用代码或 AI coding 工具做视频自动化的开发者。刚开始用 AI 做电影级短剧的读者，先看学习文档，再回到生产系统里的配方 C。覆盖：

- **AI 剪辑提效**：自动剪辑、字幕生成、批量处理、画质增强、特效合成等——用 AI 更快地处理「已有素材」
- **程序化视频生成**：用代码、数据、模板从零生成视频帧与成片——让开发者和 AI Agent 直接生产视频
- **AI Coding 适配度**：评估每个工具是否适合被 AI coding 工具（Codex / Cursor / Claude Code 等）二次开发或自动化串联
- **电影级短剧入门**：给初学者的学习路径，讲怎么写一镜提示词、怎么走简化短剧流。完整电影 skill 仍按学习文档先不装。小云雀一类制片平台已经写进下面的链 B 表，初学仍先走单镜，不默认登录。见 [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md)（v0.1，写于 2026-11-07）

**目标**：帮助不同背景的用户找到适合自己工作流程的视频生产工具，实现从「手动剪辑」到「智能协作」或「代码驱动」的效率跃升。

---

## 学习文档

| 文档 | 读者 | 里面有什么 |
|:---|:---|:---|
| [视频生产系统 v2.0](docs/视频生产系统-v2.md) | 已经打开仓库、要决定走哪条链的人 | 2026-12-09。决策表、七段工序、四条配方、Agent 层，以及哪份旧文档仍然有效 |
| [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md) | 刚开始用 AI 做电影级短剧的初学者 | v0.1（2026-11-07）。按最小知识集讲单镜提示词、资产锁和简化四阶段流程，并写明完整电影 skill 与小云雀一类平台先不装、用到再查原文。正文仍未改。平台条目见下方「AI 制片工作室」 |
| [Remotion 最小知识集学习手册](demo/remotion/最小知识集学习手册.md) | 想用 React 做程序化视频的开发者 | 配合可运行示例 [demo/remotion](demo/remotion/README.md) |
| [Hyperframes 最小知识集学习手册](demo/hyperframes/最小知识集学习手册.md) | 想用 HTML 渲染视频的开发者 | 配合可运行示例 [demo/hyperframes](demo/hyperframes/README.md) |

---

## 两条赛道的本质区别

| 维度 | AI 剪辑提效 | 程序化视频生成 |
|:---|:---|:---|
| **原料** | 已有视频、图片、音频、素材库 | 代码、数据、JSON、组件、模板、状态机 |
| **操作对象** | 时间轴、片段、字幕、素材 | 帧、组件、场景、动画函数、渲染任务 |
| **典型用户** | 剪辑师、短视频创作者、运营人员 | 开发者、技术内容创作者、自动化团队、设计工程师 |
| **输出逻辑** | 更快剪、修、拼、增强现有素材 | 从零生成、参数化生成、批量生成 |
| **代表工具** | 剪映、AutoCut、FunClip、Descript、Video2X | Remotion、Motion Canvas、Revideo、Hyperframes、Manim |

> **交界地带**：FFmpeg 是这两个赛道共同依赖的底层基础设施；MoviePy 处在中间层，既能脚本化剪辑已有素材，也能通过文本、图形、图片序列合成新视频。
>
> **第三条链**：生成镜头。原料是提示词、参考图和剧本。一个项目里管剧本、角色、分镜和成片的，是 AI 制片工作室；只出单镜或短片段的，是生成上游。工序在 [视频生产系统 v2.0](docs/视频生产系统-v2.md) 的配方 C，提示词规则在学习文档 v0.1。它不进这张对照表。

---

## 适用人群

| 用户类型 | 典型需求 | 推荐方向 |
|:---|:---|:---|
| **生活 Vlog 创作者** | 快速出片、自动字幕、智能配乐 | 剪映 AI、度加剪辑、AutoCut |
| **短视频矩阵运营** | 批量混剪、模板化生产、多平台适配 | 二剪助手、MoneyPrinterTurbo |
| **知识类/教程博主** | 口播剪辑、字幕生成、内容结构化 | Descript、FunClip、Video-subtitle-master |
| **影视后期爱好者** | 画质增强、调色、换脸与模板特效 | Video2X、DaVinci Resolve、FaceFusion |
| **开发者/技术创作者** | 数据视频、技术动画、批量生成、Agent 自动化 | Remotion、Motion Canvas、Hyperframes、Manim |
| **电影级短剧初学者** | 学会改一镜提示词，并走简化短剧流 | [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md) |
| **短剧 / 影片制片** | 在一个项目里管剧本、角色、场景、分镜和成片 | 见下方「AI 制片工作室」 |
| **自动化/运营团队** | API 批量出片、模板化生产、CI 集成 | Revideo、Shotstack、Creatomate、FFmpeg |

---

## 项目全景图

```
视频生产系统 v2.0
│
├── 链 A  剪已有素材
│   ├── 理解（faster-whisper / WhisperX / auto-editor）
│   ├── 结构与剪辑（剪映、AutoCut、FunClip、CutVoke、capcut-cli）
│   ├── 增强（Video2X、字幕、授权范围内的换脸）
│   └── 交付（FFmpeg、pyJianYingDraft、capcut-cli）
│
├── 链 B  生成镜头
│   ├── 提示词与资产锁（学习文档 v0.1）
│   ├── AI 制片工作室（小云雀、即梦短剧工作室、Toonflow-app、LTX Studio、Google Flow、可灵 Canvas、Higgsfield Cinema Studio、MiniMax Design）
│   └── 生成上游（Runway、Pika、可灵、即梦、海螺、Vidu、Luma、Magic Hour、MartLLM）
│
├── 链 C  代码生成
│   ├── Remotion / Motion Canvas / Revideo / Manim
│   ├── Agent 写代码（Hyperframes、video-shotcraft、Orkas、OpenMotion）
│   └── 模板 API（Shotstack、Creatomate、JSON2Video）
│
└── 横切
    ├── Agent / MCP 层（只调用本页已经写明的接口）
    └── 验收（链 A 看字幕和切点，链 B 用学习文档五问，链 C 看换数据还能不能渲染）
```

---

## 精选工具速览

### 一、AI 剪辑提效

#### 智能剪辑生成（端到端）

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 开源 | 一键生成高清短视频（53k+ Stars），AI 脚本+配音+字幕+素材全自动 | Win/Mac/Linux | 免费 | 10/10 |
| [剪映/CapCut](https://www.capcut.com/) | 桌面+移动 | 字节出品，AI 图文成片、智能字幕、一键成片，国内短视频生态标配 | 全平台 | 免费 | 10/10 |
| [videos.social](https://videos.social/?utm_source=11010tianyi-awesome-ai-video-editing&utm_medium=directory&utm_campaign=listing-wave-d) | 网页 | Turn blogs, PDFs, and prompts into editable faceless videos. Start free — 1 render included. | Web | Freemium | 8/10 |
| [度加剪辑](https://aigc.baidu.com/) | 桌面+移动 | 百度出品，文字生成视频、智能素材匹配、AI 字幕 | Win/Mac/手机 | 免费 | 9/10 |
| [二剪助手](https://erjian.tsiji.com/) | 桌面+小程序 | 多视频混剪、批量组合、单视频重组，矩阵运营利器 | Win/Mac/网页 | 免费+付费 | 7.5/10 |
| [NarratoAI](https://github.com/linyqh/NarratoAI) | 开源 | 利用 AI 大模型一键解说并剪辑视频，影视解说自动化（11.9k Stars，2026-11-21 仍在更新） | Win/Mac/Linux | 免费 | 8.5/10 |
| [OpenCreator](https://github.com/krillinai/OpenCreator) | 开源 | 原 KrillinAI，120+ 语言视频翻译与配音，Agent 驱动的创作者 AI 工作台（14.4k Stars，2026-11-22 仍在更新） | Win/Mac/Linux | 免费 | 8.5/10 |
| [short-video-factory](https://github.com/YILS-LIN/short-video-factory) | 开源 | 一键生成产品营销与泛内容短视频，AI 批量自动剪辑，跨平台桌面端（6.2k Stars，2025-07 建仓，2026-11-21 仍在更新） | Win/Mac/Linux | 免费 | 8/10 |
| [RemakeThat](https://remakethat.com/) | 网页 | 爆款视频改写带货：粘贴 TikTok/Facebook 爆款链接，AI 写原创脚本并生成无脸 AI 达人翻拍 | Web | 付费 | 7.5/10 |
| [Clips Kitty](https://github.com/ColinGPT9/clips-studio) | 开源 | 把长视频和 Twitch/Kick/YouTube 直播回放切成带字幕的 9:16 竖屏短视频：本地 Whisper 转写、本地大模型挑选高光、说话人跟踪裁切，全部在自己电脑上运行（AGPL-3.0） | Windows | 免费 | 8/10 |
| [剪灵/SoulCut](https://github.com/0xhappyboy/SoulCut/releases/latest) | 桌面 | 一款免费的非线性音视频编辑系统, 内置了多种视频特效（如特效、滤镜、转场和运镜效果）,并支持利用锚点、时间戳和关键帧实现线性动画功能, 支持LLM对时间线中轨道块的控制. | Windows/MacOS/Linux | 免费 | 7/10 |
| [shortshort](https://www.shortshort.io/) | 网页 | 上传一段长视频（演讲、播客、课程），按完整句子选出 15–90 秒片段，跟随人脸重构为 9:16 竖屏并加逐词字幕，导出 1080×1920 MP4 | 网页 | 免费+付费 | 7/10 |
| [Clipping AI](https://clippingai.org/) | 网页 | 浏览器端长访谈/播客高光切片工具：按语音转写自动挑片段、主动说话人追踪重构 9:16 竖屏、逐词字幕与按词微调起止，本地渲染导出 1080p 无水印 MP4 | 网页 | 免费+付费 | 7.5/10 |
| [aiclip](https://clippingaifree.com/) | 网页 | 浏览器本地长视频切片：按响度峰值和场景切点给候选段，拖动重构 9:16，浏览器导出 720×1280；更长或更大的文件改出桌面 FFmpeg 命令。官网写明不做云端语音转写，零上传、免注册、无水印 | 网页 | 免费 | 7/10 |
| [Marly](https://marly.studio/) | 网页 | 粘贴 Twitch / Kick / TikTok 回放或上传视频，切成带字幕的 9:16 短视频。官网写明 YouTube 链接暂停，需改传文件。游客每周 1 小时、免费导出带水印；去水印从 $9/月起 | 网页 | 免费+付费 | 7/10 |
| [SpokesX](https://www.spokesx.com/) | 网页 | 品牌营销向的 AI 视频工作台：可复用虚拟演员、脚本或提示词出片。定价页写明没有免费成片额度，Starter 为 $49/月或年付 $420。社交发布按平台仍在测试。[/tools](https://www.spokesx.com/tools) 是免登录规划工具，定价页写明共 18 个，不是成片入口 | 网页 | 付费 | 7/10 |
| [Shuffle](https://www.textshuffle.com/) | 网页 | 用短信对话来做帖子的社交助手。可把素材做成带字幕的短视频，Clipper 可从 Twitch 或 YouTube 长视频里挑竖屏片段，审核后再发布。Agent 连接说明在 https://www.textshuffle.com/mcp ，连接器地址是 https://app.addshuffle.com/api/v1/mcp | 网页 | 免费+点数 | 6.5/10 |

#### 剪辑辅助提效（单点增强）

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [AutoCut](https://github.com/mli/autocut) | 开源 | 李沐出品，通过字幕自动剪辑视频，文本编辑即视频编辑 | Win/Mac/Linux | 免费 | 10/10 |
| [FunClip](https://github.com/alibaba-damo-academy/FunClip) | 开源 | 阿里巴巴达摩院开源，语音识别+视频剪辑一体化工具 | Win/Mac/Linux | 免费 | 9.5/10 |
| [Video-subtitle-master](https://github.com/buxuku/video-subtitle-master) | 开源 | 批量字幕生成+AI 翻译，基于 Whisper，GUI 操作便捷 | Win/Mac/Linux | 免费 | 9.5/10 |
| [Descript](https://www.descript.com/) | 桌面+网页 | 文本编辑视频标杆，语音克隆 Overdub，播客/口播剪辑神器 | Win/Mac/网页 | 免费+付费 | 9.5/10 |
| [Video-subtitle-remover](https://github.com/YaoFANGUK/video-subtitle-remover) | 开源 | AI 去除视频硬字幕，无损分辨率处理 | Win/Mac/Linux | 免费 | 8/10 |

#### 理解素材的本地底座（v2.0）

字幕工具和口播粗剪都靠这一层。2026-12-09 按官方仓库核对后补入，分数用的是清单已有的相关性维度，没有并进 2025-01 的旧名次。

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | 开源 | Whisper 的 CTranslate2 实现（MIT）。官方说明同精度下更快、更省内存，支持 8-bit 量化、词级时间戳和 Silero VAD。2026-12-09 页面约 27.3k Stars | Win/Mac/Linux | 免费 | 8.5/10 |
| [WhisperX](https://github.com/m-bain/whisperX) | 开源 | 在 faster-whisper 上做强制对齐，给出词级时间戳；说话人分离另接 pyannote，需要 Hugging Face 读取令牌和模型协议。官方写明重叠语音和分离效果有限 | Win/Mac/Linux | 免费 | 8/10 |
| [auto-editor](https://github.com/Wyattblue/auto-editor) | 开源 | 命令行按响度做第一遍剪辑，默认切掉安静段，也可按运动量切（The Unlicense）。官网 https://auto-editor.com/ 。2026-12-09 页面约 6.4k Stars | Win/Mac/Linux | 免费 | 8.5/10 |

#### 画质增强与修复

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [Video2X](https://github.com/k4yt3x/video2x) | 开源 | AI 视频超分辨率增强，2024 升级版提速 40%，画质修复首选 | Win/Mac/Linux | 免费 | 9/10 |
| [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) | 桌面 | 专业级免费剪辑软件，NeuralCut AI 剪辑、调色行业标杆，支持 8K/HDR | Win/Mac/Linux | 免费+付费 | 8.5/10 |
| [Topaz Video AI](https://www.topazlabs.com/topaz-video-ai) | 桌面 | 专业级视频增强、去模糊、慢动作补帧 | Win/Mac | 付费 | 7/10 |

#### AI 特效与合成

换脸和模板特效留在这里。Runway、Pika、可灵、即梦、Magic Hour、MartLLM 已改到下方「生成镜头 · 生成上游」。

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [FaceFusion](https://github.com/facefusion/facefusion) | 开源 | AI 换脸+人脸增强，效果惊艳，支持图片/视频换脸 | Win/Mac/Linux | 免费 | 9/10 |
| [Roop](https://github.com/s0md3v/roop) | 开源 | 单图换脸工具，操作简单，效果自然 | Win/Mac/Linux | 免费 | 8/10 |
| [Deep Swap AI](https://deepswapai.io/ai-face-swap-video) | 网页 | 在线视频/图片换脸，同一视频最多可换 6 人，官网自述支持 HD/4K 输出，免注册可免费试用 | 网页 | 免费试用 | 6.5/10 |
| [Hotel Lobby AI Trend](https://hotellobbyaitrend.com/) | 网页 | 上传两张正脸照片生成「酒店大堂」橙色录音棚双人对唱模板视频（含声音），9:16/16:9，另有 Alors on Danse 白棚模板 | 网页 | 付费 | 6/10 |
| [LobbyClip](https://www.lobbyclip.com/) | 网页 | 两张照片生成双人模板短片，1–15 秒，480p $4.99、720p $8.99，无订阅。符合条件的 Google 账号可在北京时间 16:00 至次日 10:00 试用一次 3 秒 480p。生成时照片会送到 Kie.ai。只使用有权且经同意的照片 | 网页 | 付费 | 6/10 |

#### 工作流与效率工具

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [FFmpeg](https://ffmpeg.org/) | 开源 | 视频处理底层工具之王，批量转换/压缩/处理 | 全平台 | 免费 | 7/10 |
| [LosslessCut](https://github.com/mifi/lossless-cut) | 开源 | 无损视频剪切，快速剪辑，保留原始画质 | Win/Mac/Linux | 免费 | 7/10 |
| [pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) | 开源 | Python 剪映草稿生成及导出工具，构建全自动化视频剪辑/混剪流水线（4.9k Stars，2026-11-22 仍在更新） | Win/Mac/Linux | 免费 | 8/10 |
| [capcut-cli](https://github.com/renezander030/capcut-cli) | 开源 CLI | 非官方命令行，直接读写本地 CapCut / 剪映草稿。可建项目、改字幕、切段、检查草稿，结果仍回剪映里打开编辑。`render` 只是 ffmpeg 低清预览，不是剪映成片。默认不上传；实验性的 `caption --cloud` 会把音频送到字节服务器。请用最新版，0.17.2 及更早的示例包可能带设备标识。与字节跳动无隶属。MIT。2026-12-28 查阅为 1437 Stars，npm 当前版 0.39.4 | Win/Mac/Linux | 免费 | 8.5/10 |
| [HandBrake](https://handbrake.fr/) | 开源 | 视频压缩、格式转换，开源免费 | 全平台 | 免费 | 6.5/10 |
| [CutVoke](https://github.com/frankShan001/CutVoke) | 开源 | 本地优先的桌面剪辑器，内置 MCP 服务，Claude Code / Codex / Cursor 可直接编辑真实多轨时间线（剪切、字幕、音频），之后人可在同一工程继续手动精修，全本地运行、无需 API Key（MIT） | Win/Mac/Linux | 免费 | 7.5/10 |

---

### 二、生成镜头

链 B。原料是提示词、参考图或剧本。先分清两件事：制片工作室在一个项目里管剧本、角色、场景、分镜和成片；生成上游负责把一镜或一段画面做出来。初学仍按学习文档先写一镜，不默认登录完整平台。下列条目按 2026-12-30 官网或官方仓库核对。相关性是编辑判断，没有并进旧名次表。

#### AI 制片工作室

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [小云雀](https://www.xiaoyunque.com/) | 网页 | 抖音旗下内容创作 Agent。短剧 Agent 从剧本推进到角色、场景、分镜和成片，手册写明最长 10 万字剧本，并有资产画布、3D 导演台和智能预演。网页入口也写在手册里的 xiaoyunque.jianying.com。要登录和积分。命令行与技能见 [Pippit-dev/cli](https://github.com/Pippit-dev/cli)（MIT，2026-12-30 为 27 Stars），含 `xyq-short-drama-skill`。学习文档仍约定初学先不登录 | 网页 | 积分制 | 8.5/10 |
| [即梦短剧工作室](https://jimeng.jianying.com/tutorials/drama-studio/product-manual) | 网页 | 即梦里的短剧项目：从灵感、小说或已有剧本出发，在同一项目里做剧本、角色与场景、分镜、视频和后期。官方手册还写了 3D 导演台、智能预演、重制转绘和剪辑工作台。和剪映同一生态。单镜生成仍用下面的即梦 AI。本仓库没有它的官方 MCP 地址 | 网页 | 以官网为准 | 8.5/10 |
| [Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) | 开源 | 短剧、漫剧制作：剧本、分镜、角色与场景资产、3D 白模预演和按镜头生成。官方 README 写明可本地部署，并支持 MCP 与 A2A；本仓库没有另记一个 MCP 地址。MIT。2026-12-30 查阅为 25828 Stars，仓库 2026-01 建立，当日仍有推送 | Win/Mac/Linux | 免费 | 8.5/10 |
| [LTX Studio](https://ltx.io/studio) | 网页 | 官方定位是给影片、广告和创意团队的创作工作室。可从剧本生成场景和分镜，用 Elements 保存角色、物体和场景。定价页写明免费档一次性 800 积分、仅个人使用；Lite 月付 $15；Elements、AI 分镜和商用授权从 Standard 月付 $35 起；Pro 月付 $125 | 网页 | 免费+付费 | 8/10 |
| [Google Flow](https://flow.google.com/) | 网页+移动 | Google 的 AI 制片工作室，模型是 Veo 3.1、Gemini Omni 和 Nano Banana。有角色、素材、Scenebuilder、Agent，以及 Storyboard Studio。未订阅每天 50 积分；Google AI Plus 为 $4.99/月。须年满 18 岁。支持地区名单含香港、澳门、台湾，不含中国大陆；帮助页写明 VPN 不能打开未支持地区。没有查到 Google 公布的 Flow 专用 API | 网页/手机 | 免费+付费 | 7.5/10 |
| [可灵 Canvas](https://klingai.com/canvas/) | 网页 | 可灵的项目画布。官网写明可与 Agent 一起写剧本，生成图片、视频和分镜，再多轮后期。中国区入口是灵动画布，页面列出故事分镜、多视角分镜。单镜生成仍用下面的可灵 AI | 网页 | 以官网为准 | 8/10 |
| [Higgsfield Cinema Studio](https://higgsfield.ai/cinema-studio) | 网页 | Higgsfield 的单场执导工作台。官方指南写明可用角色、产品、地点参考，并控制类型、镜头、光线和表演；网页单次最长 30 秒、最高 1080p。整站还有更多模型。Agent 接口见 https://higgsfield.ai/mcp ，连接地址是 https://mcp.higgsfield.ai/mcp ，帮助页写明需要有效订阅 | 网页 | 以官网为准 | 7.5/10 |
| [MiniMax Design](https://design.minimaxi.com/) | 桌面 | MiniMax 的多模态创作工作室，国内站 design.minimaxi.com，海外站 design.minimax.io。官网写明脚本、分镜、图片、视频、音乐和剪辑在同一块画布上，适用场景包括短剧全流程。桌面端。海螺是下面的生成入口，不是这个工作室 | 桌面 | 以官网为准 | 8/10 |

#### 生成上游

这些工具负责出镜头或短片段。它们可以给制片工作室供片，本身不代替剧本、角色和分镜管理。

| 工具 | 类型 | 核心能力 | 平台 | 价格 | 相关性 |
|:---|:---|:---|:---|:---|:---:|
| [Runway](https://runwayml.com/) | 网页 | 生成媒体平台。官网写明有 Runway Agent，并可调用自家模型和 Kling、Seedance 等第三方模型。Agent/MCP：https://runway.com/mcp 。项目级剧本和角色管理没有写在这次核对的首页上 | 网页 | 付费 | 8.5/10 |
| [Pika](https://pika.art/) | 网页 | 视频、图片和声音的创作工作台。官网有 Video Studio、Character Studio，并写明可保存角色后反复使用。Agent/MCP：https://creation.pika.art/mcp | 网页 | 免费+付费 | 8.5/10 |
| [可灵 AI](https://klingai.com/) | 网页+移动 | 快手可灵。文生视频、图生视频、视频编辑。要在一个项目里写剧本和分镜，用上面的可灵 Canvas。Agent/MCP：https://github.com/klingai-tech/claude-plugin（官方 Claude Code 插件）、https://kling.ai/mcp/plugin（全球）、https://klingai.com/mcp/plugin（中国区） | 网页/手机 | 免费+付费 | 8/10 |
| [即梦 AI](https://jimeng.jianying.com/) | 网页+移动 | 字节的 Seedance 官方平台，视频生成与编辑，与剪映生态联动。短剧项目走上面的即梦短剧工作室。本仓库没有它的官方 MCP 地址 | 网页/手机 | 免费+付费 | 7.5/10 |
| [海螺 AI](https://hailuoai.com/) | 网页 | MiniMax 的视频生成入口，国内站 hailuoai.com，海外站 hailuoai.video。首页主打 MiniMax 视频和图像模型。要把剧本、分镜和剪辑放进同一条链路，用上面的 MiniMax Design | 网页 | 以官网为准 | 7.5/10 |
| [Vidu](https://www.vidu.cn/) | 网页 | 视频生成，支持文生、图生和参考生视频。国内站 vidu.cn，国际站 vidu.com。官网问答写明有免费积分，并提到 Storyboard。短剧成片接口在 Vidu API 文档里，消费端首页仍是生成器 | 网页 | 免费+付费 | 7.5/10 |
| [Luma](https://lumalabs.ai/) | 网页 | 创作 Agent 平台。官网写明 Ray 3.2 可做逐帧控制和跨镜头连续性，也可调用 Seedance、Kling、Veo、MiniMax 等模型。旧入口 Dream Machine 现指向同一产品。这次核对的首页没有把整部剧本拆成短剧项目。定价页个人档从每月 $30 起 | 网页 | 付费 | 7/10 |
| [Magic Hour Image-to-Video](https://magichour.ai/products/image-to-video) | 网页 | 上传一张图，可选运动提示词，下载 MP4。免注册可出 3 秒、480p、带水印预览，同一网络每天与其他工具共享 3 次。更长、更高清和 Kling、Veo 等模型要付费。官方图生视频 API 从每秒 $0.023 起 | 网页 | 免费+付费 | 7/10 |
| [MartLLM](https://martllm.com/docs/mcp) | 托管 API+MCP | 付费的图像和视频模型网关，不是剪辑器，也不生成视频代码。公开地址 https://api.martllm.com/mcp/public 可不带密钥查模型和报价，不能生成。正式调用按模型计价，失败不计费 | 网页+MCP | 付费 | 6.5/10 |

---

### 三、程序化视频生成

#### 代码生成视频核心框架（强烈推荐）

| 工具 | 类型 | 核心能力 | 技术栈 | 相关性 |
|:---|:---|:---|:---|:---:|
| [Remotion](https://github.com/remotion-dev/remotion) | 开源+云渲染 | 用 React 写视频，程序化视频生成最成熟标杆，支持 Lambda 云渲染 | TypeScript, React | 10/10 |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | 开源 | TypeScript + Canvas 动画引擎，适合技术动画、可视化讲解、工程演示 | TypeScript | 10/10 |
| [Revideo](https://github.com/midrender/revideo) | 开源 | 面向自动化与服务端批量渲染的视频代码框架，适合规模化生成 | TypeScript | 9.5/10 |

#### AI/Agent 辅助生成视频代码

| 工具 | 类型 | 核心能力 | 技术栈 | 相关性 |
|:---|:---|:---|:---|:---:|
| [Hyperframes](https://github.com/heygen-com/hyperframes) | 开源+AI 辅助 | 写 HTML、渲染视频，定位 Agent 友好的 AI 视频代码生成框架 | TypeScript, HTML/CSS | 8.5/10 |
| [OrkasVideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | 开源+Agent 工具链 | 通过 Skills、CLI 和 MCP 驱动视频编排、生成、剪辑与确定性交付检查，核心流程无需 API Key | TypeScript, CLI/MCP | 9/10 |
| [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 开源+Agent 技能 | 面向 Claude Code 与 Codex 的 AI 视频技能，基于 Remotion 做可编辑的产品宣传片，含 124 张镜头配方卡与剪映导出（21.9k Stars，2026-07 建仓，2026-11-22 仍在更新） | TypeScript, Remotion | 9/10 |
| [OpenMotion](https://github.com/nexu-io/openmotion) | 开源+Agent 工具链 | 开源 Agentic 视频工作室，把参考视频变成可编辑的品牌动态图形并导出 MP4，支持 22 种 Agent（14.7k Stars，2026-05 建仓，2026-11-22 仍在更新） | TypeScript, HTML | 8.5/10 |
| [Motion Skills](https://github.com/iart-ai/motion-skills) | 开源+Agent 技能 | 面向 Claude Code、Codex、Cursor 等编码 Agent 的动效技能集，19 个可单独安装的技能包，覆盖文字动效、数据图表、讲解视频、3D/WebGL、数学动画与透明下三分之一字幕（MIT） | Agent Skills (SKILL.md) | 8/10 |
| [LEGO Style Video Skill](https://github.com/yuzhang-zhong/lego-style-video) | 开源+Agent 技能 | 面向积木定格短片（brickfilm）的 9:16 分镜与离线 3D 预演技能，锁定人仔比例与凸粒底板防风格漂移，支持可选视频模型提示词编译（MIT；完整展板与 MP4/GIF 合成需 Windows + FFmpeg） | Agent Skills (SKILL.md), Node.js | 7/10 |

#### 技术动画与可视化

| 工具 | 类型 | 核心能力 | 技术栈 | 相关性 |
|:---|:---|:---|:---|:---:|
| [Manim Community](https://github.com/ManimCommunity/manim) | 开源 | Python 数学/技术动画框架，适合公式、图形、算法讲解视频 | Python | 8.5/10 |
| [Blender Python](https://www.blender.org/) | 开源桌面+脚本 | 用 Python 控制 3D 场景、镜头、材质与渲染，适合复杂 3D 程序化视频 | Python, C/C++ | 8/10 |
| [Three.js](https://github.com/mrdoob/three.js) | 开源 | 程序化 3D 场景生成核心生态，可与 Remotion/FFmpeg 组合出片 | JavaScript | 7.5/10 |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | 开源 | React 化 Three.js 场景，适合与 Remotion 组合 | TypeScript, React | 7.5/10 |
| [PixiJS](https://github.com/pixijs/pixijs) | 开源 | 高性能 2D WebGL 渲染器，适合游戏化、粒子、动态图形类视频 | TypeScript, WebGL | 7.5/10 |
| [p5.js](https://github.com/processing/p5.js) | 开源 | 创意编程入门生态，适合生成艺术、音乐可视化、教学类短视频 | JavaScript | 6.5/10 |

#### 设计侧动效转程序化资产

| 工具 | 类型 | 核心能力 | 技术栈 | 相关性 |
|:---|:---|:---|:---|:---:|
| [Rive](https://rive.app/) | 设计工具+运行时 | 交互式矢量动画工具，可导出/录制为视频动效资产 | 设计工具+多端 runtime | 8.5/10 |
| [Lottie / LottieFiles](https://lottiefiles.com/) | 动效格式+SaaS | JSON 动画转 Web/App/视频，轻量程序化内容与模板化动效方案 | JSON 动效 | 8.5/10 |
| [Theatre.js](https://github.com/theatre-js/theatre) | 开源 | Web 端 motion design editor，可给 Three.js/React 场景做关键帧编排 | TypeScript | 8/10 |
| [GSAP](https://github.com/greensock/GSAP) | 开源/商业友好 | Web 动画事实标准之一，可配合截图/录屏/渲染管线生成短视频 | JavaScript | 8/10 |

#### API / SaaS：模板化批量视频生成

| 工具 | 类型 | 核心能力 | 价格 | 相关性 |
|:---|:---|:---|:---|:---:|
| [Shotstack](https://shotstack.io/) | 视频 API | 基于 JSON 时间轴的云端视频编辑与批量渲染 API | 免费额度+付费 | 7/10 |
| [Creatomate](https://creatomate.com/) | 视频 API+模板 | 模板化批量生成视频，适合营销素材、个性化广告、社媒自动化 | 免费试用+付费 | 7/10 |
| [JSON2Video](https://json2video.com/) | 视频 API | 用 JSON 描述场景并生成视频，适合低代码批量出片 | 免费试用+付费 | 7/10 |

#### 底层基础设施

| 工具 | 类型 | 核心能力 | 技术栈 | 相关性 |
|:---|:---|:---|:---|:---:|
| [FFmpeg](https://ffmpeg.org/) | 开源 | 程序化视频生成的底层编码、转码、拼接、抽帧、封装基础设施 | C | 7.5/10 |
| [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) | 开源 | 浏览器端 FFmpeg，适合本地 Web 工具中的轻量视频导出与转码 | C, WebAssembly | 6.5/10 |
| [MoviePy](https://github.com/Zulko/moviepy) | 开源 | Python 视频合成与剪辑库，适合脚本化拼接、字幕、转场与批量生成 | Python | 7.5/10 |
| [Fabric.js](https://github.com/fabricjs/fabric.js) | 开源 | Canvas 对象模型与 SVG/Canvas 转换，适合自研轻量编辑器或模板引擎 | TypeScript, Canvas | 6.5/10 |
| [Konva](https://github.com/konvajs/konva) | 开源 | 2D Canvas 场景图框架，适合搭建可视化视频模板编辑器 | TypeScript, Canvas | 6.5/10 |

---

## AI Coding 适配度

> 衡量工具是否适合被 Codex / Cursor / Claude Code 等 AI coding 工具通过源码、CLI、API、脚本、配置文件进行二次开发、自动化串联或批量任务编排。

### 优先尝试清单

| 优先级 | 工具 | AI Coding 适配度 | 推荐指数 | 为什么适合 AI Coding | 建议切入方式 |
|:---:|:---|:---:|:---:|:---|:---|
| P0 | **FFmpeg** | 10/10 | 9.5/10 | CLI 稳定、参数化能力极强，几乎所有视频自动化流程都能接入 | 先做转码、抽帧、拼接、压缩、字幕烧录脚本 |
| P0 | **Remotion** | 10/10 | 10/10 | React/TypeScript 结构清晰，AI 容易生成组件、动画和数据模板 | 从数据驱动短视频模板、图表视频、产品演示开始 |
| P0 | **Motion Canvas** | 9.5/10 | 9.5/10 | TypeScript 动画语义强，适合 AI 生成技术动画和讲解镜头 | 从架构图、算法过程、课程动画样片开始 |
| P0 | **AutoCut** | 9.5/10 | 9/10 | 字幕驱动剪辑逻辑清晰，适合让 AI 修改剪辑规则和批处理流程 | 改造为「识别 → 文本筛选 → 自动裁剪」流水线 |
| P0 | **MoneyPrinterTurbo** | 9/10 | 9.5/10 | Python 全链路项目，脚本、配音、字幕、素材、渲染模块都可拆解 | 先跑通端到端，再替换文案、素材检索、配音或模板模块 |
| P0 | **Hyperframes** | 10/10 | 8.5/10 | 明确面向 Agent，用 HTML/CSS 描述视频，降低代码生成门槛 | 用 LLM 生成 HTML 视频片段，再验证渲染稳定性 |
| P1 | **CutVoke** | 9/10 | 8/10 | 自带 MCP，Agent 能改本地多轨时间线，人还可以在同一工程里继续剪 | 先改剪切、字幕、音频，再人工收尾 |
| P1 | **OrkasVideoStudio** | 9/10 | 8.5/10 | Skills、CLI、MCP 都在，核心流程不要求 API Key | 把编排、生成、剪辑和交付检查接到同一条 Agent 流程 |
| P1 | **video-shotcraft** | 9/10 | 8.5/10 | 给 Claude Code / Codex 的 Remotion 技能，含镜头配方和剪映导出 | 做可编辑的产品宣传片 |
| P1 | **pyJianYingDraft** | 9/10 | 8/10 | Python 生成剪映草稿，适合把已经确定的切点送进剪映 | 批量混剪先出草稿，精修仍回剪映 |
| P1 | **capcut-cli** | 9.5/10 | 8.5/10 | 命令行直接改本地剪映 / CapCut 草稿，JSON 进出，Agent 不用先开图形界面 | 先 `capcut info` 看草稿，再改字幕或切段，最后回剪映里看 |
| P1 | **auto-editor** | 9.5/10 | 8.5/10 | 命令行按响度或运动量切第一遍，参数稳定，适合放进脚本 | 口播粗剪的第一刀，细剪仍交给 AutoCut 或剪映 |
| P1 | **faster-whisper** | 9/10 | 8.5/10 | Python 转写接口明确，是字幕和按文字剪辑的上游 | 先出带时间码的文字，再决定用哪一个剪辑器 |
| P1 | **Revideo** | 9.5/10 | 9/10 | 服务端/批量渲染定位清楚，适合接入后端任务队列 | 做参数化短视频、批量广告、自动化运营素材 |
| P1 | **Manim** | 9.5/10 | 9/10 | Python API 明确，AI 很适合生成公式、图形和动画脚本 | 做数学、算法、知识科普类解释动画 |
| P1 | **FunClip** | 9/10 | 8.5/10 | ASR + 视频剪辑链路明确，适合接入本地模型和批量任务 | 做知识类/口播视频的自动粗剪与字幕生成 |
| P1 | **Video-subtitle-master** | 8.5/10 | 8/10 | Whisper 字幕与翻译场景明确，适合批量自动化 | 先做批量字幕生成、翻译、SRT/VTT 工作流 |
| P1 | **Video2X** | 8.5/10 | 8/10 | 画质增强任务天然适合队列化与参数调优 | 封装成批量超分、修复、补帧处理节点 |
| P1 | **MoviePy** | 9/10 | 8/10 | Python 脚本化合成简单直接，适合快速拼装 MVP | 做字幕、转场、图片序列、音视频合成原型 |
| P2 | **FaceFusion** | 8/10 | 7/10 | 推理流程可脚本化，但涉及肖像、版权与合规风险 | 仅在授权素材和内部测试场景中验证 |
| P2 | **Lottie/LottieFiles** | 8/10 | 8/10 | JSON 动效适合被 AI 修改颜色、文案、节奏和组合方式 | 用作片头、贴纸、品牌动效、模板组件 |

### 不优先做 AI Coding 深改的强产品

| 工具 | AI Coding 适配度 | 推荐指数 | 更适合的使用方式 |
|:---|:---:|:---:|:---|
| 剪映/CapCut | 4/10 | 9/10 | 图形界面直接给人用。要让 Agent 改本地草稿，用 capcut-cli 或 pyJianYingDraft，不要去改剪映本身 |
| Descript | 5/10 | 8.5/10 | 适合口播、播客、文本编辑视频，不适合深度源码改造 |
| Runway / Pika / 可灵 | 4/10 | 8/10 | 生成上游。模型本身仍不做源码级改造。README 已记录官方 MCP 或插件，Agent 按那些地址下单 |
| 即梦 AI | 4/10 | 7.5/10 | 生成上游，与剪映生态联动。短剧项目走即梦短剧工作室。本仓库没有它的官方 MCP 地址，不要自行编一个 |
| 海螺 / Vidu / Luma | 4/10 | 7.5/10 | 生成上游，按官网使用。这次没有写入未核对的 MCP 地址 |
| 小云雀 / 即梦短剧工作室 / LTX Studio / Google Flow / 可灵 Canvas / MiniMax Design | 4/10 | 7.5/10 | 闭源制片工作室，按官网使用。Google Flow 没有查到官方专用 API。小云雀的命令行见 Pippit CLI |
| Higgsfield | 5/10 | 7.5/10 | 有官方 MCP，地址见 Cinema Studio 行。Agent 按该地址下单，不改它的源码 |
| Toonflow-app | 8/10 | 8.5/10 | 开源，官方 README 写明支持 MCP 与 A2A。适合本地管剧本、分镜和角色。本仓库没有另记 MCP 地址 |
| Pippit CLI | 7.5/10 | 7/10 | 小云雀 / Pippit 的命令行和技能。要登录和积分。参数以当时的 `--help` 为准 |
| DaVinci Resolve | 5.5/10 | 8/10 | 专业后期与调色强，但 AI coding 改造门槛高 |

### AI Coding 选型优先级（程序化视频生成）

| 目标 | 第一选择 | 备选 | 原因 |
|:---|:---|:---|:---|
| 让 AI 直接写视频代码 | Remotion | Hyperframes | React/HTML 结构最容易被 AI 生成和迭代 |
| 做技术动画 | Motion Canvas | Manim | 动画语义强，镜头和时间控制清晰 |
| 做服务端批量生成 | Revideo | Remotion + 队列系统 | 更贴近后端自动化与批处理 |
| 做数学/算法解释视频 | Manim | Motion Canvas | Python 图形与公式表达稳定 |
| 做最终编码与交付 | FFmpeg | MoviePy | 工业级底层能力，适合封装为自动化节点 |
| 做设计动效资产 | LottieFiles | Rive | 更适合作为模板组件，而不是完整生成框架 |

---

## 按场景选择工具

| 场景 | 推荐工具组合 |
|:---|:---|
| **生活 Vlog 快速出片** | 剪映 AI（图文成片）+ AutoCut（精剪） |
| **短视频矩阵批量生产** | MoneyPrinterTurbo（生成）+ 二剪助手（混剪） |
| **知识类/口播内容** | Descript（文本剪辑）+ Video-subtitle-master（字幕） |
| **影视后期/画质修复** | DaVinci Resolve（剪辑调色）+ Video2X（画质增强） |
| **创意特效/换脸** | FaceFusion/Roop（换脸）。模板短片用 Hotel Lobby AI Trend 或 LobbyClip。出镜头走下方「生成上游」 |
| **React 开发者做数据视频/广告模板** | Remotion + FFmpeg + Lambda/队列渲染 |
| **技术动画、架构演示、算法讲解** | Motion Canvas 或 Manim Community |
| **服务端批量生成短视频** | Revideo / Remotion + 队列系统 + 对象存储 |
| **AI Agent 自动写视频页面并导出** | Hyperframes + LLM + HTML/CSS 模板库 |
| **电影级短剧（用提示词生成镜头）** | 先读 [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md)，按 [配方 C](docs/视频生产系统-v2.md#recipe-c) 衔接；完整电影 skill 先不装。要平台管整部剧，再打开「AI 制片工作室」 |
| **短剧从剧本做到成片** | 国内平台用小云雀或即梦短剧工作室；要开源本地部署用 Toonflow-app。单镜仍可用可灵、即梦、海螺、Vidu、Runway |
| **长视频切竖屏短视频** | Clips Kitty（本地转写）或 shortshort（上传）。只要响度候选、不上传，用 aiclip。直播回放可看 Marly，注意免费导出带水印 |
| **Agent 改剪映草稿** | capcut-cli；只要 Python 生成草稿用 pyJianYingDraft。精修仍回剪映 |
| **口播先去停顿再精剪** | auto-editor + AutoCut 或 FunClip + 剪映 |
| **营销素材模板化批量出片** | Creatomate / Shotstack / JSON2Video |

---

## 学习路径建议

### AI 剪辑提效路线

1. **入门阶段**：深度使用剪映 AI 功能，熟悉 AI 剪辑的基本范式
2. **进阶阶段**：尝试 AutoCut/FunClip，体验字幕驱动剪辑的工作流
3. **批量阶段**：探索 MoneyPrinterTurbo，理解自动化内容生产
4. **专业阶段**：学习 DaVinci Resolve + Video2X，掌握专业级后期流程
5. **定制阶段**：研究开源项目源码，根据需求二次开发

### 程序化视频生成路线

1. **入门阶段**：先试 Remotion，理解「React 组件 = 视频帧」的基本范式
2. **动画阶段**：尝试 Motion Canvas，学习时间轴、插值、镜头、文字和图形动画
3. **批量阶段**：用 JSON/CSV 数据驱动 Remotion 或 Revideo，生成一批参数化视频
4. **AI 阶段**：让 LLM 生成 Remotion/Hyperframes 模板，再人工校验视觉与渲染结果
5. **生产阶段**：接入队列、对象存储、FFmpeg 后处理、云渲染和失败重试

### 电影级短剧路线（生成镜头，不是剪已有素材）

这条路线写在 [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md) 里，不另起一套步骤。文档自己的阅读顺序是：

1. 先分清剪辑和生成，确认自己走四条路线里的哪一条
2. 吃透单镜提示词：资产锁、每镜重申、一次只选一种运镜
3. 按简化流程做：锁故事和定装，逐镜生成，单镜通过后再合成
4. 完整电影 skill（Hell Grind / CINEDANCE）先建立地图；文档写明现在先不装。小云雀一类平台已列入「AI 制片工作室」，初学仍不默认登录

---

## 目录结构

```
awesome-ai-video-editing/
├── README.md                                    # 本文件：工具条目。决策先看文首表格
├── docs/
│   ├── 视频生产系统-v2.md                        # v2.0 生产系统：工序、配方、Agent 层
│   └── AI电影短剧制作学习文档.md                  # 电影级短剧入门学习路径（v0.1，2026-11-07，正文未改）
├── demo/
│   ├── remotion/                                # Remotion 数据驱动视频示例 + 最小知识集学习手册
│   └── hyperframes/                             # Hyperframes：HTML 渲染视频示例 + 最小知识集学习手册
├── 相关性资源集/
│   ├── AI剪辑提效_全网高相关性项目清单.md        # 2025-01 名次快照；文末附 README 已有、未重排的条目
│   ├── 程序化视频生成_全网高相关性项目清单.md    # 2026-06-01 名次快照；文末附未重排的条目
│   ├── AI剪辑提效vs程序化视频生成.md            # 两条赛道的本质区别与选型对比
│   └── AI剪辑提效vs程序化视频生成.png           # 对比可视化图
```

---

## 快速开始

### 新手推荐路径

先用文首的决策表选定一条链。选的是「剪已有素材」时，再走下面四步：

```
第 1 步：熟悉现有工具
└── 深度使用剪映 AI 功能（图文成片、智能字幕）

第 2 步：听懂再剪
└── faster-whisper 或 WhisperX 转写，auto-editor 去掉长停顿

第 3 步：按文字精剪
└── AutoCut 或 FunClip

第 4 步：画质与交付
└── 需要时用 Video2X 或 DaVinci Resolve，导出用剪映或 FFmpeg
```

生成镜头走 [学习文档](docs/AI电影短剧制作学习文档.md)。代码生成走 [demo/remotion](demo/remotion/README.md)。

### 进阶探索

- **想做电影级短剧** → 阅读 [AI电影短剧制作学习文档](docs/AI电影短剧制作学习文档.md)
- **想跑仓库里的程序化示例** → [demo/remotion](demo/remotion/README.md)、[demo/hyperframes](demo/hyperframes/README.md)
- **想深入了解技术原理** → 查看开源项目的 GitHub 仓库
- **需要特定场景解决方案** → 查阅按场景选择工具表格
- **查工具清单的整理时间** → 旧名次表仍分别标注 2025 年 1 月和 2026 年 6 月 1 日，v2.0 没有重打这些名次。导航以文首决策表和 [视频生产系统 v2.0](docs/视频生产系统-v2.md) 为准
- **想让 AI 参与视频开发** → 查看 AI Coding 适配度章节

---

## 贡献指南

欢迎提交 PR 补充新工具、修正信息或分享使用心得！

**提交格式**：
```markdown
### 工具名称
- **链接**：
- **类型**：开源/在线/桌面/移动
- **核心能力**：一句话描述
- **适用场景**：
- **价格**：免费/付费/freemium
- **AI Coding 适配度**：X/10
- **推荐理由**：
```

---

## 免责声明

- 本清单基于公开信息整理，工具功能、价格可能随时变化，请以官方信息为准
- 部分 AI 工具涉及版权、隐私等问题，请遵守当地法律法规使用
- 开源工具使用需遵循各自许可证要求

---

## 联系与交流

- 发现遗漏的好工具？欢迎提交 Issue
- 有使用心得想分享？欢迎提交 PR
- 需要特定场景的建议？欢迎开 Discussion

---

*2026-12-30：链 B 新增「AI 制片工作室」和「生成上游」。补入小云雀、即梦短剧工作室、LTX Studio、Google Flow、可灵 Canvas、Higgsfield Cinema Studio、MiniMax Design、海螺、Vidu、Luma。Toonflow-app 从智能剪辑改到制片工作室。Runway、Pika、可灵、即梦、Magic Hour、MartLLM 从特效与合成改到生成上游。学习文档 v0.1 正文未改。*
*2026-12-28：补入 capcut-cli，并处理当时仍开放的工具投稿。收录前按官网或官方仓库核对；投稿里的分数和未核实说法没有照抄。*
*v2.0：2026-12-09。新增 [视频生产系统](docs/视频生产系统-v2.md)（决策、七段工序、四条配方、Agent 层），并补上理解层底座 faster-whisper、WhisperX、auto-editor。这三件的 Star 数是当日查阅 GitHub 页面的结果。旧名次表没有重打。学习文档 v0.1 正文未改。*
*上一索引：2026-11-22。全量验活外链，修正二剪助手、度加剪辑与万兴喵影链接，删除随心剪，并新增 NarratoAI、OpenCreator、short-video-factory、Toonflow-app、pyJianYingDraft、video-shotcraft、OpenMotion（Star 数为 2026-11-22 实测）。*
*整理者：AI 视频剪辑提效工具全景图谱项目*
