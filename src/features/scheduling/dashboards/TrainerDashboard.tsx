import { Row, Col, Card, Statistic, Typography, Space, Button, List, Tag, Avatar } from 'antd';
import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  BookOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@store/authStore';
import './Dashboard.css';

const { Title, Text, Paragraph } = Typography;

export const TrainerDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  // Fetch from API endpoint when backend is available
  const stats = {
    sessionsThisWeek: 5,
    completedSessions: 12,
    assignedSchools: 3,
    upcomingToday: 1,
  };

  const todaySessions = [
    {
      id: '1',
      time: '7:00 AM - 8:00 AM',
      school: 'Nairobi Primary School',
      students: 25,
      status: 'upcoming',
    },
  ];

  const upcomingSessions = [
    {
      id: '2',
      date: 'Jan 16',
      time: '7:00 AM',
      school: 'Kampala Secondary',
      students: 30,
    },
    {
      id: '3',
      date: 'Jan 17',
      time: '7:00 AM',
      school: 'Lagos Elementary',
      students: 20,
    },
  ];

  const assignedSchools = [
    { name: 'Nairobi Primary School', location: 'Nairobi, Kenya', students: 25 },
    { name: 'Kampala Secondary', location: 'Kampala, Uganda', students: 30 },
    { name: 'Lagos Elementary', location: 'Lagos, Nigeria', students: 20 },
  ];

  return (
    <div className="dashboard-container">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Welcome Header */}
        <div className="dashboard-header">
          <div>
            <Title level={2} style={{ margin: 0 }}>
              Welcome back, {user?.name?.split(' ')[0]}!
            </Title>
            <Paragraph type="secondary" style={{ marginTop: '8px', marginBottom: 0 }}>
              Your training sessions and assigned schools
            </Paragraph>
          </div>
        </div>

        {/* Statistics */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Sessions This Week"
                value={stats.sessionsThisWeek}
                prefix={<CalendarOutlined />}
                valueStyle={{ color: '#1976D2' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Completed Sessions"
                value={stats.completedSessions}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#4CAF50' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Assigned Schools"
                value={stats.assignedSchools}
                prefix={<GlobalOutlined />}
                valueStyle={{ color: '#FF9800' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Today's Sessions"
                value={stats.upcomingToday}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#9C27B0' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Today's Sessions */}
        <Card
          title={
            <Space>
              <ClockCircleOutlined />
              <span>Today's Training Session</span>
            </Space>
          }
        >
          {todaySessions.length > 0 ? (
            <List
              dataSource={todaySessions}
              renderItem={(session) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<BookOutlined />} style={{ backgroundColor: '#2E7D32' }} />}
                    title={
                      <Space>
                        <Text strong>{session.school}</Text>
                        <Tag color="blue">{session.status}</Tag>
                      </Space>
                    }
                    description={
                      <Space direction="vertical" size="small">
                        <Text>{session.time}</Text>
                        <Text type="secondary">Students: {session.students}</Text>
                      </Space>
                    }
                  />
                  <Button type="primary" onClick={() => navigate(`/sessions/${session.id}`)}>
                    View Details
                  </Button>
                </List.Item>
              )}
            />
          ) : (
            <Text type="secondary">No sessions scheduled for today</Text>
          )}
        </Card>

        {/* Main Content */}
        <Row gutter={[16, 16]}>
          {/* Upcoming Sessions */}
          <Col xs={24} lg={16}>
            <Card
              title={
                <Space>
                  <CalendarOutlined />
                  <span>Upcoming Sessions</span>
                </Space>
              }
              extra={
                <Button type="link" onClick={() => navigate('/sessions')}>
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
                        </Space>
                      }
                      description={
                        <Space>
                          <Text type="secondary">{session.date}</Text>
                          <Text type="secondary">•</Text>
                          <Text type="secondary">{session.time}</Text>
                          <Text type="secondary">•</Text>
                          <Text type="secondary">{session.students} students</Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          {/* Assigned Schools */}
          <Col xs={24} lg={8}>
            <Card title="My Assigned Schools">
              <List
                dataSource={assignedSchools}
                renderItem={(school) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar icon={<GlobalOutlined />} style={{ backgroundColor: '#1976D2' }} />}
                      title={<Text strong>{school.name}</Text>}
                      description={
                        <Space direction="vertical" size="small">
                          <Text type="secondary">{school.location}</Text>
                          <Text type="secondary">{school.students} students</Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </Space>
    </div>
  );
};
