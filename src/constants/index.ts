// App-wide constants

export const APP_NAME = 'P2P Training Scheduling System';

export const SESSION_STATUS = {
  SCHEDULED: 'Scheduled',
  COMPLETED: 'Completed',
  CANCELED: 'Canceled',
} as const;

export const USER_ROLES = {
  PROGRAM_COORDINATOR: 'ProgramCoordinator',
  TRAINER: 'Trainer',
  MEMBER_SCHOOL_SUPERVISOR: 'MemberSchoolSupervisor',
  ADMIN: 'Admin',
} as const;

export const CALENDAR_VIEWS = {
  MONTH: 'month',
  WEEK: 'week',
  DAY: 'day',
} as const;

// Training time window (7AM-8AM local time for Partner School)
export const TRAINING_TIME_WINDOW = {
  START_HOUR: 7,
  END_HOUR: 8,
  DURATION_MINUTES: 60,
} as const;

// Days of week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
export const DAYS_OF_WEEK = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
} as const;

export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
