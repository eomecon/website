export interface Database {
  type: string;
  port: string;
  note: {
    zh: string;
    en: string;
  };
}

export interface Project {
  slug: string;
  name: string;
  description: {
    zh: string;
    en: string;
  };
  github: string;
  gitee?: string;
  gitcode?: string;
  /** 有独立文档站的项目，详情页会多一个「文档」入口 */
  docs?: string;
  tags: string[];
  // Detail sections. Only projects with content get them; the card grid and
  // the detail page read the same record.
  features?: {
    zh: string[];
    en: string[];
  };
  databases?: Database[];
  install?: string[];
  usage?: string;
}

export const projects: Project[] = [
  {
    slug: 'silphium',
    name: 'Silphium',
    description: {
      zh: '终端里的个人 agent：对话落进 SurrealDB，记忆与上下文都可检索、可回溯',
      en: 'A personal agent in your terminal: conversations land in SurrealDB, with searchable, traceable memory',
    },
    github: 'https://github.com/eomecon/silphium',
    gitee: 'https://gitee.com/eomecon/silphium',
    gitcode: 'https://gitcode.com/eomecon/silphium',
    docs: '/docs/silphium',
    tags: ['Agent', 'CLI', 'Go', 'SurrealDB'],
    features: {
      zh: [
        '记忆闭环：每轮抽候选，人工确认后入册；常驻条目每轮注入，其余按全文检索召回，每条可回溯到原始 turn',
        '整理与清理：/mem tidy 把近义候选合并成一条，默认只看不改；stale-suggest 列出长期没用过的',
        '上下文压缩：按 token 预算压，摘要按固定的八节结构写，切点不落在工具结果上，原文永远留在库里',
        '失败降级：摘要失败换主模型重试、写兜底摘要、退回按轮数截断，任何一档都不中断对话',
        '工具调用：模型派发 exec_task，由 heron 执行，派发时确认一次，拒绝理由回灌给模型',
        'TUI 主界面：inline 模式（bubbletea v2），输入框在顶部，状态行与流式尾巴在下方；/ 命令补全；输入法候选框跟光标走',
        '会话生命周期：--session 按 id 恢复、退出打印可复制的恢复命令、silphium sessions 列表、7 天未活动自动回收（导出原文 + 摘要 + 候选 + 正文占位）',
      ],
      en: [
        'Memory loop: each turn extracts candidates, a human confirms adoption; pinned entries join every prompt, the rest are recalled by full-text search, and every entry traces back to its original turn',
        'Tidy and prune: /mem tidy folds near-duplicate candidates into one (read-only by default); stale-suggest lists entries nobody uses',
        'Context compaction against a token budget, summaries in a fixed eight-section shape, cut points never inside a tool result, and the original words always kept in the database',
        'Graceful degradation: retry on the main model, a fallback summary, then turn-count truncation; no rung interrupts the conversation',
        'Tool calls: the model dispatches exec_task, heron executes it, confirmed once, and a refusal flows back to the model as the reason',
        'TUI: inline mode (bubbletea v2), input box on top, status line and stream tail below; / command completion; IME candidate window follows the cursor',
        'Session lifecycle: --session restores by id, exit prints a copyable resume command, silphium sessions lists them, 7-day idle sessions auto-recycled (export + summary + candidates + placeholder)',
      ],
    },
    install: [
      'curl -fsSL https://eomecon.com/silphium/install.sh | sh',
      'curl -fsSL https://eomecon.com/silphium/install.sh | sh -s -- --repo gitee',
      'curl -fsSL https://eomecon.com/silphium/install.sh | sh -s -- --repo gitcode',
    ],
    usage: `make db        # start SurrealDB, data in var/data/silphium.db
make schema    # apply schema/*.surql by number, idempotent
make build
./bin/silphium doctor
./bin/silphium chat`,
  },
  {
    slug: 'xylem',
    name: 'Xylem',
    description: {
      zh: '统一流量入口：Claude Code、Codex、OpenCode 接一个地址就能用上任意厂商的模型，协议自动转换',
      en: 'One local entry point: Claude Code, Codex or OpenCode connect to a single address and reach models from any vendor, protocols translated automatically',
    },
    github: 'https://github.com/eomecon/xylem',
    gitee: 'https://gitee.com/eomecon/xylem',
    gitcode: 'https://gitcode.com/eomecon/xylem',
    docs: '/docs/xylem',
    tags: ['AI', 'Gateway', 'Router', 'Protocol', 'Go'],
    features: {
      zh: [
        '一个本地端点接多家厂商，按模型名与冷却状态自动路由、失败即降级并打上 x_fallback 标记',
        '协议互转：OpenAI Chat、Anthropic Messages、OpenAI Responses 三个入口，请求与流式响应都转',
        '真流式转发：stream 请求代上游走 SSE 并逐块回传，首帧近实时',
        'Prompt 缓存（默认开）：Anthropic 的 cache_control 原样透传，网关也会自动打断点，统计分开缓存写入与命中',
        '死循环熔断（默认开）：同一会话重复同一个工具调用时直接拦下并提示换思路，不再把上游刷满',
        '执行轨迹沉淀（默认开）：每次成功或失败的修复记成轨迹，可按命令反查是哪次改动解决的',
        '知识库主动注入（默认开）：再遇到同类报错时自动注入沉淀的解法，Agent 不用从零试错',
        '一键接入 Agent：xylem tui 选 Agent 与模型并写入配置，未安装或可更新时按 Enter 直接装',
        '全局冷却与请求统计：某厂商失败即冷却，统计、改道与失败原因在 Web 控制台可见',
        '单二进制，网关与配置 CLI 同一个文件；安装脚本按地区自动选 GitHub / Gitee / GitCode 源',
      ],
      en: [
        'One local endpoint for many vendors; routes by model name and cooldown state, falls back on failure and tags the response with x_fallback',
        'Protocol translation across OpenAI Chat, Anthropic Messages and OpenAI Responses, for both requests and streamed responses',
        'True streaming: stream requests go upstream over SSE and are relayed chunk by chunk, near-real-time first token',
        'Prompt caching (on by default): Anthropic cache_control passes through untouched, the gateway places breakpoints itself, and stats separate cache writes from cache reads',
        'Loop breaker (on by default): a session repeating the same tool call gets a nudge instead of hammering the upstream',
        'Trajectory capture (on by default): every successful or failed fix is recorded, so you can ask which change solved a given command',
        'Knowledge injection (on by default): the next matching error gets the recorded fix injected into context instead of being debugged from zero',
        'One-command agent wiring: xylem tui picks the agent and model and writes the config; press Enter to install missing or outdated agents',
        'Global cooldown and request stats: a failing vendor is cooled down, and stats, reroutes and failure reasons show in the web console',
        'A single binary holding both the gateway and the setup CLI; the install script picks GitHub, Gitee or GitCode by region',
      ],
    },
    install: [
      'curl -fsSL https://eomecon.com/xylem/install.sh | sh',
      'curl -fsSL https://eomecon.com/xylem/install.sh | sh -s -- --repo gitee',
      'curl -fsSL https://eomecon.com/xylem/install.sh | sh -s -- --repo gitcode',
    ],
    usage: `xylem serve                                  # 启动网关，默认 127.0.0.1:10178
xylem tui                                    # 交互式：选 Agent 与模型，写入配置
xylem status                                 # 网关状态、可用模型、各 Agent 当前配置
xylem setup --agent codex --model auto       # 非交互写入`,
  },
  {
    slug: 'mink',
    name: 'Mink',
    description: {
      zh: '面向 agent 的数据库 CLI 与 Go 库：一条语句一个 JSON 对象，支持多种数据库与 SSH 跳板',
      en: 'Database CLI and Go library for agents: one statement, one JSON object, across several engines and through SSH tunnels',
    },
    github: 'https://github.com/eomecon/mink',
    gitee: 'https://gitee.com/eomecon/mink',
    gitcode: 'https://gitcode.com/eomecon/mink',
    docs: '/docs/mink',
    tags: ['Database', 'CLI', 'Go'],
    features: {
      zh: [
        '一次调用一条语句，输出只有一个 JSON 对象，退出码等于 success 字段',
        'SSH 跳板：多级 ProxyJump，证书校验名始终是数据源的真实主机名',
        '密码只从环境变量或加密凭据库来，绝不进命令行、日志或错误信息',
        '每类数据库的类型保真：宽整数、精确小数、无时区时间、嵌套结构都不走样',
        '内置 mink update，按出口地区自动从 GitHub、Gitee 或 GitCode 取新版',
      ],
      en: [
        'One statement per call, one JSON object on stdout, exit code equal to the success field',
        'SSH tunneling with multi-hop ProxyJump; certificate verification always uses the real host name',
        'Passwords come only from an environment variable or the encrypted credential store, never from a flag, log or error message',
        'Type fidelity per engine: wide integers, exact decimals, zone-less timestamps and nested structures survive intact',
        'Built-in mink update picks GitHub, Gitee or GitCode by egress region',
      ],
    },
    databases: [
      { type: 'sqlite', port: '—', note: { zh: '文件数据库', en: 'File database' } },
      { type: 'mysql', port: '3306', note: { zh: 'MySQL 协议，服务 MariaDB、TiDB、Databend 等', en: 'MySQL protocol: MariaDB, TiDB, Databend and more' } },
      { type: 'postgres', port: '5432', note: { zh: 'PostgreSQL 协议，服务 CockroachDB、TimescaleDB、Redshift 等', en: 'PostgreSQL protocol: CockroachDB, TimescaleDB, Redshift and more' } },
      { type: 'clickhouse', port: '9000', note: { zh: 'Native 协议，可切 HTTP', en: 'Native protocol, switchable to HTTP' } },
      { type: 'surrealdb', port: '8000', note: { zh: 'HTTP /sql 端点，SurrealQL', en: 'HTTP /sql endpoint, SurrealQL' } },
      { type: 'mssql', port: '1433', note: { zh: 'TDS 协议，含 Azure SQL', en: 'TDS protocol, Azure SQL included' } },
      { type: 'trino', port: '8080', note: { zh: 'HTTP 客户端协议，catalog/schema', en: 'HTTP client protocol, catalog/schema' } },
      { type: 'redis', port: '6379', note: { zh: 'Redis 命令协议，按命令取结果', en: 'Redis command protocol, results shaped per command' } },
    ],
    install: [
      'curl -fsSL https://eomecon.com/mink/install.sh | sh',
      'curl -fsSL https://eomecon.com/mink/install.sh | sh -s -- --repo gitee',
      'curl -fsSL https://eomecon.com/mink/install.sh | sh -s -- --repo gitcode',
    ],
    usage: `mink datasource add --name app --type postgres --host db.internal --username app --password-env APP_DB_PASSWORD
mink datasource test --name app
mink sql execute --datasource app --command "select id, email from users limit 5"`,
  },
  {
    slug: 'heron',
    name: 'Heron',
    description: {
      zh: '每轮一条 bash 命令的编码 agent：CLI 与 Go 库双入口，附 SWE-bench 批量跑分',
      en: 'A coding agent that sends one bash command per turn: CLI and Go library, with SWE-bench batch runs',
    },
    github: 'https://github.com/eomecon/heron',
    gitee: 'https://gitee.com/eomecon/heron',
    gitcode: 'https://gitcode.com/eomecon/heron',
    docs: '/docs/heron',
    tags: ['Agent', 'Coding Agent', 'SWE-bench', 'Go'],
    features: {
      zh: [
        '一个 bash 工具、一个循环：模型每轮发一条命令，执行后的输出原样回灌，直到提交或达到上限',
        '三种动作协议（toolcall / text / responses）与两种传输，共用同一套限额、观察截断和轨迹格式',
        '轨迹按 mini-swe-agent-1.1 落盘，上游 inspector 可直接打开',
        '可作 Go 库：heron.Run 一次调用跑完整个循环，实现 Client 接口即可接管模型调用',
        'SWE-bench 批量跑分：一实例一 docker 容器，preds.json 累加写、可断点续跑',
        '三档限额：步数、花费（USD）、实际耗时；confirm 模式逐条命令确认',
      ],
      en: [
        'One bash tool, one loop: the model sends a command per turn and gets the raw output back until it submits or hits a limit',
        'Three action protocols (toolcall / text / responses) and two transports, sharing one set of limits, observation truncation and trajectory format',
        'Trajectories land in mini-swe-agent-1.1, openable by the upstream inspector',
        'Also a Go library: heron.Run wraps the whole loop, and implementing the Client interface takes over model calls',
        'SWE-bench batch runs: one docker container per instance, preds.json appended so interrupted runs resume',
        'Three limits (steps, spend in USD, wall clock); confirm mode approves command by command',
      ],
    },
    install: [
      'go install github.com/eomecon/heron/cmd/heron@latest',
      'go get github.com/eomecon/heron',
    ],
    usage: `export DEEPSEEK_API_KEY=...
heron -c config/mini.yaml "修复 pkg/parser 里失败的测试"
heron bench -c config/swebench.yaml -subset lite -slice 0:5 -env docker -w 2 -out runs/lite`,
  },
];
