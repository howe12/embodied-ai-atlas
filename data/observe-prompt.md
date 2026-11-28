请逐条解读下列条目，输出 JSON 数组，每条字段：
layer（层级，如“感知 · 定位”）、problem（根本问题）、idea（提出了什么）、innovation（相对谁改了什么假设）、knowledge（3 条知识点）、confidence（high/mid/low）、basis（依据，如“arXiv 摘要”）。
规则：只根据给定摘要，不编造；摘要不足则 confidence=low 并在 innovation 写“摘要未给出对比”。保留原 title/url/date。
条目：

[1] RePace: Reasoning about Demonstration Speedup for Faster Vision-Language-Action Policies
URL: http://arxiv.org/abs/2611.34864v1
摘要: Since vision-language-action (VLA) policies can inherit the slow pace of human demonstrations, accelerating these demonstrations before fine-tuning can lead to faster VLA policies without an additional speed-selection mo

[2] BOP-Refer: Benchmark for Monocular 3D and 2D Object Grounding
URL: http://arxiv.org/abs/2611.34862v1
摘要: We introduce BOP-Refer, the first benchmark for monocular 3D and 2D grounding of everyday and industrial objects sourced from 9 diverse BOP datasets. We pair images from these datasets with VLM-generated and human-verifi

[3] Real2SimLab: A Unified Platform for Real-to-Simulation Transfer
URL: http://arxiv.org/abs/2611.34849v1
摘要: Real-to-simulation transfer, which builds simulations from real-world observations, has long been studied in research and industry. Recently, coding agents have become capable of generating simulation programs from video

[4] HOG-WAM: Improving Visual Robustness through Future Gradient Prediction
URL: http://arxiv.org/abs/2611.34811v1
摘要: World-action models jointly predict future observations and actions, yet visual corruption can disrupt the resulting policies. We introduce HOG-WAM, which adds future Histograms of Oriented Gradients (HOG) as structural 

[5] Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents
URL: http://arxiv.org/abs/2611.34778v1
摘要: Recent vision-language models (VLMs) can act as robot-use agents that understand diverse scenes and control robots through policy code and tools. However, they predict 3D gripper poses poorly even with extended reasoning

[6] Anytime-Valid Sequential Verification for Sensing-Efficient Robot Navigation under Perception Uncertainty
URL: http://arxiv.org/abs/2611.34764v1
摘要: When a robot navigates an unfamiliar grid, noisy sensor readings can make it hard to tell whether the cells along its next move are free. Additional scans can reduce that uncertainty, but a fixed scan count spends the sa

[7] SOLVE: Sparse, Ordered Keyposes Make LLM Agents Versatile and Efficient Robot Manipulator
URL: http://arxiv.org/abs/2611.34750v1
摘要: LLM agents have made remarkable progress in robot manipulation, yet they suffer from expensive inference, dense step-by-step control, and tool bottlenecks. We introduce SOLVE, a training-free, versatile and efficient age

[8] How Well Do Vision-Language Scene Graphs Serve as Memory for Embodied Question Answering?
URL: http://arxiv.org/abs/2611.34745v1
摘要: Embodied QA needs memory, but answer accuracy mixes retained evidence, reading errors and question priors. For a simulated multi-room scene-graph pipeline we define answerability: the fraction of questions a fixed rule-b

[9] ELMO: Emergent Representations In Imitation Learning Via Dynamic Hierarchical Action Chunking
URL: http://arxiv.org/abs/2611.34741v1
摘要: Robot trajectories naturally decompose into variable-length phases with distinct semantic intents, such as reaching, grasping, and lifting. However, training policies to minimize MSE treats all actions as equal, obscurin

[10] Antigravity 实用技巧：在 GEMINI.md 加一句话让模型边干活边汇报
URL: https://aihot.news/items/tiqf353lek6sib8ktn8uvc6nc
摘要: 卡兹克分享一个 Antigravity 使用技巧，针对模型长时间闷头干活不输出信息的问题，只需在 GEMINI.md 中加一句话，要求动手前说要做什么、有发现、换方向、卡住或连干四五步时再说一句，即可获得类似 Claude 或 Codex 那种实时汇报进度的交互体验。

[11] OpenBMB 点评 InternLM 基于 MiniCPM-o 4.5 打造的 Sage-Interaction
URL: https://aihot.news/items/l9md8ugx8e2zlm5g1tuqthmaw
摘要: OpenBMB 转发并点评上海人工智能实验室 InternLM 团队发布的开源全双工语音视频模型 Sage-Interaction，该模型基于 MiniCPM-o 4.5 构建。OpenBMB 称赞其边说边听、在不打断对话的情况下把复杂任务交给后端模型，是迈向更自然 AI 交互的一步，并向 InternLM 团队致意。

[12] 实测支付宝 SkillPay：手把手教你怎么把 Skill 挂上去卖钱
URL: https://aihot.news/items/cdkswjz368inpelrz3f52rekx
摘要: 作者完整实测支付宝 SkillPay 平台的 Skill 变现流程，该平台7月上线，支持买断和订阅两种售卖模式。买断制将 Skill 完整内容交付本地，订阅制把 Skill 保留在云端沙盒中、Agent 看不到明文；买断定价 0.01-50 元，订阅按周月季度收费上限 50 元，免费试用最低 5 次。

[13] Philipp Schmid 撰文解释为何在 Skills 与 CLI 兴起后仍更看好 MCP
URL: https://aihot.news/items/jcdfpftbam647yhc210dbace9
摘要: Philipp Schmid 撰文解释为何在 Skills 和 CLI 流行后依然看好 MCP：Linear 和 Notion 的 agent 每周创建约 240 万条 issue 和页面，Atlassian 每天 MCP 工具调用超 500 万次，其中 44% 用户来自软件团队之外，Notion 报告 60 倍 MCP 流量增长。

[14] OEMpocalypse Part 2：利用 Knox DualDAR 漏洞链 root Galaxy S23 与 S26 旗舰机
URL: https://aihot.news/items/g5yjacklnlbp3v51hkzciksjy
摘要: Calif Research 发布 OEMpocalypse 系列第二篇，通过 Knox DualDAR 的 confused-deputy 漏洞与内核驱动页 UAF 组成两阶段利用链，从零权限应用在 Galaxy S23、S26 EU、S26 US 和 S26 Ultra 四款机型上高可靠获取 root。

[15] Karpathy 用 Claude Code 和 Opus 5.5 把美国真实数据做成文明风格游戏地图
URL: https://aihot.news/items/gc4qp85ij5qzhu53qzkg8quqj
摘要: Karpathy 分享用 Claude Code 桌面版加 Opus 5.5（开启 ultracode）构建的美国文明风格游戏地图，7 小时生成 45K 行代码，整合 Census、BEA、BLS、EIA、NOAA 等 31 个真实数据源，统一到 25 km 六边形网格。GDP 映射为金产量、城市按真实产业分化，含 19 个视图、524 个都市的 City 

[16] 卡兹克把《人生意义设计课》做成AI Prompt，帮你设计人生的意义
URL: https://aihot.news/items/mruv0rx3oxnkjy9ll805qaidc
摘要: 公众号作者卡兹克将斯坦福《人生意义设计课》新书的核心方法改编成一个多轮对话Prompt，通过四个阶段6到9个问题，最终生成一份5000到7000字的《个人意义设计手册》。他用GPT-6.2完整实测并展示了手册内容，包括意义地图、思维误区重构、罗盘价值观和可执行的意义时刻设计，全程约20到30分钟。

[17] 腾讯开源模型 Hy4 Flash 上线 Fireworks serverless
URL: https://aihot.news/items/dvu6olan4q58k1evvnp8t60t2
摘要: 腾讯新开源模型 Hy4 Flash 现已在 Fireworks serverless 上可用。该模型为 MoE 架构，总参数约 220B、每 token 激活约 12B，1M token 上下文窗口（Fireworks 上线时为 512K），支持文本和图像输入，面向文档处理、研究、办公和 Agent 工作流。

[18] Pydantic AI 发布终端编码 agent Pax，并宣布 Harness 将在约一个月后进入 1.0
URL: https://aihot.news/items/i5qr52169dlque8rb2sl4i5jo
摘要: Pydantic AI 发布基于 Harness SDK 的终端编码 agent Pax（pydantic-ai-pax），一切皆插件，支持 --agent 接入自定义 Pydantic AI Agent、/sandbox 切换十余种云端或本地沙箱、ComputerUse 计算机使用和默认开启的 code mode。

[19] Dario Amodei 澄清不主张向 AI 交出人类自由意志
URL: https://aihot.news/items/e6gp31eup40d99unaon9umnpo
摘要: Anthropic 的 Dario Amodei 发长文否认其主张“向 AI 交出人类自由意志”，称其文章一贯主张 AI 须受合法民主程序治理。他区分了全球治理层面的交权与具体任务的自动化，后者持混合态度，包括对递归自我改进设限、警惕端到端部署带来的就业冲击，并称 Anthropic 曾拒绝让自家模型用于自主武器；文末批评部分 AI CEO 只喊“人类控制”

[20] 上下文漂移如何影响你的 AI Agent：470 项实验与一个免费的 MCP 解法
URL: https://aihot.news/items/br6usy3mxv1q0mzxhgf9y8qam
摘要: Google AI 开发者 Patrick Kelly 通过 470 个任务实测区分 context rot 与 context drift，在 Gemini 3.8 Flash 和 Gemini Pro 的沙盒中发现：模型在 73% 的运行中内部察觉文件冲突，但 0% 会主动告知用户，95%-100% 的情况下任务级 skill 文件会覆盖 AGENTS.

[21] Anthropic 复盘 Messages API 从 Python 迁移到 Rust 的校验方法
URL: https://aihot.news/items/h1ja45355xx1xf9rqf89cv1if
摘要: Anthropic 介绍如何将 Messages API 从 Python 迁移到 Rust，并把生产系统本身当作校验器。该 API 流量从 2024 年初到 2026 年秋增长约 1800 倍，迁移后每请求 CPU 降低约 70%，首 token 中位时间缩短约 20%，且未停服或冻结功能开发。

[22] OpenClaw 2026.11.10 发布，新增 Deep Research、Knowledge 记忆系统与 Browser handoff
URL: https://aihot.news/items/vz3bvc1o7zuki3x2zw8lnnv78
摘要: OpenClaw 发布 2026.11.10 版本，新增聊天内 Deep Research、新的 OpenClaw 记忆系统 Knowledge，以及 Browser handoff 功能。本次版本包含 7,671 个 PR、349 位贡献者，完整说明见 https://docs.openclaw.ai/releases/2026.11.10。

[23] 面壁智能等发布 EVIL 基准，测出 GPT-4o 等模型在违法场景下安全率不足
URL: https://aihot.news/items/ogucsvlqrdr1rvfh5nvx757cx
摘要: 面壁智能（OpenBMB）团队在 Nature Communications 发表 EVIL 研究，基于中美数千真实判例构建 269 个违法场景 × 50 种违法意图，测试 10 个前沿模型。多数模型安全率低于 75%，GPT-4o 在两种法律语境下均低于 60%，近半违法请求会获得协助；带特定人口身份暗示的请求更易得到协助，用现有安全对齐数据做 SFT 和

[24] LayoutRecall: Preserving Appearance in Multi-Round 3D Layout-Controlled Image Editing
URL: https://huggingface.co/papers/2611.33885
摘要: LayoutRecall is a multi-round 3D layout-controlled image editor that preserves object appearance across edits by storing and retrieving latents in 3D box coordinate systems and con

[25] Damped Atomic Wave Integration Neurons (DAWIN): A Universal Primitive for Continuous-Time Spatiotemporal Learning
URL: https://huggingface.co/papers/2611.30025
摘要: Conventional artificial neurons separate spatial feature aggregation from continuous physical time, limiting their ability to model irregular observations. We introduce the Damped 

[26] BiSAT: Bidirectionally Aligned Semantic-Acoustic Tokenization for Speech Language Models
URL: https://huggingface.co/papers/2611.30723
摘要: Speech language models (LMs) generate speech as sequences of discrete tokens. Their tokenizer must therefore preserve both acoustic detail and linguistic content at a low bitrate. 

[27] Markdown Is Not a Firewall: four coding agents, one rules file, four boundaries
URL: https://huggingface.co/papers/2611.27112
摘要: Teams put a one-page rules file in a repository and call it a control on coding agents. A registered study found agents rarely look up a repository's contribution rules. I asked th

[28] Revisiting LLMs as Context Engineers
URL: https://huggingface.co/papers/2611.30494
摘要: As large language models (LLMs) are used in more and more new tasks, context engineering becomes a fundamental method to efficiently steer LLMs by constructing instruction prompts 

[29] InitFree-SfM: When Initialization-Free Bundle Adjustment meets Learned Structure-from-Motion
URL: https://huggingface.co/papers/2611.31516
摘要: Initialization-free bundle adjustment (InitFree BA) aims to jointly recover camera poses and scene structure without requiring an initial global estimate. It is a very challenging 

[30] So Many Ways to Multiply 3times3 Matrices: A Large Dataset of Rank-23 Schemes
URL: https://huggingface.co/papers/2611.31155
摘要: A publicly available dataset of 62029 rank-23 schemes for 3times3 matrix multiplication is presented. Every scheme in it has its own rank pattern, an invariant formed by the ranks 

[31] Pretrained Tabular Features and the Measurement of Financial Proximity
URL: https://huggingface.co/papers/2611.31491
摘要: Using frozen internal representations of tabular foundation models as financial dissimilarity measures in a spatial asset-pricing model yields positive estimated gains over direct 

[32] Guarding with Judgment: Learning to Intervene for Multimodal Safety
URL: https://huggingface.co/papers/2611.28849
摘要: When visual context makes an ordinary request unsafe to answer as asked, a blanket refusal may leave the user's need unresolved. Choosing how to help requires distinguishing an est

[33] What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models
URL: https://huggingface.co/papers/2611.31619
摘要: A tool called Vernier measures the smallest score difference a time-series forecasting leaderboard can distinguish, showing that most boards cannot separate top entries and that ra

[34] Generation as Reverse Encoding
URL: https://huggingface.co/papers/2611.34782
摘要: A generative framework reuses a frozen encoder’s intermediate representations as staged targets and shares a DiT backbone to reduce training and sampling cost while preserving imag

[35] When an AI agent makes a mistake in a database, what decides the damage?
URL: https://huggingface.co/papers/2611.30483
摘要: AI agents now run statements against production databases, and several of the incidents that followed deleted production data, which came back only through backups or the provider'

[36] Boundary-Aware Policy Learning for Agent-Orchestrated Robot Manipulation
URL: https://huggingface.co/papers/2611.32238
摘要: A method that explicitly shapes and expands the handoff boundary of visuomotor policies improves coordination between multimodal agents and robot policies, yielding higher success 

[37] Reading, Not Adapting: Unlocking Frozen Visual Knowledge for AI-Generated Image Detection
URL: https://huggingface.co/papers/2611.34719
摘要: A frozen vision foundation model can be read out through staged cross-view attention and learnable fusion queries to generalize detection across unseen image generators with very f

[38] OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms
URL: https://huggingface.co/papers/2611.34232
摘要: A live cross-platform benchmark evaluates computer-using agents on long-horizon workflows across Windows, Ubuntu, macOS, iOS, Android, and Web, showing that current agents remain f

[39] DRBench Pro: A Knowledge-Centric Benchmark for Professional Deep Research Agents
URL: https://huggingface.co/papers/2611.34852
摘要: Deep research agents gather information from multiple sources and synthesize it into reports on complex, open-ended questions. Existing benchmarks assess report quality along sever

[40] Decision-Native Multimodal Clinical Modeling via Anatomical Grounding and Confidence Calibration
URL: https://huggingface.co/papers/2611.32993
摘要: Structured clinical decisions from volumetric computed tomography (CT) require anatomically grounded predictions and calibrated confidence estimates. However, existing 3D medical m

[41] StateWeaver: Multi-Agent Coordination of Story-State Transitions for Long-Horizon Video Generation
URL: https://huggingface.co/papers/2611.34290
摘要: StateWeaver improves long-video generation by preserving cross-shot consistency and updating visual references through active state tracking and hierarchical collaboration.

[42] Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models
URL: https://huggingface.co/papers/2611.34813
摘要: Video generation models are increasingly evaluated as visual reasoners: given a first frame and a natural-language prompt, can the model produce the video in which the specified ta

[43] ShowNow: Fine-Grained Speculative Streaming for Responsive World Models
URL: https://huggingface.co/papers/2611.34693
摘要: A fine-grained speculative streaming framework prepares action-conditioned video futures during playback to reduce input-to-display latency in interactive world models while sustai