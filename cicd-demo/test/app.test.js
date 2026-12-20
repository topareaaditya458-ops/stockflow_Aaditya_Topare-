const test = require('node:test');
const assert = require('node:assert');
const { add, greet } = require('../src/app');

test('add() adds two numbers', () => {
    assert.strictEqual(add(2, 3), 5);
});

test('greet() returns a greeting', () => {
    assert.strictEqual(greet('ICEM'), 'Hello, ICEM!');
});