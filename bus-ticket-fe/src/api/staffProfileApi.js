import axiosClient from './axiosClient';

const staffProfileApi = {
  // Get paginated list of staff profiles with filters
  getAllStaffProfiles: (params) => axiosClient.get('/staff-profiles', { params }),

  // Get a single staff profile by ID
  getStaffProfileById: (id) => axiosClient.get(`/staff-profiles/${id}`),

  // Create a new staff profile
  createStaffProfile: (data) => axiosClient.post('/staff-profiles', data),

  // Update existing staff profile
  updateStaffProfile: (id, data) => axiosClient.put(`/staff-profiles/${id}`, data),

  // Update staff status (active/inactive)
  updateStaffProfileStatus: (id, active) => 
    axiosClient.patch(`/staff-profiles/${id}/status`, null, { params: { active } }),

  // Soft delete a staff profile
  deleteStaffProfile: (id) => axiosClient.delete(`/staff-profiles/${id}`),

  // Link a staff profile to a User account
  linkUser: (staffProfileId, userId) => 
    axiosClient.patch(`/staff-profiles/${staffProfileId}/link-user`, null, { params: { userId } }),

  // Unlink user account from staff profile
  unlinkUser: (staffProfileId) => 
    axiosClient.patch(`/staff-profiles/${staffProfileId}/unlink-user`)
};

export default staffProfileApi;
