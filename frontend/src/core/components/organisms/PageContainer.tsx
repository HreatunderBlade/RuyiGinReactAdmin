import type { ReactNode } from 'react';

interface PageContainerProps {
  title: string;
  subtitle?: string;
  extra?: ReactNode;
  children: ReactNode;
}

export default function PageContainer({ title, subtitle, extra, children }: PageContainerProps) {
  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-left">
          <h2 className="page-title">{title}</h2>
          {subtitle && <span className="page-subtitle">{subtitle}</span>}
        </div>
        {extra && <div className="page-header-extra">{extra}</div>}
      </div>
      <div className="page-content">{children}</div>
    </div>
  );
}
