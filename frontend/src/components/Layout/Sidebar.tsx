import { ReactNode } from 'react';

interface SidebarLinkProps {
  icon: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function SidebarLink({ icon, label, active, onClick }: SidebarLinkProps) {
  return (
    <div
      className={`sidebar-link ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      <span className="sidebar-icon">{icon}</span>
      <span className="sidebar-label">{label}</span>
    </div>
  );
}

interface SidebarSection {
  title: string;
  items: { icon: string; label: string; key: string }[];
}

const menuSections: SidebarSection[] = [
  {
    title: '导航菜单',
    items: [
      { icon: '📊', label: '仪表盘', key: 'dashboard' },
      { icon: '📋', label: '数据管理', key: 'data' },
      { icon: '📈', label: '数据分析', key: 'analytics' },
      { icon: '⚙️', label: '系统设置', key: 'settings' },
    ],
  },
  {
    title: '业务管理',
    items: [
      { icon: '👥', label: '用户管理', key: 'users' },
      { icon: '📝', label: '内容管理', key: 'content' },
      { icon: '🔒', label: '权限管理', key: 'permissions' },
      { icon: '📨', label: '消息中心', key: 'messages' },
    ],
  },
];

interface SidebarProps {
  activeMenu: string;
  onMenuChange: (key: string) => void;
}

export default function Sidebar({ activeMenu, onMenuChange }: SidebarProps) {
  return (
    <aside className="layout-sidebar">
      {menuSections.map((section) => (
        <div key={section.title}>
          <div className="sidebar-section">{section.title}</div>
          <ul className="sidebar-menu">
            {section.items.map((item) => (
              <li key={item.key} className="sidebar-item">
                <SidebarLink
                  icon={item.icon}
                  label={item.label}
                  active={activeMenu === item.key}
                  onClick={() => onMenuChange(item.key)}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
}
