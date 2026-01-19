import { Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { Layout } from '@components/common/Layout';
import { ProtectedRoute } from '@components/common/ProtectedRoute';
import { LoginPage } from '@features/auth/LoginPage';
import {
  ProgramCoordinatorDashboard,
  TrainerDashboard,
  MemberSchoolSupervisorDashboard,
  AdminDashboard,
} from '@features/scheduling/dashboards';
import { useAuthStore } from '@store/authStore';
import { getMenuItemsByRole } from '@utils/roleConfig';
import { theme as brandTheme } from '@styles/theme';
import './App.css';

// Custom Ant Design theme based on Angaza Center branding
const antdTheme = {
  token: {
    colorPrimary: brandTheme.colors.primary,
    colorSuccess: brandTheme.colors.success,
    colorWarning: brandTheme.colors.warning,
    colorError: brandTheme.colors.error,
    colorInfo: brandTheme.colors.info,
    borderRadius: 8,
    fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      siderBg: '#001529',
    },
    Menu: {
      darkItemBg: '#001529',
      darkItemSelectedBg: brandTheme.colors.primary,
      darkItemHoverBg: 'rgba(46, 125, 50, 0.3)',
    },
  },
};

function App() {
  const { isAuthenticated, user } = useAuthStore();

  // Get menu items based on user role
  const menuItems = user ? getMenuItemsByRole(user.role) : [];

  return (
    <ConfigProvider theme={antdTheme}>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />}
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout menuItems={menuItems}>
                {user?.role === 'ProgramCoordinator' && <ProgramCoordinatorDashboard />}
                {user?.role === 'Trainer' && <TrainerDashboard />}
                {user?.role === 'MemberSchoolSupervisor' && <MemberSchoolSupervisorDashboard />}
                {user?.role === 'Admin' && <AdminDashboard />}
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Placeholder routes for other pages */}
        <Route
          path="/scheduling"
          element={
            <ProtectedRoute allowedRoles={['ProgramCoordinator', 'Admin']}>
              <Layout menuItems={menuItems}>
                <div style={{ padding: '24px' }}>
                  <h2>Scheduling</h2>
                  <p>Calendar and session management coming soon...</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/sessions"
          element={
            <ProtectedRoute>
              <Layout menuItems={menuItems}>
                <div style={{ padding: '24px' }}>
                  <h2>Training Sessions</h2>
                  <p>Session management coming soon...</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/schools"
          element={
            <ProtectedRoute>
              <Layout menuItems={menuItems}>
                <div style={{ padding: '24px' }}>
                  <h2>Schools</h2>
                  <p>School management coming soon...</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainers"
          element={
            <ProtectedRoute allowedRoles={['ProgramCoordinator', 'Admin']}>
              <Layout menuItems={menuItems}>
                <div style={{ padding: '24px' }}>
                  <h2>Trainers</h2>
                  <p>Trainer management coming soon...</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={['ProgramCoordinator', 'Admin']}>
              <Layout menuItems={menuItems}>
                <div style={{ padding: '24px' }}>
                  <h2>Reports</h2>
                  <p>Analytics and reporting coming soon...</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
        <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
      </Routes>
    </ConfigProvider>
  );
}

export default App;
