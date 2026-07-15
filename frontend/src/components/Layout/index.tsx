import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Content from './Content';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  activeMenu?: string;
  onMenuChange?: (key: string) => void;
}

export default function Layout({
  children,
  activeMenu: externalActive,
  onMenuChange,
}: LayoutProps) {
  const [internalActive, setInternalActive] = useState('dashboard');
  const activeMenu = externalActive ?? internalActive;
  const handleMenuChange = onMenuChange ?? setInternalActive;

  return (
    <div className="layout-container">
      <Header />
      <Sidebar activeMenu={activeMenu} onMenuChange={handleMenuChange} />
      <div className="layout-body">
        <Content>{children}</Content>
      </div>
    </div>
  );
}
