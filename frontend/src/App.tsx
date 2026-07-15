import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  return (
    <Layout activeMenu={activeMenu} onMenuChange={setActiveMenu}>
      <Dashboard />
    </Layout>
  );
}
