/**
 * SearchBar.jsx
 * Controlled search input that calls back on every keystroke so the
 * parent can filter the menu list instantly.
 */

/**
 * @param {Object}   props
 * @param {string}   props.value          - Current search query (controlled).
 * @param {Function} props.onChange       - Called with the new query string.
 * @param {Function} props.onClear        - Clears the search field.
 * @param {boolean}  [props.disabled]     - Disables the input while loading.
 */
const SearchBar = ({ value, onChange, onClear, disabled = false }) => {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className="search-bar" role="search">
      <label htmlFor="menu-search" className="sr-only">
        Search menu items
      </label>

      {/* Search icon */}
      <span className="search-bar__icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>

      <input
        id="menu-search"
        type="search"
        className="search-bar__input"
        placeholder="Search by name, category or description…"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        aria-label="Search menu items"
        autoComplete="off"
        spellCheck="false"
      />

      {/* Clear button — only visible when there is a query */}
      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={onClear}
          aria-label="Clear search"
          tabIndex={0}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default SearchBar;
