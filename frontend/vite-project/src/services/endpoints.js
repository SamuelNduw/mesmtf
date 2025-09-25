export const ENDPOINTS = {
  LOGIN: '/auth/login/',
  REGISTER: '/auth/register/',
  ME: '/users/me/',
  NURSE_ASSIGNED: '/nurse/assigned-patients/',
  PATIENT_RECORDS: (id) => `/patients/${id}/records/`,
  RECORD_MED: (id) => `/patients/${id}/medications/record/`,
  ACTIVITY: '/activity/',
};
