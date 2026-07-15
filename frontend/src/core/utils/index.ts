// ========== 通用工具函数 ==========

/** 条件拼接 class */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** 格式化数字 */
export function formatNumber(num: number): string {
  if (num >= 100000000) return (num / 100000000).toFixed(1) + '亿';
  if (num >= 10000) return (num / 10000).toFixed(1) + '万';
  return num.toLocaleString();
}

/** 格式化金额 */
export function formatMoney(num: number, prefix = '¥'): string {
  return prefix + (num / 10000).toFixed(1) + '万';
}

/** 格式化日期 */
export function formatDate(date: string | Date, fmt = 'YYYY-MM-DD HH:mm:ss'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const o: Record<string, number> = {
    'Y+': d.getFullYear(),
    'M+': d.getMonth() + 1,
    'D+': d.getDate(),
    'H+': d.getHours(),
    'm+': d.getMinutes(),
    's+': d.getSeconds(),
  };
  for (const k in o) {
    const match = fmt.match(new RegExp(k));
    if (match) {
      fmt = fmt.replace(new RegExp(k), String(o[k]).padStart(match[0].length, '0'));
    }
  }
  return fmt;
}

/** localStorage 封装 */
export const storage = {
  get<T>(key: string): T | null {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },
  set(key: string, val: unknown): void {
    localStorage.setItem(key, JSON.stringify(val));
  },
  remove(key: string): void {
    localStorage.removeItem(key);
  },
};
