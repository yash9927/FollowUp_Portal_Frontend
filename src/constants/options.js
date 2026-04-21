export const STATUS_OPTIONS = [
  { value: 'lead', label: 'Lead' },
  { value: 'interested', label: 'Interested' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed', label: 'Closed' },
  { value: 'not-interested', label: 'Not Interested' },
];

export const FOLLOWUP_TYPES = [
  { value: 'call', label: 'Phone Call' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'Email' },
];

export const PRIORITY_OPTIONS = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export const PRIORITY_STYLES = {
  high: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-l-4 border-red-500',
    badge: 'bg-red-100 text-red-700'
  },
  medium: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-l-4 border-yellow-500',
    badge: 'bg-yellow-100 text-yellow-700'
  },
  low: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-l-4 border-green-500',
    badge: 'bg-green-100 text-green-700'
  },
};