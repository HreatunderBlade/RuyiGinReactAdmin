import StatCard from '../../components/common/StatCard';
import GlassCard from '../../components/common/GlassCard';
import { useDashboardData } from '../../hooks/useMockData';
import type { RecentActivity } from '../../mocks/dashboard';
import './Dashboard.css';

function MiniBarChart({ data }: { data: { label: string; value: number }[] }) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="chart-container">
      {data.map((item, index) => (
        <div key={item.label} className="chart-bar-wrapper">
          <div
            className="chart-bar"
            style={{
              height: `${(item.value / maxValue) * 100}%`,
              '--bar-index': index,
            } as React.CSSProperties}
            title={`${item.label}: ${item.value}`}
          />
          <span className="chart-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function ActivityItem({ activity }: { activity: RecentActivity }) {
  return (
    <div className="activity-item">
      <div className={`activity-dot ${activity.type}`} />
      <div className="activity-content">
        <div className="activity-desc">{activity.description}</div>
        <div className="activity-time">{activity.time}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { stats, weeklyData, activities } = useDashboardData();

  const formatNumber = (num: number) => {
    if (num >= 10000) return (num / 10000).toFixed(1) + '万';
    return num.toLocaleString();
  };

  const formatRevenue = (num: number) => {
    return '¥' + (num / 10000).toFixed(1) + '万';
  };

  return (
    <div className="dashboard">
      {/* 统计卡片 */}
      <div className="stats-grid">
        <StatCard
          title="用户总数"
          value={formatNumber(stats.totalUsers)}
          icon="👥"
          trend={12.5}
          color="#448aff"
        />
        <StatCard
          title="订单数量"
          value={formatNumber(stats.totalOrders)}
          icon="📦"
          trend={8.3}
          color="#00d4ff"
        />
        <StatCard
          title="总营收"
          value={formatRevenue(stats.totalRevenue)}
          icon="💰"
          trend={-2.1}
          color="#00e676"
        />
        <StatCard
          title="在线会话"
          value={stats.activeSessions}
          icon="🟢"
          trend={5.7}
          color="#ffab00"
        />
      </div>

      {/* 图表和活动 */}
      <div className="content-grid">
        <GlassCard>
          <div className="card-header">
            <span className="card-title">本周数据趋势</span>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
              单位：次
            </span>
          </div>
          <MiniBarChart data={weeklyData} />
        </GlassCard>

        <GlassCard>
          <div className="card-header">
            <span className="card-title">最近动态</span>
          </div>
          <div className="activity-list">
            {activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
