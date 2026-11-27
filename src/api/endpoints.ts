export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    ME: "/auth/me",
    LOGOUT: "/auth/logout",
  },

  PROGRAMMES: {
    CREATE: "/programmes",
    PUBLIC: "/programmes",
    MY_PROGRAMMES: "/programmes/my-programmes",
    BY_SLUG: (slug: string) => `/programmes/${slug}`,
    UPDATE: (slug: string) => `/programmes/${slug}`,
    CANCEL: (slug: string) => `/programmes/${slug}/cancel`,
    DELETE_IMAGE: (slug: string) => `/programmes/${slug}/image`,
  },

  REGISTRATIONS: {
    MY_REGISTRATIONS: "/registrations/my-registrations",
  },

  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    PROGRAMMES: "/admin/programmes",
    REGISTRATIONS: "/admin/registrations",
  },
};
