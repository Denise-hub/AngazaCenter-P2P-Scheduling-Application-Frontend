// API endpoint constants
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },

  // Partner Schools
  PARTNER_SCHOOLS: {
    BASE: '/partner-schools',
    BY_ID: (id: string) => `/partner-schools/${id}`,
    HOLIDAYS: (id: string) => `/partner-schools/${id}/holidays`,
  },

  // Member Schools
  MEMBER_SCHOOLS: {
    BASE: '/member-schools',
    BY_ID: (id: string) => `/member-schools/${id}`,
    HOLIDAYS: (id: string) => `/member-schools/${id}/holidays`,
    BULK_IMPORT: '/member-schools/bulk-import',
  },

  // Training Sessions
  SESSIONS: {
    BASE: '/sessions',
    BY_ID: (id: string) => `/sessions/${id}`,
    CONFLICTS: '/sessions/check-conflicts',
    BATCH: '/sessions/batch',
    BY_TRAINER: (trainerId: string) => `/sessions/trainer/${trainerId}`,
    BY_SCHOOL: (schoolId: string) => `/sessions/school/${schoolId}`,
  },

  // Trainers
  TRAINERS: {
    BASE: '/trainers',
    BY_ID: (id: string) => `/trainers/${id}`,
    AVAILABILITY: (id: string) => `/trainers/${id}/availability`,
    ASSIGNMENTS: (id: string) => `/trainers/${id}/assignments`,
  },

  // Analytics
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    SESSION_STATS: '/analytics/sessions',
    SCHOOL_STATS: '/analytics/schools',
  },
} as const;
