请逐条解读下列条目，输出 JSON 数组，每条字段：
layer（层级，如“感知 · 定位”）、problem（根本问题）、idea（提出了什么）、innovation（相对谁改了什么假设）、knowledge（3 条知识点）、confidence（high/mid/low）、basis（依据，如“arXiv 摘要”）。
规则：只根据给定摘要，不编造；摘要不足则 confidence=low 并在 innovation 写“摘要未给出对比”。保留原 title/url/date。
条目：

[1] Why Your AI Release Notes Hallucinate: The "Why vs What" Problem in Git History
URL: https://dev.to/necoz/why-your-ai-release-notes-hallucinate-the-why-vs-what-problem-in-git-history-5ch0
摘要: Passing raw git diffs to LLMs produces plausible but hallucinated changelogs. Here is why extracting the real "why" requires linked issues and counterfactual evals.

[2] Stop AI Agents Acting on Bluffs? A Strands Decider 2B Tool Gate Test
URL: https://dev.to/aws-builders/stop-ai-agents-acting-on-bluffs-a-strands-decider-2b-tool-gate-test-5004
摘要: I tested Strands Decider 2B as an AI agent tool gate on 16 refund cases against Nova Pro as a judge: accuracy, thresholds, injection, latency, cost.

[3] Zero Repeat Regressions: The Golden Metric & The Future of Agentic Trust
URL: https://dev.to/gde/zero-repeat-regressions-the-golden-metric-the-future-of-agentic-trust-4857
摘要: Why we don't code by majority vote, opening our 375-ticket empirical ledger (including what broke), Barry Boehm's $1 : $500 : $25,000 token defect curve, the 4-Layer Verification S

[4] Can Your Agent Review Your Cloud Architecture?
URL: https://dev.to/aws/can-your-agent-review-your-cloud-architecture-4coh
摘要: A Well-Architected review used to be a multi-day effort when I was a solutions architect. The Agent Toolkit for AWS ships a real Well-Architected skill that reads your code, pulls 

[5] 9/UX: a Macintosh-inspired desktop for 9front
URL: https://progrium.github.io/9ux/
摘要: I have written a story about this on the Register, but of course I can't post that here.

I think this is a quite astonishing effort and could make 9front _considerably_ more usa