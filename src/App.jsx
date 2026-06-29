/**
 * App.jsx
 * Root component — owns all application state and orchestrates
 * data flow via prop drilling.
 *
 * State owned here:
 *   - menuItems       : master list of all items
 *   - searchQuery     : current search input value
 *   - isLoading       : global loading flag (initial fetch simulation)
 *   - isSubmitting    : form submission in-flight flag
 *   - deletingId      : id of the item currently being deleted
 *   - isFormOpen      : controls modal visibility
 *   - itemToEdit      : item pre-loaded into the form (null → add mode)
 */

import { useState, useEffect } from 'react';
import MenuList from './components/MenuList.jsx';
import MenuForm from './components/MenuForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import Loading from './components/Loading.jsx';
import { logAnalyticsEvent, ANALYTICS_ACTIONS } from './utils/analytics.js';

/* ─── Seed data ──────────────────────────────────────────────────── */
const INITIAL_ITEMS = [
  {
    id: crypto.randomUUID(),
    name: 'Smoky BBQ Brisket Tacos',
    category: 'Mains',
    price: '14.50',
    description: 'Slow-smoked beef brisket in warm corn tortillas with pickled slaw and chipotle crema.',
    availability: 'available',
  },
  {
    id: crypto.randomUUID(),
    name: 'Street-Style Elote',
    category: 'Sides',
    price: '5.00',
    description: 'Grilled corn on the cob slathered with cotija cheese, mayo, chilli powder and lime.',
    availability: 'available',
  },
  {
    id: crypto.randomUUID(),
    name: 'Loaded Cheese Fries',
    category: 'Appetizers',
    price: '7.99',
    description: 'Crispy skin-on fries topped with jalapeño cheddar sauce, bacon bits and spring onion.',
    availability: 'available',
  },
  {
    id: crypto.randomUUID(),
    name: 'Churro Bites',
    category: 'Desserts',
    price: '4.50',
    description: 'Mini cinnamon-sugar churros served with a rich dark-chocolate dipping sauce.',
    availability: 'available',
  },
  {
    id: crypto.randomUUID(),
    name: 'Horchata Lemonade',
    category: 'Beverages',
    price: '3.50',
    description: 'House-made horchata blended with fresh lemonade over ice. Refreshing and dairy-free.',
    availability: 'unavailable',
  },
  {
    id: crypto.randomUUID(),
    name: 'Truffle Mushroom Quesadilla',
    category: 'Specials',
    price: '12.00',
    description: 'Sautéed wild mushrooms with truffle oil and melted Oaxacan cheese in a crisp flour tortilla.',
    availability: 'available',
  },
];

/* ─── Helpers ────────────────────────────────────────────────────── */

/**
 * Filters items against the search query.
 * Matches name, category and description (case-insensitive).
 */
const filterItems = (items, query) => {
  if (!query.trim()) return items;
  const q = query.trim().toLowerCase();
  return items.filter(
    ({ name, category, description }) =>
      name.toLowerCase().includes(q) ||
      category.toLowerCase().includes(q) ||
      description.toLowerCase().includes(q)
  );
};

/* ─── Component ──────────────────────────────────────────────────── */
const App = () => {
  const [menuItems, setMenuItems]     = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading]     = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId]   = useState(null);
  const [isFormOpen, setIsFormOpen]   = useState(false);
  const [itemToEdit, setItemToEdit]   = useState(null);

  /* Simulate async initial data fetch */
  useEffect(() => {
    const timer = setTimeout(() => {
      setMenuItems(INITIAL_ITEMS);
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  /* ── Search ─────────────────────────────────────────────────────── */
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      logAnalyticsEvent(ANALYTICS_ACTIONS.SEARCH, { query: query.trim() });
    }
  };

  const handleSearchClear = () => setSearchQuery('');

  /* ── Form modal ─────────────────────────────────────────────────── */
  const openAddForm = () => {
    setItemToEdit(null);
    setIsFormOpen(true);
  };

  const openEditForm = (item) => {
    setItemToEdit(item);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setItemToEdit(null);
  };

  /* ── CRUD operations ─────────────────────────────────────────────── */

  /** Add a new item — simulates async save with setTimeout */
  const handleAddItem = (sanitizedData) => {
    setIsSubmitting(true);
    setTimeout(() => {
      const newItem = { id: crypto.randomUUID(), ...sanitizedData };
      setMenuItems((prev) => [newItem, ...prev]);
      setIsSubmitting(false);
      closeForm();
      logAnalyticsEvent(ANALYTICS_ACTIONS.ADD_ITEM, { itemName: sanitizedData.name });
    }, 800);
  };

  /** Edit an existing item — simulates async save with setTimeout */
  const handleEditItem = (sanitizedData) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === itemToEdit.id ? { ...item, ...sanitizedData } : item
        )
      );
      setIsSubmitting(false);
      closeForm();
      logAnalyticsEvent(ANALYTICS_ACTIONS.EDIT_ITEM, { itemId: itemToEdit.id, itemName: sanitizedData.name });
    }, 800);
  };

  /** Route form submission to add or edit based on mode */
  const handleFormSubmit = (sanitizedData) => {
    if (itemToEdit) {
      handleEditItem(sanitizedData);
    } else {
      handleAddItem(sanitizedData);
    }
  };

  /** Delete an item — simulates async operation with setTimeout */
  const handleDeleteItem = (id) => {
    const item = menuItems.find((i) => i.id === id);
    setDeletingId(id);
    setTimeout(() => {
      setMenuItems((prev) => prev.filter((i) => i.id !== id));
      setDeletingId(null);
      logAnalyticsEvent(ANALYTICS_ACTIONS.DELETE_ITEM, { itemId: id, itemName: item?.name });
    }, 600);
  };

  /* ── Derived state ────────────────────────────────────────────────── */
  const filteredItems = filterItems(menuItems, searchQuery);

  /* ── Render ───────────────────────────────────────────────────────── */
  return (
    <div className="app">
      {/* Skip-to-content link for keyboard / screen-reader users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ── Header ── */}
      <header className="header" role="banner">
        <div className="header__inner">
          <div className="header__brand">
            {/* Logo icon */}
            <span className="header__logo" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 11l19-9-9 19-2-8-8-2z" />
              </svg>
            </span>
            <div>
              <h1 className="header__title">Food Truck Menu</h1>
              <p className="header__subtitle">Staff Management Console</p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            onClick={openAddForm}
            disabled={isLoading}
            aria-label="Add new menu item"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Item
          </button>
        </div>
      </header>

      {/* ── Main ── */}
      <main id="main-content" className="main">
        <div className="container">

          {/* Toolbar — search + item count */}
          <div className="toolbar">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              onClear={handleSearchClear}
              disabled={isLoading}
            />
            {!isLoading && (
              <p className="toolbar__total" aria-live="polite">
                <span className="toolbar__total-count">{menuItems.length}</span>{' '}
                {menuItems.length === 1 ? 'item' : 'items'} in menu
              </p>
            )}
          </div>

          {/* Content area */}
          {isLoading ? (
            <Loading message="Loading menu items…" />
          ) : (
            <MenuList
              items={filteredItems}
              hasQuery={Boolean(searchQuery.trim())}
              onEdit={openEditForm}
              onDelete={handleDeleteItem}
              deletingId={deletingId}
              onAddNew={openAddForm}
            />
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer" role="contentinfo">
        <p className="footer__text">
          © {new Date().getFullYear()} Food Truck Menu · Staff Console
        </p>
      </footer>

      {/* ── Modal Form (conditionally rendered) ── */}
      {isFormOpen && (
        <MenuForm
          itemToEdit={itemToEdit}
          onSubmit={handleFormSubmit}
          onClose={closeForm}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
};

export default App;
