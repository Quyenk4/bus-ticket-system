import axiosClient from './axiosClient';

const userManagementApi = {
  // Get paginated list of users with optional filters
  getAll: (params) => axiosClient.get('/users', { params }),
  // Get a single user by ID
  getById: (id) => axiosClient.get(`/users/${id}`),
  // Create a new user
  create: (data) => axiosClient.post('/users', data),
  // Update existing user
  update: (id, data) => axiosClient.put(`/users/${id}`, data),
  // Update user status (active/inactive) — backend @RequestParam active: boolean
  updateStatus: (id, active) => axiosClient.patch(`/users/${id}/status`, null, { params: { active } }),
  // Reset password
  resetPassword: (id) => axiosClient.patch(`/users/${id}/reset-password`),
  // Change role — backend @RequestParam role: String, driverId optional UUID
  changeRole: (id, role, driverId) => axiosClient.patch(`/users/${id}/role`, null, { params: { role, ...(driverId ? { driverId } : {}) } }),
  // Get booking history for a customer user
  getBookingHistory: (id) => axiosClient.get(`/users/${id}/booking-history`),
  // Get list of drivers that are not yet linked to a user (available for assignment)
  getAvailableDrivers: () => axiosClient.get('/users/available-drivers')
};

export default userManagementApi;
