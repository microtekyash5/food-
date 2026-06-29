/**
 * EmptyState.jsx
 * Displayed when the menu list is empty or a search yields no results.
 * Provides a clear visual cue and optional call-to-action.
 */

/**
 * @param {Object}   props
 * @param {string}   [props.title='No data found']    - Headline text.
 * @param {string}   [props.subtitle='']              - Supporting copy.
 * @param {Function} [props.onAction]                 - Optional CTA callback.
 * @param {string}   [props.actionLabel='Add Item']   - CTA button label.
 */
const EmptyState = ({
  title = 'No data found',
  subtitle = '',
  onAction,
  actionLabel = 'Add Item',
}) => {
  return (
    <div className="empty-state" role="status" aria-label={title}>
      {/* Decorative icon */}
      <div className="empty-state__icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 15h8M9 9h.01M15 9h.01" />
        </svg>
      </div>

      <h2 className="empty-state__title">{title}</h2>

      {subtitle && (
        <p className="empty-state__subtitle">{subtitle}</p>
      )}

      {onAction && (
        <button
          type="button"
          className="btn btn--primary"
          onClick={onAction}
          aria-label={actionLabel}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
