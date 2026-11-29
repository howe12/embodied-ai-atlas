请逐条解读下列条目，输出 JSON 数组，每条字段：
layer（层级，如“感知 · 定位”）、problem（根本问题）、idea（提出了什么）、innovation（相对谁改了什么假设）、knowledge（3 条知识点）、confidence（high/mid/low）、basis（依据，如“arXiv 摘要”）。
规则：只根据给定摘要，不编造；摘要不足则 confidence=low 并在 innovation 写“摘要未给出对比”。保留原 title/url/date。
条目：
