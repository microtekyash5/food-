/**
 * validation.js
 * Pure validation helpers for the Menu Item form.
 * Returns an errors object; empty object means all fields are valid.
 */

const PRICE_REGEX = /^\d+(\.\d{1,2})?$/;

/**
 * Validates a single menu-item form payload.
 *
 * @param {Object} fields - Form field values.
 * @param {string} fields.name        - Item name.
 * @param {string} fields.category    - Category selection.
 * @param {string} fields.price       - Price as a string.
 * @param {string} fields.description - Item description.
 * @param {string} fields.availability - 'available' | 'unavailable'.
 *
 * @returns {Object} errors - Keyed by field name; value is the error message string.
 */
export const validateMenuItemForm = ({ name, category, price, description, availability }) => {
  const errors = {};

  // --- name ---
  if (!name || name.trim() === '') {
    errors.name = 'Item name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Item name must be at least 2 characters.';
  } else if (name.trim().length > 80) {
    errors.name = 'Item name must not exceed 80 characters.';
  }

  // --- category ---
  if (!category || category.trim() === '') {
    errors.category = 'Category is required.';
  }

  // --- price ---
  if (price === '' || price === null || price === undefined) {
    errors.price = 'Price is required.';
  } else if (!PRICE_REGEX.test(String(price).trim())) {
    errors.price = 'Price must be a valid positive number (e.g. 9.99).';
  } else if (parseFloat(price) < 0) {
    errors.price = 'Price cannot be negative.';
  } else if (parseFloat(price) === 0) {
    errors.price = 'Price must be greater than zero.';
  } else if (parseFloat(price) > 9999.99) {
    errors.price = 'Price must be less than 10,000.';
  }

  // --- description ---
  if (!description || description.trim() === '') {
    errors.description = 'Description is required.';
  } else if (description.trim().length < 5) {
    errors.description = 'Description must be at least 5 characters.';
  } else if (description.trim().length > 300) {
    errors.description = 'Description must not exceed 300 characters.';
  }

  // --- availability ---
  const VALID_AVAILABILITY = ['available', 'unavailable'];
  if (!availability || !VALID_AVAILABILITY.includes(availability)) {
    errors.availability = 'Please select a valid availability status.';
  }

  return errors;
};

/**
 * Utility — checks whether an errors object is empty (i.e. form is valid).
 *
 * @param {Object} errors
 * @returns {boolean}
 */
export const isFormValid = (errors) => Object.keys(errors).length === 0;
