interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: number;
  color?: string;
  style?: React.CSSProperties;
}

export default function StatCard({
  title,
  value,
  icon,
  trend,
  color = 'var(--color-accent)',
  style,
}: StatCardProps) {
  return (
    <div className="stat-card" style={{ ...style, '--stat-color': color } as React.CSSProperties}>
      <div className="stat-card-inner">
        <div className="stat-card-info">
          <span className="stat-card-title">{title}</span>
          <span className="stat-card-value">{value}</span>
          {trend !== undefined && (
            <span className={`stat-card-trend ${trend >= 0 ? 'up' : 'down'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
        <div className="stat-card-icon" style={{ background: `${color}20` }}>
          {icon}
        </div>
      </div>
    </div>
  );
}
