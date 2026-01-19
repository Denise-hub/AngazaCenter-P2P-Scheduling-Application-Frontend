import { Row, Col, Card, Statistic, Typography, Space, List, Tag, Progress, Avatar, Button } from 'antd';
import {
  CalendarOutlined,
  CheckCircleOutlined,
  TeamOutlined,
  BookOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const { Title, Text, Paragraph } = Typography;

export const MemberSchoolSupervisorDashboard = () => {
  const navigate = useNavigate();

  // Fetch from API endpoint when backend is available
  const stats = {
    totalStudents: 45,
    sessionsThisMonth: 20,
    completedSessions: 18,
    attendanceRate: 92,
  };

  const upcomingSessions = [
    {
      id: '1',
      date: 'Jan 15',
      time: '7:00 AM',
      trainer: 'Michael Chen',
      topic: 'Introduction to Computers',
      students: 25,
    },
    {
      id: '2',
      date: 'Jan 16',
      time: '7:00 AM',
      trainer: 'Sarah Williams',
      topic: 'Internet Basics',
      students: 25,
    },
  ];

  const recentSessions = [
    {
      id: '3',
      date: 'Jan 14',
      trainer: 'Michael Chen',
      topic: 'Computer Basics',
      attendance: 23,
      status: 'completed',
    },
    {
      id: '4',
      date: 'Jan 13',
      trainer: 'David Kim',
      topic: 'Digital Literacy Overview',
      attendance: 24,
      status: 'completed',
    },
  ];

  return (
    <div className="dashboard-container">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Welcome Header */}
        <div className="dashboard-header">
          <div>
            <Title level={2} style={{ margin: 0 }}>
              School Training Overview
            </Title>
            <Paragraph type="secondary" style={{ marginTop: '8px', marginBottom: 0 }}>
              Monitor training sessions and student progress for your school
            </Paragraph>
          </div>
        </div>

        {/* Statistics */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Students"
                value={stats.totalStudents}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#1976D2' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Sessions This Month"
                value={stats.sessionsThisMonth}
                prefix={<CalendarOutlined />}
                valueStyle={{ color: '#2E7D32' }}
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
                title="Attendance Rate"
                value={stats.attendanceRate}
                suffix="%"
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#FF9800' }}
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
                  <CalendarOutlined />
                  <span>Upcoming Training Sessions</span>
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
                      avatar={<Avatar icon={<BookOutlined />} style={{ backgroundColor: '#1976D2' }} />}
                      title={
                        <Space>
                          <Text strong>{session.topic}</Text>
                          <Tag color="blue">Upcoming</Tag>
                        </Space>
                      }
                      description={
                        <Space direction="vertical" size="small">
                          <Space>
                            <Text type="secondary">{session.date}</Text>
                            <Text type="secondary">•</Text>
                            <Text type="secondary">{session.time}</Text>
                            <Text type="secondary">•</Text>
                            <Text type="secondary">Trainer: {session.trainer}</Text>
                          </Space>
                          <Text type="secondary">{session.students} students expected</Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          {/* Recent Sessions */}
          <Col xs={24} lg={8}>
            <Card title="Recent Sessions">
              <List
                size="small"
                dataSource={recentSessions}
                renderItem={(session) => (
                  <List.Item>
                    <List.Item.Meta
                      title={
                        <Space>
                          <Text strong>{session.topic}</Text>
                          <Tag color="green">{session.status}</Tag>
                        </Space>
                      }
                      description={
                        <Space direction="vertical" size="small">
                          <Text type="secondary">{session.date} • {session.trainer}</Text>
                          <Text type="secondary">Attendance: {session.attendance}/{stats.totalStudents}</Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>

        {/* Progress Overview */}
        <Card title="Training Progress">
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <div>
              <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: '8px' }}>
                <Text strong>Overall Progress</Text>
                <Text>90%</Text>
              </Space>
              <Progress percent={90} strokeColor="#4CAF50" />
            </div>
            <div>
              <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: '8px' }}>
                <Text strong>Attendance Rate</Text>
                <Text>92%</Text>
              </Space>
              <Progress percent={92} strokeColor="#1976D2" />
            </div>
          </Space>
        </Card>
      </Space>
    </div>
  );
};
