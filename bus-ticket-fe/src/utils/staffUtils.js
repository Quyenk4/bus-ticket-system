// Staff utilities and centralized style mappings

export const getPositionBadgeStyles = (position) => {
  switch (position) {
    case 'TICKET_SELLER':
      return 'bg-blue-50 text-blue-700 border-blue-100';
    case 'OPERATOR':
      return 'bg-purple-50 text-purple-700 border-purple-100';
    case 'CHECKIN_STAFF':
      return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    case 'MANAGER':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-100';
  }
};

export const getStatusBadgeStyles = (active) => {
  return active 
    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
    : 'bg-rose-50 text-rose-700 border-rose-100';
};

export const getLinkedBadgeStyles = (userId) => {
  return userId 
    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
    : 'bg-amber-50 text-amber-600 border-amber-250';
};
