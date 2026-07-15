export interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  activeSessions: number;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface RecentActivity {
  id: number;
  type: 'user' | 'order' | 'system';
  description: string;
  time: string;
}

export const mockStats: DashboardStats = {
  totalUsers: 12847,
  totalOrders: 5621,
  totalRevenue: 892400,
  activeSessions: 347,
};

export const mockWeeklyData: ChartDataPoint[] = [
  { label: '周一', value: 120 },
  { label: '周二', value: 200 },
  { label: '周三', value: 150 },
  { label: '周四', value: 280 },
  { label: '周五', value: 320 },
  { label: '周六', value: 180 },
  { label: '周日', value: 240 },
];

export const mockRecentActivities: RecentActivity[] = [
  { id: 1, type: 'user', description: '新用户 张*三 完成注册', time: '2分钟前' },
  { id: 2, type: 'order', description: '订单 #2024-0821 已确认', time: '15分钟前' },
  { id: 3, type: 'system', description: '系统备份任务执行完成', time: '1小时前' },
  { id: 4, type: 'user', description: '管理员更新了权限配置', time: '2小时前' },
  { id: 5, type: 'order', description: '订单 #2024-0820 已发货', time: '3小时前' },
  { id: 6, type: 'system', description: '安全扫描通过，无异常', time: '5小时前' },
  { id: 7, type: 'user', description: '用户反馈已处理', time: '6小时前' },
  { id: 8, type: 'order', description: '新订单 #2024-0819 待审核', time: '8小时前' },
];
