import { createElement } from 'react';
import {
  DashboardOutlined,
  CalendarOutlined,
  TeamOutlined,
  GlobalOutlined,
  BarChartOutlined,
  BookOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { UserRole } from '@types/index';

export interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  path: string;
}

export const getMenuItemsByRole = (role: UserRole): MenuItem[] => {
  switch (role) {
    case 'ProgramCoordinator':
      return [
        { key: 'dashboard', icon: createElement(DashboardOutlined), label: 'Dashboard', path: '/dashboard' },
        { key: 'scheduling', icon: createElement(CalendarOutlined), label: 'Scheduling', path: '/scheduling' },
        { key: 'schools', icon: createElement(GlobalOutlined), label: 'Schools', path: '/schools' },
        { key: 'trainers', icon: createElement(TeamOutlined), label: 'Trainers', path: '/trainers' },
        { key: 'reports', icon: createElement(BarChartOutlined), label: 'Reports', path: '/reports' },
      ];

    case 'Trainer':
      return [
        { key: 'dashboard', icon: createElement(DashboardOutlined), label: 'Dashboard', path: '/dashboard' },
        { key: 'sessions', icon: createElement(CalendarOutlined), label: 'My Sessions', path: '/sessions' },
        { key: 'schools', icon: createElement(GlobalOutlined), label: 'My Schools', path: '/schools' },
        { key: 'schedule', icon: createElement(BookOutlined), label: 'Schedule', path: '/schedule' },
      ];

    case 'MemberSchoolSupervisor':
      return [
        { key: 'dashboard', icon: createElement(DashboardOutlined), label: 'Dashboard', path: '/dashboard' },
        { key: 'sessions', icon: createElement(CalendarOutlined), label: 'Training Sessions', path: '/sessions' },
        { key: 'students', icon: createElement(TeamOutlined), label: 'Students', path: '/students' },
        { key: 'progress', icon: createElement(BarChartOutlined), label: 'Progress', path: '/progress' },
      ];

    case 'Admin':
      return [
        { key: 'dashboard', icon: createElement(DashboardOutlined), label: 'Dashboard', path: '/dashboard' },
        { key: 'users', icon: createElement(UserOutlined), label: 'Users', path: '/admin/users' },
        { key: 'schools', icon: createElement(GlobalOutlined), label: 'Schools', path: '/admin/schools' },
        { key: 'settings', icon: createElement(SettingOutlined), label: 'Settings', path: '/admin/settings' },
        { key: 'reports', icon: createElement(BarChartOutlined), label: 'Reports', path: '/admin/reports' },
      ];

    default:
      return [];
  }
};
