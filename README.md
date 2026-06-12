# compose-filters

> Universal filter composition utility for MongoDB/CMS query builders

[![npm version](https://img.shields.io/npm/v/@rvangall/compose-filters.svg)](https://www.npmjs.com/package/@rvangall/compose-filters)
[![Downloads](https://img.shields.io/npm/dm/@rvangall/compose-filters.svg)](https://www.npmjs.com/package/@rvangall/compose-filters)
[![License](https://img.shields.io/npm/l/@rvangall/compose-filters.svg)](https://github.com/yourusername/compose-filters/blob/main/LICENSE)

## Why?

If you're building CMS systems, admin panels, or MongoDB-based applications with dynamic filtering, you've probably written this code multiple times:

- Normalizing filter `inputType` defaults
- Adding "None" or "Any" options to select dropdowns
- Handling checkbox vs. select vs. radio button filters
- Converting filter objects to arrays with proper `name` properties

**This package eliminates that duplication.**

Originally extracted from [Apostrophe CMS](https://github.com/apostrophecms/apostrophe) ([PR #5431](https://github.com/apostrophecms/apostrophe/pull/5431)) where it was duplicated across multiple modules.

## Installation

```bash
npm install @rvangall/compose-filters
```

## Usage

```javascript
const composeFilters = require('@rvangall/compose-filters');

const filters = {
  category: {
    label: 'Category',
    choices: [
      { label: 'Technology', value: 'tech' },
      { label: 'News', value: 'news' },
      { label: 'Sports', value: 'sports' }
    ]
  },
  status: {
    label: 'Status',
    inputType: 'radio',
    required: true,
    choices: [
      { label: 'Published', value: 'published' },
      { label: 'Draft', value: 'draft' }
    ]
  },
  tags: {
    label: 'Tags',
    inputType: 'checkbox',
    choices: [
      { label: 'JavaScript', value: 'js' },
      { label: 'Node.js', value: 'node' },
      { label: 'MongoDB', value: 'mongo' }
    ]
  }
};

const composed = composeFilters(filters);
console.log(composed);
```

### Output

```javascript
[
  {
    name: 'category',
    label: 'Category',
    inputType: 'select',  // Normalized default
    def: null,            // Default value added
    choices: [
      { label: 'Technology', value: 'tech' },
      { label: 'News', value: 'news' },
      { label: 'Sports', value: 'sports' },
      { value: null, label: 'apostrophe:none' }  // Null option added
    ]
  },
  {
    name: 'status',
    label: 'Status',
    inputType: 'radio',
    required: true,
    choices: [
      { label: 'Published', value: 'published' },
      { label: 'Draft', value: 'draft' }
    ]
    // No null option added (required: true)
  },
  {
    name: 'tags',
    label: 'Tags',
    inputType: 'checkbox',
    def: [],              // Empty array default for checkboxes
    choices: [
      { label: 'JavaScript', value: 'js' },
      { label: 'Node.js', value: 'node' },
      { label: 'MongoDB', value: 'mongo' }
    ]
    // No null option for checkboxes
  }
]
```

## Features

✅ **Input Type Normalization** - Defaults to `select` if not specified  
✅ **Smart Null Handling** - Automatically adds "None"/"Any" options where appropriate  
✅ **Checkbox Support** - Special handling for multi-select checkboxes  
✅ **Required Fields** - Respects `required: true` (no null option added)  
✅ **Dynamic Choices** - Handles REST API-based choice lists  
✅ **Zero Dependencies** - Lightweight, no external dependencies  

## Use Cases

- **CMS Query Builders** (Apostrophe, Strapi, Keystone)
- **Admin Panels** with dynamic filtering
- **MongoDB Query Interfaces**
- **React/Vue Filter Components** (normalize backend filter definitions)
- **GraphQL Filter Arguments** (compose from schema definitions)

## API

### `composeFilters(filters)`

**Parameters:**
- `filters` (Object): Filter definitions keyed by filter name

**Returns:**
- Array of composed filter objects with `name` property and normalized fields

**Filter Object Properties:**
- `label` (String): Display label
- `inputType` (String): `'select'`, `'radio'`, `'checkbox'` (default: `'select'`)
- `required` (Boolean): Whether filter is required (prevents null option)
- `choices` (Array): Array of `{label, value}` objects OR dynamic via REST API
- `nullLabel` (String): Custom label for null option (dynamic choices only)

## Real-World Impact

This utility was extracted from Apostrophe CMS to eliminate code duplication across core modules. By extracting it as a standalone package:

- **Reduced maintenance burden** - Single source of truth
- **Enabled reuse** - Now available to entire JavaScript ecosystem
- **Improved testability** - Isolated, focused unit tests
- **Better documentation** - Dedicated package with examples

## Contributing

Contributions welcome! Please open an issue or PR on [GitHub](https://github.com/yourusername/compose-filters).

## License

MIT © Your Name

## Credits

Originally extracted from [Apostrophe CMS](https://github.com/apostrophecms/apostrophe) with gratitude to the Apostrophe core team.
