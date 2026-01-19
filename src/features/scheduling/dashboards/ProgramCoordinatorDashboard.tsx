import { Row, Col, Card, Statistic, Typography, Space, Button, List, Tag } from 'antd';
import {
  CalendarOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  PlusOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const { Title, Text, Paragraph } = Typography;

export const ProgramCoordinatorDashboard = () => {
  const navigate = useNavigate();

  // Fetch from API endpoint when backend is available
  const stats = {
    totalSchools: 24,
    activeTrainers: 18,
    sessionsThisWeek: 45,
    completionRate: 87,
  };

  const upcomingSessions = [
    {
      id: '1',
      date: '2025-01-15',
      time: '7:00 AM',
      trainer: 'Michael Chen',
      school: 'Nairobi Primary School',
      status: 'scheduled',
    },
    {
      id: '2',
      date: '2025-01-15',
      time: '7:00 AM',
      trainer: 'Sarah Williams',
      school: 'Kampala Secondary',
      status: 'scheduled',
    },
    {
      id: '3',
      date: '2025-01-16',
      time: '7:00 AM',
      trainer: 'David Kim',
      school: 'Lagos Elementary',
      status: 'scheduled',
    },
  ];

  const recentActivity = [
    { action: 'New session scheduled', school: 'Nairobi Primary', time: '2 hours ago' },
    { action: 'Trainer assigned', school: 'Kampala Secondary', time: '5 hours ago' },
    { action: 'Session completed', school: 'Lagos Elementary', time: '1 day ago' },
  ];

  return (
    <div className="dashboard-container">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <Title level={2} style={{ margin: 0 }}>
              Program Overview
            </Title>
            <Paragraph type="secondary" style={{ marginTop: '8px', marginBottom: 0 }}>
              Manage training sessions, schools, and trainers across all partner and member schools
            </Paragraph>
          </div>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/scheduling/create')}>
              Schedule Session
            </Button>
          </Space>
        </div>

        {/* Statistics Cards */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Schools"
                value={stats.totalSchools}
                prefix={<GlobalOutlined />}
                valueStyle={{ color: '#1976D2' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Active Trainers"
                value={stats.activeTrainers}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#2E7D32' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Sessions This Week"
                value={stats.sessionsThisWeek}
                prefix={<CalendarOutlined />}
                valueStyle={{ color: '#FF9800' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Completion Rate"
                value={stats.completionRate}
                suffix="%"
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#4CAF50' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Main Content */}
        <Row gutter={[16, 16]}>
          {/* Upcoming Sessions */}
          <Col xs={24} lg={16}>
            <Card
              title={
                <Space>
                  <ClockCircleOutlined />
                  <span>Upcoming Sessions</span>
                </Space>
              }
              extra={
                <Button type="link" onClick={() => navigate('/scheduling')}>
                  View All
                </Button>
              }
            >
              <List
                dataSource={upcomingSessions}
                renderItem={(session) => (
                  <List.Item>
                    <List.Item.Meta
                      title={
                        <Space>
                          <Text strong>{session.school}</Text>
                          <Tag color="blue">{session.status}</Tag>
                        </Space>
                      }
                      description={
                        <Space>
                          <Text type="secondary">{session.date}</Text>
                          <Text type="secondary">•</Text>
                          <Text type="secondary">{session.time}</Text>
                          <Text type="secondary">•</Text>
                          <Text type="secondary">Trainer: {session.trainer}</Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          {/* Recent Activity */}
          <Col xs={24} lg={8}>
            <Card title="Recent Activity">
              <List
                size="small"
                dataSource={recentActivity}
                renderItem={(item) => (
                  <List.Item>
                    <div style={{ width: '100%' }}>
                      <Text>{item.action}</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        {item.school} • {item.time}
                      </Text>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={8}>
              <Button
                block
                size="large"
                icon={<GlobalOutlined />}
                onClick={() => navigate('/schools')}
              >
                Manage Schools
              </Button>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Button
                block
                size="large"
                icon={<TeamOutlined />}
                onClick={() => navigate('/trainers')}
              >
                Manage Trainers
              </Button>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Button
                block
                size="large"
                icon={<CalendarOutlined />}
                onClick={() => navigate('/scheduling')}
              >
                View Calendar
              </Button>
            </Col>
          </Row>
        </Card>
      </Space>
    </div>
  );
};
