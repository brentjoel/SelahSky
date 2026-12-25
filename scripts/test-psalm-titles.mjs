import assert from 'node:assert/strict';
import test from 'node:test';
import bsb from '../data/verses/bsb.json' with { type: 'json' };
import { bsbPsalmTitles, withoutPsalmTitle } from './psalm-titles.mjs';

test('BSB psalms open with the verse, not the title', () => {
  const opening = /^(For the choirmaster|(A|An) (Psalm|Maskil|Miktam|song|Song|prayer|Prayer)|Of (David|Asaph|Solomon|the sons)|According to)\b/;
  const firstVerses = Object.keys(bsb).filter(reference => /^Psalm \d+:1(-|$)/.test(reference));
  assert.ok(firstVerses.length >= Object.keys(bsbPsalmTitles).length);
  for (const reference of firstVerses) assert.doesNotMatch(bsb[reference], opening, reference);
  assert.ok(bsb['Psalm 23:1-3'].startsWith('The LORD is my shepherd; I shall not want.'));
  assert.ok(bsb['Psalm 62:1-2'].startsWith('In God alone my soul finds rest;'));
});

test('only an exact known title is removed, once', () => {
  for (const [verse, title] of Object.entries(bsbPsalmTitles)) {
    assert.equal(withoutPsalmTitle(verse, `${title}TEST_VERSE`), 'TEST_VERSE');
    assert.equal(withoutPsalmTitle(verse, 'TEST_VERSE'), 'TEST_VERSE');
  }
  assert.equal(withoutPsalmTitle('Psalm 23:2', 'A Psalm of David. TEST'), 'A Psalm of David. TEST');
});
