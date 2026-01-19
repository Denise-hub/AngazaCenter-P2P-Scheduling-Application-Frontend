import { useState } from 'react';
import { Form, Input, Button, Card, Typography, Space, Alert, Select } from 'antd';
import { UserOutlined, LockOutlined, GlobalOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@store/authStore';
import type { UserRole } from '@types/index';
import './LoginPage.css';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

// Development user data - replace with API authentication in production
const MOCK_USERS: Record<string, { name: string; email: string; role: UserRole }> = {
  coordinator: {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@angazacenter.org',
    role: 'ProgramCoordinator',
  },
  trainer: {
    name: 'Michael Chen',
    email: 'michael.chen@angazacenter.org',
    role: 'Trainer',
  },
  supervisor: {
    name: 'Amina Hassan',
    email: 'amina.hassan@angazacenter.org',
    role: 'MemberSchoolSupervisor',
  },
  admin: {
    name: 'Admin User',
    email: 'admin@angazacenter.org',
    role: 'Admin',
  },
};

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: { email: string; password: string; role?: string }) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API authentication delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Use selected role or default to coordinator
      const roleKey = values.role || 'coordinator';
      const mockUser = MOCK_USERS[roleKey];

      if (!mockUser) {
        setError('Invalid credentials');
        setLoading(false);
        return;
      }

      // Replace with API authentication endpoint
      login({
        userId: `user-${Date.now()}`,
        email: mockUser.email,
        name: mockUser.name,
        role: mockUser.role,
      });

      // Navigate based on role
      navigate('/dashboard');
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-content">
          <Card className="login-card">
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <div className="login-header">
                <GlobalOutlined className="login-logo" />
                <Title level={2} className="login-title">
                  Angaza Center
                </Title>
                <Text type="secondary" className="login-subtitle">
                  P2P Training Scheduling System
                </Text>
              </div>

              <div className="login-mission">
                <Paragraph className="mission-text">
                  Connecting Partner Schools with Member Schools to bridge the digital divide
                  through peer-to-peer training.
                </Paragraph>
              </div>

              {error && (
                <Alert message={error} type="error" showIcon closable onClose={() => setError(null)} />
              )}

              <Form
                name="login"
                onFinish={handleSubmit}
                layout="vertical"
                size="middle"
                autoComplete="off"
              >
                <Form.Item
                  label="Select Role"
                  name="role"
                  initialValue="coordinator"
                  rules={[{ required: true, message: 'Please select a role' }]}
                >
                  <Select placeholder="Select your role">
                    <Option value="coordinator">Program Coordinator</Option>
                    <Option value="trainer">Trainer</Option>
                    <Option value="supervisor">Member School Supervisor</Option>
                    <Option value="admin">Administrator</Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined />}
                    placeholder="your.email@angazacenter.org"
                    autoComplete="email"
                  />
                </Form.Item>

                <Form.Item
                  label="Password"
                  name="password"
                  rules={[{ required: true, message: 'Please enter your password' }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" loading={loading} block>
                    Sign In
                  </Button>
                </Form.Item>
              </Form>

              <div className="login-footer">
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  Development mode: Select a role to access the system
                </Text>
              </div>
            </Space>
          </Card>
        </div>
      </div>
    </div>
  );
};
