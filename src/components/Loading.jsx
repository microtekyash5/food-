/**
 * Loading.jsx
 * Full-page accessible loading overlay with animated spinner.
 * Shown whenever data is being fetched or a form is being submitted.
 */

/**
 * @param {Object}  props
 * @param {string}  [props.message='Loading...'] - Text shown below the spinner.
 */
const Loading = ({ message = 'Loading...' }) => {
  return (
    <div
      className="loading-overlay"
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div className="loading-spinner" aria-hidden="true" />
      <p className="loading-text">{message}</p>
    </div>
  );
};

export default Loading;
