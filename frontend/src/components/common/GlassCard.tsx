import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  hoverable?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  style,
  hoverable = false,
}: GlassCardProps) {
  return (
    <div
      className={`glass-card ${hoverable ? 'glass-card-hoverable' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
