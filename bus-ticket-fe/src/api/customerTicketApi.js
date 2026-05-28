import axiosClient from './axiosClient';

const customerTicketApi = {
  getMyTickets: () => axiosClient.get('/customer/tickets'),

  getMyTicketDetail: (ticketId) => axiosClient.get(`/customer/tickets/${ticketId}`),

  cancelTicket: (ticketId) => axiosClient.post(`/customer/tickets/${ticketId}/cancel`),
};

export default customerTicketApi;
