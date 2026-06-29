/**
 * MenuItem.jsx
 * A single row/card in the menu list.
 * Displays all item fields and provides Edit / Delete action buttons.
 */

/**
 * @param {Object}   props
 * @param {Object}   props.item         - Menu item data object.
 * @param {Function} props.onEdit       - Called with the item when Edit is clicked.
 * @param {Function} props.onDelete     - Called with the item id when Delete is clicked.
 * @param {boolean}  [props.isDeleting] - Disables actions while a delete is in flight.
 */
const MenuItem = ({ item, onEdit, onDelete, isDeleting }) => {
  const { id, name, category, price, description, availability } = item;

  const isAvailable = availability === 'available';

  const handleDelete = () => {
    onDelete(id);
  };

  const handleEdit = () => {
    onEdit(item);
  };

  // Allow keyboard activation on the card's action buttons
  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <article
      className="menu-item"
      aria-label={`Menu item: ${name}`}
    >
      {/* Top row — name + availability badge */}
      <div className="menu-item__header">
        <h3 className="menu-item__name">{name}</h3>
        <span
          className={`menu-item__badge ${isAvailable ? 'menu-item__badge--available' : 'menu-item__badge--unavailable'}`}
          aria-label={`Status: ${isAvailable ? 'Available' : 'Unavailable'}`}
        >
          {isAvailable ? 'Available' : 'Unavailable'}
        </span>
      </div>

      {/* Meta row — category + price */}
      <div className="menu-item__meta">
        <span className="menu-item__category" aria-label={`Category: ${category}`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          {category}
        </span>
        <span className="menu-item__price" aria-label={`Price: $${price}`}>
          ${parseFloat(price).toFixed(2)}
        </span>
      </div>

      {/* Description */}
      <p className="menu-item__description">{description}</p>

      {/* Action buttons */}
      <div className="menu-item__actions">
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={handleEdit}
          onKeyDown={(e) => handleKeyDown(e, handleEdit)}
          disabled={isDeleting}
          aria-label={`Edit ${name}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button
          type="button"
          className="btn btn--danger btn--sm"
          onClick={handleDelete}
          onKeyDown={(e) => handleKeyDown(e, handleDelete)}
          disabled={isDeleting}
          aria-label={`Delete ${name}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
          </svg>
          {isDeleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </article>
  );
};

export default MenuItem;
