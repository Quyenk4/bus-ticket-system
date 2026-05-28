import axiosClient from './axiosClient';

const ticketApi = {
  getAllTickets: (params) => {
    return axiosClient.get('/tickets', { params });
  },

  getTicketById: (id) => {
    return axiosClient.get(`/tickets/${id}`);
  },

  getTicketsByBooking: (bookingId) => {
    return axiosClient.get(`/tickets/booking/${bookingId}`);
  },

  getTicketByCode: (code) => {
    return axiosClient.get(`/tickets/code/${code}`);
  },

  generateTickets: (bookingId) => {
    return axiosClient.post(`/tickets/generate/${bookingId}`);
  },

  checkInTicket: (id) => {
    return axiosClient.patch(`/tickets/${id}/check-in`);
  },

  cancelTicket: (id) => {
    return axiosClient.patch(`/tickets/${id}/cancel`);
  }
};

export default ticketApi;
