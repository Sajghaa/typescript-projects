/**
 * Format a timestamp to a readable time string (e.g., "3:45 PM")
 */
export function formatTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Generate a random ID (for temporary messages)
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

/**
 * Truncate a string to a given length
 */
export function truncate(str, length = 20) {
  if (!str) return '';
  return str.length > length ? str.slice(0, length) + '…' : str;
}