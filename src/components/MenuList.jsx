/**
 * MenuList.jsx
 * Renders the grid of MenuItem cards.
 * Delegates empty-state rendering to the EmptyState component.
 * Uses prop drilling to pass edit / delete handlers down to each card.
 */

import MenuItem from './MenuItem.jsx';
import EmptyState from './EmptyState.jsx';

/**
 * @param {Object}    props
 * @param {Array}     props.items          - Filtered list of menu items to display.
 * @param {boolean}   props.hasQuery       - True when the user has typed a search query.
 * @param {Function}  props.onEdit         - Passed down to each MenuItem.
 * @param {Function}  props.onDelete       - Passed down to each MenuItem.
 * @param {string}    [props.deletingId]   - ID of the item currently being deleted.
 * @param {Function}  props.onAddNew       - CTA callback wired to the EmptyState button.
 */
const MenuList = ({ items, hasQuery, onEdit, onDelete, deletingId, onAddNew }) => {
  if (items.length === 0) {
    return hasQuery ? (
      <EmptyState
        title="No data found"
        subtitle="Try a different search term or clear the search to see all items."
      />
    ) : (
      <EmptyState
        title="No data found"
        subtitle="Your menu is empty. Add the first item to get started."
        onAction={onAddNew}
        actionLabel="Add First Item"
      />
    );
  }

  return (
    <section aria-label="Menu items list">
      {/* Result count for screen readers */}
      <p className="menu-list__count" aria-live="polite">
        {items.length} {items.length === 1 ? 'item' : 'items'} found
      </p>

      <div className="menu-list__grid">
        {items.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={deletingId === item.id}
          />
        ))}
      </div>
    </section>
  );
};

export default MenuList;
