import assert from 'node:assert/strict';
import test from 'node:test';

import { getGreeting } from '../src/services/greetingService.js';

const scenarios = [
  ['00:00', 'Boa noite'],
  ['04:59', 'Boa noite'],
  ['05:00', 'Bom dia'],
  ['11:59', 'Bom dia'],
  ['12:00', 'Boa tarde'],
  ['17:59', 'Boa tarde'],
  ['18:00', 'Boa noite'],
  ['23:59', 'Boa noite'],
];

for (const [time, expected] of scenarios) {
  test(`Deve retornar ${expected} às ${time}`, () => {
    const date = new Date(`2026-12-16T${time}:00-03:00`);

    const result = getGreeting(date);

    assert.equal(result.greeting, expected);
  });
}
