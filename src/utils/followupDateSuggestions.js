/**
 * Suggested "next follow-up" dates by pipeline stage (business rules from product flow).
 * Lead → 2 days, Interested → 3 days, Negotiation → 1 day; closed / not interested → none.
 */
export function getSuggestedNextFollowupDate(status) {
  const addDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().split('T')[0];
  };

  switch (status) {
    case 'lead':
      return addDays(2);
    case 'interested':
      return addDays(3);
    case 'negotiation':
      return addDays(1);
    case 'closed':
    case 'not-interested':
      return '';
    default:
      return addDays(2);
  }
}
