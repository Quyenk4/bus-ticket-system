/**
 * badgeUtils.js
 * Centralized badge style utility for BT-INTERNAL-STABILIZATION-001.
 * Replaces all scattered inline getRoleBadgeStyle/getRoleBadgeColor/getStatusBadge functions.
 *
 * Usage:
 *   import { getRoleBadgeClass, getTripStatusBadgeClass, getActiveStatusBadgeClass } from '../../../utils/badgeUtils';
 */

// ─────────────────────────────────────────────────────────────────────────────
// ROLE BADGES
// ADMIN=purple, STAFF=blue, DRIVER=green, CUSTOMER=gray
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for a user role badge.
 * @param {string} role - 'ADMIN' | 'STAFF' | 'DRIVER' | 'CUSTOMER'
 * @returns {string}
 */
export const getRoleBadgeClass = (role) => {
  switch (role) {
    case 'ADMIN':
      return 'bg-purple-100 text-purple-800 border border-purple-200';
    case 'STAFF':
      return 'bg-blue-100 text-blue-800 border border-blue-200';
    case 'DRIVER':
      return 'bg-green-100 text-green-800 border border-green-200';
    case 'CUSTOMER':
    default:
      return 'bg-gray-100 text-gray-700 border border-gray-200';
  }
};

/**
 * Vietnamese label for a role.
 * @param {string} role
 * @returns {string}
 */
export const getRoleLabel = (role) => {
  switch (role) {
    case 'ADMIN':    return 'Quản trị';
    case 'STAFF':    return 'Nhân viên';
    case 'DRIVER':   return 'Tài xế';
    case 'CUSTOMER': return 'Khách hàng';
    default:         return role || 'Thành viên';
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// ACTIVE / INACTIVE STATUS BADGES
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for active/inactive status.
 * @param {boolean} active
 * @returns {string}
 */
export const getActiveStatusBadgeClass = (active) => {
  return active
    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
    : 'bg-red-50 text-red-700 border border-red-200';
};

/**
 * Vietnamese label for active/inactive.
 * @param {boolean} active
 * @returns {string}
 */
export const getActiveStatusLabel = (active) => {
  return active ? 'Hoạt động' : 'Tạm khóa';
};

// ─────────────────────────────────────────────────────────────────────────────
// TRIP STATUS BADGES
// SCHEDULED=blue, BOARDING=orange, RUNNING=green, COMPLETED=gray, CANCELLED=red
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for a trip status badge.
 * @param {string} status - 'SCHEDULED'|'BOARDING'|'RUNNING'|'COMPLETED'|'CANCELLED'
 * @returns {string}
 */
export const getTripStatusBadgeClass = (status) => {
  switch (status) {
    case 'SCHEDULED':
      return 'bg-blue-50 text-blue-700 border border-blue-200';
    case 'BOARDING':
      return 'bg-orange-50 text-orange-700 border border-orange-200';
    case 'RUNNING':
      return 'bg-green-50 text-green-700 border border-green-200';
    case 'COMPLETED':
      return 'bg-gray-100 text-gray-600 border border-gray-200';
    case 'CANCELLED':
      return 'bg-red-50 text-red-700 border border-red-200';
    default:
      return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
};

/**
 * Vietnamese label for a trip status.
 * @param {string} status
 * @returns {string}
 */
export const getTripStatusLabel = (status) => {
  switch (status) {
    case 'SCHEDULED':  return 'Đã lên lịch';
    case 'BOARDING':   return 'Đang lên xe';
    case 'RUNNING':    return 'Đang chạy';
    case 'COMPLETED':  return 'Hoàn thành';
    case 'CANCELLED':  return 'Đã hủy';
    default:           return status || '—';
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// BOOKING STATUS BADGES
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for a booking status badge.
 * @param {string} status - 'PENDING'|'CONFIRMED'|'CANCELLED'|'COMPLETED'
 * @returns {string}
 */
export const getBookingStatusBadgeClass = (status) => {
  switch (status) {
    case 'PENDING':
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    case 'CONFIRMED':
      return 'bg-green-50 text-green-700 border border-green-200';
    case 'CANCELLED':
      return 'bg-red-50 text-red-700 border border-red-200';
    case 'COMPLETED':
      return 'bg-gray-100 text-gray-600 border border-gray-200';
    default:
      return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
};

/**
 * Vietnamese label for a booking status.
 * @param {string} status
 * @returns {string}
 */
export const getBookingStatusLabel = (status) => {
  switch (status) {
    case 'PENDING':    return 'Chờ xác nhận';
    case 'CONFIRMED':  return 'Đã xác nhận';
    case 'CANCELLED':  return 'Đã hủy';
    case 'COMPLETED':  return 'Hoàn thành';
    default:           return status || '—';
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT STATUS BADGES
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for a payment status badge.
 * @param {string} status - 'PENDING'|'PAID'|'FAILED'|'REFUNDED'
 * @returns {string}
 */
export const getPaymentStatusBadgeClass = (status) => {
  switch (status) {
    case 'PENDING':
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    case 'PAID':
      return 'bg-green-50 text-green-700 border border-green-200';
    case 'FAILED':
      return 'bg-red-50 text-red-700 border border-red-200';
    case 'REFUNDED':
      return 'bg-purple-50 text-purple-700 border border-purple-200';
    default:
      return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
};

/**
 * Vietnamese label for a payment status.
 * @param {string} status
 * @returns {string}
 */
export const getPaymentStatusLabel = (status) => {
  switch (status) {
    case 'PENDING':  return 'Chờ thanh toán';
    case 'PAID':     return 'Đã thanh toán';
    case 'FAILED':   return 'Thất bại';
    case 'REFUNDED': return 'Đã hoàn tiền';
    default:         return status || '—';
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// TICKET STATUS BADGES
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for a ticket status badge.
 * @param {string} status - 'ISSUED'|'CHECKED_IN'|'CANCELLED'|'EXPIRED'
 * @returns {string}
 */
export const getTicketStatusBadgeClass = (status) => {
  switch (status) {
    case 'ISSUED':
      return 'bg-blue-50 text-blue-700 border border-blue-200';
    case 'CHECKED_IN':
      return 'bg-green-50 text-green-700 border border-green-200';
    case 'CANCELLED':
      return 'bg-red-50 text-red-700 border border-red-200';
    case 'EXPIRED':
      return 'bg-gray-100 text-gray-500 border border-gray-200';
    default:
      return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
};

/**
 * Vietnamese label for a ticket status.
 * @param {string} status
 * @returns {string}
 */
export const getTicketStatusLabel = (status) => {
  switch (status) {
    case 'ISSUED':     return 'Đã phát hành';
    case 'CHECKED_IN': return 'Đã soát vé';
    case 'CANCELLED':  return 'Đã hủy';
    case 'EXPIRED':    return 'Hết hạn';
    default:           return status || '—';
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// STAFF POSITION BADGES
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns Tailwind class string for a staff position badge.
 * @param {string} position
 * @returns {string}
 */
export const getStaffPositionBadgeClass = (position) => {
  switch (position) {
    case 'MANAGER':       return 'bg-purple-50 text-purple-700 border border-purple-200';
    case 'OPERATOR':      return 'bg-blue-50 text-blue-700 border border-blue-200';
    case 'TICKET_SELLER': return 'bg-amber-50 text-amber-700 border border-amber-200';
    case 'CHECKIN_STAFF': return 'bg-green-50 text-green-700 border border-green-200';
    default:              return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
};

/**
 * Vietnamese label for a staff position.
 * @param {string} position
 * @returns {string}
 */
export const getStaffPositionLabel = (position) => {
  switch (position) {
    case 'MANAGER':       return 'Quản lý';
    case 'OPERATOR':      return 'Điều phối';
    case 'TICKET_SELLER': return 'Bán vé';
    case 'CHECKIN_STAFF': return 'Soát vé';
    default:              return position || '—';
  }
};
