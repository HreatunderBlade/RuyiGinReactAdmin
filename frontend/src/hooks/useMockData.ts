import { mockStats, mockWeeklyData, mockRecentActivities } from '../mocks/dashboard';

export function useDashboardData() {
  return {
    stats: mockStats,
    weeklyData: mockWeeklyData,
    activities: mockRecentActivities,
  };
}
