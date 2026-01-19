import { Row, Col, Card, Statistic, Typography, Space, Button, List, Tag } from 'antd';
import {
  UserOutlined,
  GlobalOutlined,
  CalendarOutlined,
  SettingOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const { Title, Text, Paragraph } = Typography;

export const AdminDashboard = () => {
  const navigate = useNavigate();

  // Fetch from API endpoint when backend is available
  const stats = {
    totalUsers: 156,
    totalSchools: 48,
    activeSessions: 12,
    systemHealth: 99.8,
  };

  const systemAlerts = [
    { type: 'info', message: 'System update scheduled for tonight', time: '2 hours ago' },
    { type: 'success', message: 'Backup completed successfully', time: '1 day ago' },
  ];

  const recentUsers = [
    { name: 'Sarah Johnson', role: 'Program Coordinator', status: 'active' },
    { name: 'Michael Chen', role: 'Trainer', status: 'active' },
    { name: 'Amina Hassan', role: 'Member School Supervisor', status: 'active' },
  ];

  return (
    <div className="dashboard-container">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <Title level={2} style={{ margin: 0 }}>
              System Administration
            </Title>
            <Paragraph type="secondary" style={{ marginTop: '8px', marginBottom: 0 }}>
              Manage users, schools, and system configuration
            </Paragraph>
          </div>
        </div>

        {/* Statistics */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Users"
                value={stats.totalUsers}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#1976D2' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Schools"
                value={stats.totalSchools}
                prefix={<GlobalOutlined />}
                valueStyle={{ color: '#2E7D32' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Active Sessions"
                value={stats.activeSessions}
                prefix={<CalendarOutlined />}
                valueStyle={{ color: '#FF9800' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="System Health"
                value={stats.systemHealth}
                suffix="%"
                prefix={<BarChartOutlined />}
                valueStyle={{ color: '#4CAF50' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Main Content */}
        <Row gutter={[16, 16]}>
          {/* System Alerts */}
          <Col xs={24} lg={12}>
            <Card title="System Alerts">
              <List
                dataSource={systemAlerts}
                renderItem={(alert) => (
                  <List.Item>
                    <Tag color={alert.type === 'info' ? 'blue' : 'green'}>{alert.type}</Tag>
                    <Text style={{ marginLeft: '8px' }}>{alert.message}</Text>
                    <Text type="secondary" style={{ marginLeft: 'auto' }}>
                      {alert.time}
                    </Text>
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          {/* Recent Users */}
          <Col xs={24} lg={12}>
            <Card
              title="Recent Users"
              extra={
                <Button type="link" onClick={() => navigate('/admin/users')}>
                  View All
                </Button>
              }
            >
              <List
                dataSource={recentUsers}
                renderItem={(user) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar icon={<UserOutlined />} />}
                      title={<Text strong>{user.name}</Text>}
                      description={
                        <Space>
                          <Text type="secondary">{user.role}</Text>
                          <Tag color="green">{user.status}</Tag>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>

        {/* Quick Actions */}
        <Card title="Administrative Actions">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={8}>
              <Button
                block
                size="large"
                icon={<UserOutlined />}
                onClick={() => navigate('/admin/users')}
              >
                Manage Users
              </Button>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Button
                block
                size="large"
                icon={<GlobalOutlined />}
                onClick={() => navigate('/admin/schools')}
              >
                Manage Schools
              </Button>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Button
                block
                size="large"
                icon={<SettingOutlined />}
                onClick={() => navigate('/admin/settings')}
              >
                System Settings
              </Button>
            </Col>
          </Row>
        </Card>
      </Space>
    </div>
  );
};
