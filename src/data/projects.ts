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
    slug: 'xylem-gateway',
    name: 'Xylem Gateway',
    description: {
      zh: 'AI CLI 接入层，统一多模型厂商到本地端点，支持协议转换与智能路由',
      en: 'AI CLI gateway that unifies multiple LLM vendors to a local endpoint with protocol conversion and smart routing',
    },
    github: 'https://github.com/eomecon/xylem-gateway',
    tags: ['AI', 'Gateway', 'XGo'],
  },
  {
    slug: 'mink',
    name: 'Mink',
    description: {
      zh: '面向 Agent 的轻量数据库 CLI 与 Go 库，支持多种数据库和 SSH 跳板',
      en: 'Lightweight database CLI and Go library for agents, supporting multiple databases and SSH tunneling',
    },
    github: 'https://github.com/eomecon/mink',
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
];
