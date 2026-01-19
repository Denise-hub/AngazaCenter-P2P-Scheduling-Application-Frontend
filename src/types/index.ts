// Core entity types
export interface PartnerSchool {
  partnerSchoolId: string;
  name: string;
  location: string;
  timezone: string;
  startDate: string;
  endDate: string;
  holidays: string[];
  daylightSavingStart?: string;
  daylightSavingEnd?: string;
}

export interface MemberSchool {
  memberSchoolId: string;
  name: string;
  location: string;
  timezone: string;
  startDate: string;
  endDate: string;
  holidays: string[];
  trainingDays: number[]; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
}

export interface Trainer {
  trainerId: string;
  name: string;
  partnerSchoolId: string;
  availability: Availability[];
  maxSessionsPerWeek?: number;
  preferredDays?: number[];
  assignedMemberSchools?: string[];
}

export interface Availability {
  date: string;
  startTime: string;
  endTime: string;
}

export interface TrainingSession {
  trainingSessionId: string;
  partnerSchoolId: string;
  memberSchoolId: string;
  trainerId?: string;
  date: string;
  startTime: string; // UTC
  endTime: string; // UTC
  status: SessionStatus;
  createdAt?: string;
  updatedAt?: string;
}

export type SessionStatus = 'Scheduled' | 'Completed' | 'Canceled';

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// User types
export interface User {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
}

export type UserRole = 'ProgramCoordinator' | 'Trainer' | 'MemberSchoolSupervisor' | 'Admin';

// Error types
export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}
