/**
 * MenuForm.jsx
 * Modal form used for both ADDING and EDITING a menu item.
 * All fields are validated before submission; invalid fields receive
 * red borders and inline error messages.
 * User input is sanitized before it is passed back to the parent.
 */

import { useState, useEffect, useRef } from 'react';
import { validateMenuItemForm, isFormValid } from '../utils/validation.js';
import { sanitizeInput, sanitizeNumeric } from '../utils/sanitize.js';

const CATEGORIES = [
  'Appetizers',
  'Mains',
  'Sides',
  'Desserts',
  'Beverages',
  'Specials',
];

const EMPTY_FORM = {
  name: '',
  category: '',
  price: '',
  description: '',
  availability: 'available',
};

/**
 * @param {Object}    props
 * @param {Object}    [props.itemToEdit]   - Pre-fills the form when editing.
 * @param {Function}  props.onSubmit       - Called with sanitized form data.
 * @param {Function}  props.onClose        - Closes / cancels the modal.
 * @param {boolean}   props.isSubmitting   - Shows inline loading state.
 */
const MenuForm = ({ itemToEdit, onSubmit, onClose, isSubmitting }) => {
  const isEditMode = Boolean(itemToEdit);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Focus the first field when the modal opens (accessibility)
  const firstInputRef = useRef(null);
  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Pre-fill fields when editing an existing item
  useEffect(() => {
    if (itemToEdit) {
      setFormData({
        name: itemToEdit.name || '',
        category: itemToEdit.category || '',
        price: String(itemToEdit.price) || '',
        description: itemToEdit.description || '',
        availability: itemToEdit.availability || 'available',
      });
    }
  }, [itemToEdit]);

  // Re-validate on every change so errors update as the user types
  useEffect(() => {
    if (Object.keys(touched).length > 0) {
      setErrors(validateMenuItemForm(formData));
    }
  }, [formData, touched]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark every field as touched to trigger full validation display
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);

    const validationErrors = validateMenuItemForm(formData);
    setErrors(validationErrors);

    if (!isFormValid(validationErrors)) return;

    // Sanitize all text fields before handing off to parent
    const sanitized = {
      name: sanitizeInput(formData.name),
      category: sanitizeInput(formData.category),
      price: parseFloat(sanitizeNumeric(formData.price)).toFixed(2),
      description: sanitizeInput(formData.description),
      availability: formData.availability,
    };

    onSubmit(sanitized);
  };

  // Trap focus inside the modal for keyboard accessibility
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  const getFieldClass = (field) => {
    const hasError = touched[field] && errors[field];
    return `form__input${hasError ? ' form__input--error' : ''}`;
  };

  return (
    /* Backdrop */
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <div className="modal">
        {/* Header */}
        <div className="modal__header">
          <h2 id="modal-title" className="modal__title">
            {isEditMode ? 'Edit Menu Item' : 'Add New Menu Item'}
          </h2>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close form"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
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
        </div>

        {/* Form */}
        <form
          className="form"
          onSubmit={handleSubmit}
          noValidate
          aria-label={isEditMode ? 'Edit menu item form' : 'Add menu item form'}
        >
          {/* Item Name */}
          <div className="form__group">
            <label htmlFor="name" className="form__label">
              Item Name <span aria-hidden="true" className="form__required">*</span>
            </label>
            <input
              ref={firstInputRef}
              id="name"
              name="name"
              type="text"
              className={getFieldClass('name')}
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. BBQ Pulled Pork Slider"
              maxLength={80}
              aria-required="true"
              aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
              aria-invalid={!!(touched.name && errors.name)}
              autoComplete="off"
            />
            {touched.name && errors.name && (
              <span id="name-error" className="form__error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          {/* Category */}
          <div className="form__group">
            <label htmlFor="category" className="form__label">
              Category <span aria-hidden="true" className="form__required">*</span>
            </label>
            <select
              id="category"
              name="category"
              className={getFieldClass('category')}
              value={formData.category}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-describedby={errors.category && touched.category ? 'category-error' : undefined}
              aria-invalid={!!(touched.category && errors.category)}
            >
              <option value="">Select a category…</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {touched.category && errors.category && (
              <span id="category-error" className="form__error" role="alert">
                {errors.category}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="form__group">
            <label htmlFor="price" className="form__label">
              Price ($) <span aria-hidden="true" className="form__required">*</span>
            </label>
            <input
              id="price"
              name="price"
              type="text"
              inputMode="decimal"
              className={getFieldClass('price')}
              value={formData.price}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. 12.99"
              aria-required="true"
              aria-describedby={errors.price && touched.price ? 'price-error' : undefined}
              aria-invalid={!!(touched.price && errors.price)}
              autoComplete="off"
            />
            {touched.price && errors.price && (
              <span id="price-error" className="form__error" role="alert">
                {errors.price}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="form__group">
            <label htmlFor="description" className="form__label">
              Description <span aria-hidden="true" className="form__required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className={`${getFieldClass('description')} form__textarea`}
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Brief description of the item…"
              maxLength={300}
              rows={3}
              aria-required="true"
              aria-describedby={errors.description && touched.description ? 'description-error' : undefined}
              aria-invalid={!!(touched.description && errors.description)}
            />
            <span className="form__char-count" aria-live="polite">
              {formData.description.length}/300
            </span>
            {touched.description && errors.description && (
              <span id="description-error" className="form__error" role="alert">
                {errors.description}
              </span>
            )}
          </div>

          {/* Availability */}
          <div className="form__group">
            <fieldset className="form__fieldset">
              <legend className="form__label">
                Availability <span aria-hidden="true" className="form__required">*</span>
              </legend>
              <div className="form__radio-group">
                <label className="form__radio-label">
                  <input
                    type="radio"
                    name="availability"
                    value="available"
                    checked={formData.availability === 'available'}
                    onChange={handleChange}
                    aria-label="Available"
                  />
                  <span className="form__radio-text">Available</span>
                </label>
                <label className="form__radio-label">
                  <input
                    type="radio"
                    name="availability"
                    value="unavailable"
                    checked={formData.availability === 'unavailable'}
                    onChange={handleChange}
                    aria-label="Unavailable"
                  />
                  <span className="form__radio-text">Unavailable</span>
                </label>
              </div>
              {touched.availability && errors.availability && (
                <span className="form__error" role="alert">
                  {errors.availability}
                </span>
              )}
            </fieldset>
          </div>

          {/* Actions */}
          <div className="form__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
              disabled={isSubmitting}
              aria-label="Cancel and close form"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
              aria-label={isEditMode ? 'Save changes to menu item' : 'Add menu item'}
            >
              {isSubmitting
                ? 'Saving…'
                : isEditMode
                ? 'Save Changes'
                : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MenuForm;
