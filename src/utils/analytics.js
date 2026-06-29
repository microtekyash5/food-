/**
 * analytics.js
 * Lightweight analytics simulation layer.
 * In production this would dispatch events to a real analytics provider.
 */

/**
 * Logs a standardised analytics event to the browser console.
 *
 * @param {string} action - The action label (e.g. 'ADD_ITEM', 'DELETE_ITEM').
 * @param {Object} [meta] - Optional metadata to attach to the event.
 */
export const logAnalyticsEvent = (action, meta = {}) => {
  console.log(
    `[Analytics] User interacted with React Components`,
    { action, timestamp: new Date().toISOString(), ...meta }
  );
};

// Named action constants keep call-sites readable and typo-free
export const ANALYTICS_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  EDIT_ITEM: 'EDIT_ITEM',
  DELETE_ITEM: 'DELETE_ITEM',
  SEARCH: 'SEARCH',
};
