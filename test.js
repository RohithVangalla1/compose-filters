const composeFilters = require('./index');

// Test 1: Basic select filter
const test1 = composeFilters({
  category: {
    label: 'Category',
    choices: [
      { label: 'Tech', value: 'tech' },
      { label: 'News', value: 'news' }
    ]
  }
});

console.assert(test1[0].inputType === 'select', 'Should default to select');
console.assert(test1[0].def === null, 'Should have null default');
console.assert(test1[0].choices.length === 3, 'Should add null choice');
console.log('✓ Test 1 passed: Basic select filter');

// Test 2: Required filter (no null option)
const test2 = composeFilters({
  status: {
    label: 'Status',
    required: true,
    choices: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' }
    ]
  }
});

console.assert(test2[0].choices.length === 2, 'Required filter should not add null option');
console.log('✓ Test 2 passed: Required filter');

// Test 3: Checkbox filter
const test3 = composeFilters({
  tags: {
    label: 'Tags',
    inputType: 'checkbox',
    choices: [
      { label: 'JavaScript', value: 'js' },
      { label: 'Node.js', value: 'node' }
    ]
  }
});

console.assert(test3[0].inputType === 'checkbox', 'Should preserve checkbox inputType');
console.assert(Array.isArray(test3[0].def) && test3[0].def.length === 0, 'Checkbox should have empty array default');
console.assert(test3[0].choices.length === 2, 'Checkbox should not add null option');
console.log('✓ Test 3 passed: Checkbox filter');

// Test 4: Radio filter with dynamic choices
const test4 = composeFilters({
  author: {
    label: 'Author',
    inputType: 'radio'
    // No choices array - simulates dynamic REST API choices
  }
});

console.assert(test4[0].nullLabel === 'apostrophe:any', 'Radio should have "any" null label');
console.log('✓ Test 4 passed: Radio with dynamic choices');

// Test 5: Multiple filters
const test5 = composeFilters({
  category: { label: 'Category', choices: [{ label: 'A', value: 'a' }] },
  status: { label: 'Status', choices: [{ label: 'B', value: 'b' }] }
});

console.assert(test5.length === 2, 'Should compose multiple filters');
console.assert(test5[0].name === 'category', 'Should add name property');
console.assert(test5[1].name === 'status', 'Should add name property');
console.log('✓ Test 5 passed: Multiple filters');

console.log('\n✅ All tests passed!');
