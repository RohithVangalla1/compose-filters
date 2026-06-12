/**
 * Universal filter composition utility for MongoDB/CMS query builders.
 *
 * Transforms a filters object (keyed by name) into an array of filter
 * definitions with normalized inputType, default values, and null choices.
 *
 * Perfect for CMS systems (Apostrophe, Strapi, Keystone) or any MongoDB-based
 * application needing dynamic query filtering.
 *
 * @param {Object} filters - An object keyed by filter name, where each value
 *   is a filter definition object.
 * @returns {Array} An array of composed filter objects with `name` property added.
 *
 * @example
 * const composeFilters = require('compose-filters');
 *
 * const filters = {
 *   category: {
 *     label: 'Category',
 *     choices: [
 *       { label: 'Tech', value: 'tech' },
 *       { label: 'News', value: 'news' }
 *     ]
 *   },
 *   tags: {
 *     label: 'Tags',
 *     inputType: 'checkbox',
 *     choices: [
 *       { label: 'JavaScript', value: 'js' },
 *       { label: 'Node.js', value: 'node' }
 *     ]
 *   }
 * };
 *
 * const composed = composeFilters(filters);
 * // Returns array with normalized inputTypes, default values, and null options
 */
module.exports = function composeFilters(filters) {
  const composed = Object.entries(filters)
    .map(([ name, filter ]) => ({
      name,
      ...filter,
      inputType: filter.inputType || 'select'
    }));

  // Add a null choice if not already added or set to `required`
  composed.forEach((filter) => {
    if (Array.isArray(filter.choices)) {
      if (
        !filter.required &&
        !filter.choices.find((choice) => choice.value === null)
      ) {
        filter.def = null;
        filter.choices = filter.inputType === 'checkbox'
          ? filter.choices
          : filter.choices.concat({
            value: null,
            label: 'apostrophe:none'
          });
      }
    } else {
      // Dynamic choices from the REST API, but
      // we need a label for "no opinion"
      filter.nullLabel = filter.inputType === 'radio'
        ? 'apostrophe:any'
        : 'apostrophe:filterMenuChooseOne';
    }
    if (filter.inputType === 'checkbox') {
      filter.def = [];
    }
  });

  return composed;
};
