export interface Database {
  type: string;
  port: string;
  note: {
    zh: string;
    en: string;
  };
}

export interface StorySection {
  eyebrow: string;
  h2: string;
  lead: string;
  bullets: string[];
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
  /** 成对的观点：一句标题 + 一句说明（落地页卡片） */
  points?: {
    zh: { t: string; d?: string }[];
    en: { t: string; d?: string }[];
  };
  /** 单句特性，没有标题/说明之分时用 */
  features?: {
    zh: string[];
    en: string[];
  };
  /** 落地页的一屏一个观点：eyebrow + 一句主张 + 一段说明 + 要点 */
  story?: {
    zh: StorySection[];
    en: StorySection[];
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
        '跨平台：Linux / macOS / Windows；Windows 支持 PowerShell irm 一键安装、服务管理、SurrealDB 自动安装与 silphium update',
      ],
      en: [
        'Memory loop: each turn extracts candidates, a human confirms adoption; pinned entries join every prompt, the rest are recalled by full-text search, and every entry traces back to its original turn',
        'Tidy and prune: /mem tidy folds near-duplicate candidates into one (read-only by default); stale-suggest lists entries nobody uses',
        'Context compaction against a token budget, summaries in a fixed eight-section shape, cut points never inside a tool result, and the original words always kept in the database',
        'Graceful degradation: retry on the main model, a fallback summary, then turn-count truncation; no rung interrupts the conversation',
        'Tool calls: the model dispatches exec_task, heron executes it, confirmed once, and a refusal flows back to the model as the reason',
        'TUI: inline mode (bubbletea v2), input box on top, status line and stream tail below; / command completion; IME candidate window follows the cursor',
        'Session lifecycle: --session restores by id, exit prints a copyable resume command, silphium sessions lists them, 7-day idle sessions auto-recycled (export + summary + candidates + placeholder)',
        'Cross-platform: Linux / macOS / Windows; on Windows, install with one PowerShell irm command, with service management, automatic SurrealDB install and silphium update supported',
      ],
    },
    install: [
      'curl -fsSL https://eomecon.com/silphium/install.sh | sh',
      'irm https://eomecon.com/silphium/install.ps1 | iex',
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
      zh: 'agent 的最后一公里',
      en: 'The last mile for your agents',
    },
    github: 'https://github.com/eomecon/xylem',
    gitee: 'https://gitee.com/eomecon/xylem',
    gitcode: 'https://gitcode.com/eomecon/xylem',
    docs: '/docs/xylem',
    tags: ['AI', 'Gateway', 'Router', 'Protocol', 'Go'],
    points: {
      zh: [
        { t: '密钥收成一处', d: '轮换改一处，接上的 agent 一起生效' },
        { t: '切换只改一个地方', d: '客户端只认 127.0.0.1:10178，换厂商改 gateway 这边就行' },
        { t: '配置写一次', d: 'xylem tui 选 agent、选模型，写前备份，改坏能还原' },
        { t: '三个入口互转', d: 'OpenAI Chat、Anthropic Messages、OpenAI Responses，请求与流式响应都转' },
        { t: '真流式转发', d: 'stream 请求代上游走 SSE 并逐块回传，首帧近实时' },
        { t: 'Prompt 缓存', d: 'Anthropic cache_control 原样透传，统计分开缓存写入与命中' },
        { t: '死循环熔断', d: '同一会话重复同一个工具调用时直接拦下并提示换思路' },
        { t: '执行轨迹沉淀', d: '成功或失败的修复记成轨迹，再遇到同类报错自动注入解法' },
        { t: '模型信息同步', d: '从模型表同步，新模型通常不用改代码、不用重打包' },
      ],
      en: [
        { t: 'Keys in one place', d: 'Rotate a key once, every agent picks it up' },
        { t: 'Switch vendors in one place', d: 'Clients only know 127.0.0.1:10178, changing vendors is a gateway-side edit' },
        { t: 'Config written once', d: 'xylem tui picks the agent and model, backs up first, restores if broken' },
        { t: 'Three entrypoints, one internal structure', d: 'OpenAI Chat, Anthropic Messages, OpenAI Responses — requests and streamed responses alike' },
        { t: 'True streaming', d: 'Stream requests go upstream over SSE and relay chunk by chunk, near-real-time first token' },
        { t: 'Prompt caching', d: 'Anthropic cache_control passes through, stats separate cache writes from reads' },
        { t: 'Loop breaker', d: 'A session repeating the same tool call gets stopped with a nudge' },
        { t: 'Trajectory capture', d: 'Every fix is recorded, the next matching error gets that fix injected' },
        { t: 'Model metadata syncs', d: 'From the model table, new models usually need no code change and no rebuild' },
      ],
    },
    story: {
      zh: [
        {
          eyebrow: '一个地址',
          h2: '多 Agent、多厂商，只配一个地址',
          lead: 'Claude Code、Codex CLI、OpenCode、Hermes 都指向 127.0.0.1:10178；OpenAI、Anthropic 和任意中转站排在网关后面，客户端一行都不用改。',
          bullets: [
            '多 Agent：一个 base URL，接几个客户端都行，各走各的会话',
            '多厂商：按顺序尝试，某家限流或报错就在同一次请求里换下一家',
            '配置一次：xylem tui 写入各 Agent 的配置，写前备份，改坏能还原',
          ],
        },
        {
          eyebrow: '厂商与密钥',
          h2: '密钥收一处，换厂商改一行',
          lead: 'OpenAI、Anthropic、任意中转站的 key 都存在网关里，厂商从上到下依次尝试。密钥不进客户端，也不进命令行和日志。',
          bullets: [
            '轮换一次，接上的 Agent 一起生效',
            '某家限流或报错，同一次请求内换下一家',
            'xylem tui 选 Agent 与模型，写前备份，改坏能还原',
          ],
        },
        {
          eyebrow: '稳定与省钱',
          h2: '流式、缓存、熔断都在网关里做',
          lead: 'stream 请求代上游走 SSE 并逐块回传；Anthropic 的 cache_control 原样透传，统计把缓存写入与命中分开记。',
          bullets: [
            '首帧近实时，客户端拿到的是逐块增量',
            '缓存命中单独计数，账单看得懂',
            '同一会话重复同一个工具调用，直接拦下并提示换思路',
          ],
        },
        {
          eyebrow: '可观测',
          h2: '每条请求落到哪、多快，都看得见',
          lead: '控制台记下客户端要的模型、网关实际选的厂商与模型、结果与耗时；修过的问题还会沉淀成轨迹，下次同类报错直接注入解法。',
          bullets: [
            '按客户端、意图、模型拆开看',
            '成功或失败的修复记成轨迹，遇到同类错误自动带出解法',
            '模型表同步，新模型通常不用改代码、不用重打包',
          ],
        },
      ],
      en: [
        {
          eyebrow: 'One address',
          h2: 'Many agents, many vendors, one address',
          lead: 'Claude Code, Codex CLI, OpenCode and Hermes all point at 127.0.0.1:10178; OpenAI, Anthropic and any relay sit behind the gateway, and no client changes a line.',
          bullets: [
            'Many agents: one base URL, as many clients as you like, each with its own session',
            'Many vendors: tried in order; a rate-limited or failing one yields on the same request',
            'Configured once: xylem tui writes each agent’s config, backs up first, restores if broken',
          ],
        },
        {
          eyebrow: 'Vendors and keys',
          h2: 'Keys in one place, one line to switch',
          lead: 'Keys for OpenAI, Anthropic or any relay live in the gateway and are tried top to bottom. They never reach the client, the command line or a log.',
          bullets: [
            'Rotate a key once, every connected agent picks it up',
            'A rate-limited or failing vendor yields to the next on the same request',
            'xylem tui picks the agent and model, backs up first, restores if broken',
          ],
        },
        {
          eyebrow: 'Steady and cheap',
          h2: 'Streaming, caching and the loop breaker live in the gateway',
          lead: 'Stream requests go upstream over SSE and return chunk by chunk; Anthropic cache_control passes through, and stats keep cache writes apart from reads.',
          bullets: [
            'Near-real-time first token, deltas as the client expects',
            'Cache hits counted on their own, so the bill makes sense',
            'A session repeating one tool call gets stopped with a nudge',
          ],
        },
        {
          eyebrow: 'Observability',
          h2: 'Every request shows where it landed and how fast',
          lead: 'The console records the model the client asked for, the vendor and model the gateway chose, the result and the time it took. Fixes become trajectories that return with the next matching error.',
          bullets: [
            'Split by client, intent and model',
            'Successful or failed fixes recorded; a matching error carries the fix',
            'Model table syncs, new models usually need no code change or rebuild',
          ],
        },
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
