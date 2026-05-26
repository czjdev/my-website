export interface NavLink {
  label: string;
  href: string;
}

export const brandText = 'CZJ';

export const navLinks: NavLink[] = [
  { label: '首页', href: '#home' },
  { label: '关于', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
];
