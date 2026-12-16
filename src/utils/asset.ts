/** 把 public 下的绝对路径转换为带部署 base 的路径；GitHub Pages 子路径部署时必需 */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}