// ========== API 通用类型 ==========
export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}

export interface PaginatedData<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PageParams {
  page: number;
  pageSize: number;
  keyword?: string;
  [key: string]: unknown;
}

// ========== 表格 ==========
export interface ColumnDef<T = Record<string, unknown>> {
  key: string;
  title: string;
  dataIndex?: string;
  width?: number;
  minWidth?: number;
  fixed?: 'left' | 'right';
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
}

// ========== 菜单 ==========
export interface MenuItem {
  key: string;
  label: string;
  icon?: string;
  path?: string;
  children?: MenuItem[];
  permissions?: string[];
}

// ========== 表单 ==========
export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export interface FormFieldSchema {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'switch' | 'date' | 'textarea' | 'upload';
  required?: boolean;
  placeholder?: string;
  options?: { label: string; value: unknown }[];
  span?: 12 | 24;
  hidden?: boolean | ((mode: 'create' | 'edit') => boolean);
}

// ========== 通用 ==========
export type Nullable<T> = T | null;
export type Recordable<T = unknown> = Record<string, T>;
