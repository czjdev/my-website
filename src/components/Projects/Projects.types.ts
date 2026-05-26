export interface Project {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: 'alpha',
    name: 'Project Alpha',
    description: '一个基于 React 与 TypeScript 的现代化前端实验项目，专注于探索新的 UI 模式。',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'beta',
    name: 'Project Beta',
    description: '面向数据可视化的轻量库，提供声明式的 API 与可组合的图表元件。',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'gamma',
    name: 'Project Gamma',
    description: '一个全栈 SaaS 模板，集成了认证、计费与多租户能力的最小可用版本。',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'delta',
    name: 'Project Delta',
    description: '基于 Edge Runtime 的 API 网关与速率限制中间件，适合 Serverless 部署。',
    githubUrl: 'https://github.com/',
  },
];
