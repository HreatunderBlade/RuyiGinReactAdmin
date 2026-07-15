export default function Header() {
  return (
    <header className="layout-header">
      <div className="header-left">
        <div className="header-logo">如</div>
        <h1 className="header-title">如意管理系统</h1>
      </div>
      <div className="header-right">
        <div className="header-user">
          <div className="header-avatar">吴</div>
          <span style={{ fontSize: 14, color: 'var(--color-text-primary)' }}>
            吴奂希
          </span>
        </div>
      </div>
    </header>
  );
}
