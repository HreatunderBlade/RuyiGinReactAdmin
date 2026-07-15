import { produce, Draft } from 'immer';

interface PaginateOptions {
  page: number;
  pageSize: number;
  total: number;
}

/** 简单分页 */
export function paginate<T>(list: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize;
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
  };
}

/** 模拟网络延迟 */
export function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** 随机成功/失败 */
export function randomSuccess(rate = 0.95): boolean {
  return Math.random() < rate;
}
