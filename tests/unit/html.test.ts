import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { html } from '../../src/html.ts';

test('template values remain text and quoted attributes, including markup-like input', () => {
  const value = '"><img src=x onerror="alert(1)">&\'';
  const container = new JSDOM().window.document.createElement('div');
  container.innerHTML = html`<a title="${value}" aria-expanded="${false}">${value}</a>`.value;
  assert.equal(container.querySelector('img'), null);
  assert.equal(container.querySelector('a')?.getAttribute('title'), value);
  assert.equal(container.querySelector('a')?.textContent, value);
  assert.equal(container.querySelector('a')?.getAttribute('aria-expanded'), 'false');
});

test('nested templates and lists preserve their structure without treating text as markup', () => {
  const container = new JSDOM().window.document.createElement('div');
  container.innerHTML = html`<ul>${['A & B', '<C>'].map(value => html`<li>${value}</li>`)}${null}</ul>`.value;
  assert.deepEqual([...container.querySelectorAll('li')].map(item => item.textContent), ['A & B', '<C>']);
  assert.equal(container.querySelector('c'), null);
});
