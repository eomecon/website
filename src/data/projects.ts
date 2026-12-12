export interface Project {
  slug: string;
  name: string;
  description: {
    zh: string;
    en: string;
  };
  github: string;
  tags: string[];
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
  },
];
