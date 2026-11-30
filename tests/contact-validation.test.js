import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROJECT_TYPES, validateContact } from '../shared/contact.js';

test('accepts a complete enquiry and normalises it', () => {
  const r = validateContact({ name: '  Asha K ', email: 'Asha@Example.com', projectType: PROJECT_TYPES[1], message: 'Hi' });
  assert.equal(r.ok, true);
  assert.equal(r.value.name, 'Asha K');
  assert.equal(r.value.email, 'asha@example.com');
});

test('defaults the project type when it is missing', () => {
  const r = validateContact({ name: 'Asha', email: 'a@b.co' });
  assert.equal(r.value.projectType, PROJECT_TYPES[0]);
});

test('rejects a short name, a bad email and an unknown project type', () => {
  const r = validateContact({ name: 'A', email: 'nope', projectType: 'Something else' });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ['email', 'name', 'projectType']);
});

test('rejects an overly long message', () => {
  const r = validateContact({ name: 'Asha', email: 'a@b.co', message: 'x'.repeat(5001) });
  assert.ok(r.errors.message);
});
