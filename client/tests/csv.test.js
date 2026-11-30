import { test } from 'node:test';
import assert from 'node:assert/strict';
import { csvText } from '../src/utils/csv.js';

test('CSV quotes text and preserves commas, quotes and embedded line breaks', () => {
  assert.equal(csvText('coffee, "large"'), '"coffee, ""large"""');
  assert.equal(csvText('line 1\nline 2'), '"line 1\nline 2"');
  assert.equal(csvText(null), '""');
});

test('CSV guards text that could be interpreted as a spreadsheet formula', () => {
  for (const value of ['=1+1', '+2', '-3', '@SUM(A1)', '  =1', '\tplain', '\rtext', '\ntext', '＝1']) {
    assert.equal(csvText(value), '"\'' + value + '"');
  }
  assert.equal(csvText('ordinary + text'), '"ordinary + text"');
});
