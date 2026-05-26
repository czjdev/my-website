export interface AboutContent {
  heading: string;
  initial: string;
  paragraphs: [string, string, string];
  brandText: string;
}

export const aboutContent: AboutContent = {
  heading: '关于我',
  initial: 'C',
  paragraphs: [
    '我是 CZJ，一名全栈开发者，长期专注于 Web 前端与开发者工具方向。在工作之外，我也持续探索如何把好的产品体验和工程实践结合起来。',
    '技术上，我比较关注 React 生态、TypeScript、设计系统与现代浏览器能力的演进；同时也在做一些关于本地优先（local-first）与 AI 辅助开发的实验。',
    '我相信"少即是多"，喜欢有克制感的产品和审美。这个站点既是我作品的展示，也是个人风格的延伸 —— 慢一点、稳一点、做得更好一点。',
  ],
  brandText: '赋范空间',
};
