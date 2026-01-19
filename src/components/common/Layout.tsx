import { ReactNode } from 'react';
import { Layout as AntLayout, Menu, Avatar, Dropdown, Space, Typography, Button } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  UserOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@store/authStore';
import { useUIStore } from '@store/uiStore';
import './Layout.css';

const { Header: AntHeader, Sider, Content } = AntLayout;
const { Text } = Typography;

interface LayoutProps {
  children: ReactNode;
  menuItems: Array<{
    key: string;
    icon: ReactNode;
    label: string;
    path: string;
  }>;
}

export const Layout = ({ children, menuItems }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  const handleMenuClick = ({ key }: { key: string }) => {
    const item = menuItems.find((item) => item.key === key);
    if (item) {
      navigate(item.path);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const selectedKey = menuItems.find((item) => location.pathname.startsWith(item.path))?.key || menuItems[0]?.key;

  return (
    <AntLayout className="app-layout" style={{ minHeight: '100vh' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={!sidebarOpen}
        breakpoint="lg"
        collapsedWidth={0}
        className="app-sider"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <div className="logo-container">
          <GlobalOutlined className="logo-icon" />
          {!sidebarOpen ? null : (
            <div className="logo-text">
              <Text strong className="logo-title">
                Angaza Center
              </Text>
              <Text className="logo-subtitle">P2P Training</Text>
            </div>
          )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems.map((item) => ({
            key: item.key,
            icon: item.icon,
            label: item.label,
          }))}
          onClick={handleMenuClick}
        />
      </Sider>
      <AntLayout
        className="site-layout"
        style={{ marginLeft: sidebarOpen ? 200 : 0, transition: 'margin-left 0.2s' }}
      >
        <AntHeader className="app-header">
          <div className="header-left">
            <Button
              type="text"
              icon={sidebarOpen ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
              onClick={toggleSidebar}
              className="trigger"
            />
          </div>
          <div className="header-right">
            <Space>
              <Text className="user-name">{user?.name}</Text>
              <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                <Avatar icon={<UserOutlined />} style={{ cursor: 'pointer' }} />
              </Dropdown>
            </Space>
          </div>
        </AntHeader>
        <Content className="app-content">
          {children}
        </Content>
      </AntLayout>
    </AntLayout>
  );
};
