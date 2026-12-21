import { test } from 'node:test';
import assert from 'node:assert/strict';
import { price } from '../src/price.js';

test('one started hour on a city bike', () => {
  assert.equal(price({ minutes: 30, type: 'city' }), 4);
});

test('every started hour counts', () => {
  assert.equal(price({ minutes: 61, type: 'ebike' }), 14);
});

test('helmet is added after the member discount', () => {
  assert.equal(price({ minutes: 60, type: 'cargo', member: true, helmet: true }), 9.2);
});

test('unknown bike type is rejected', () => {
  assert.throws(() => price({ minutes: 10, type: 'tandem' }), /Unknown bike type/);
});
