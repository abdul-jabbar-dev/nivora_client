import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, isValidSession, checkLogin } from '../src/lib/adminSession.ts';

const env = { ADMIN_EMAIL: 'boss@test.local', ADMIN_PASSWORD: 'correct horse', ADMIN_SECRET: 'x'.repeat(32) };

test('only a cookie signed with our secret opens the admin', () => {
  const good = createSession(env, 1000);
  assert.ok(isValidSession(good, env, 2000));
  for (const bad of ['true', '', undefined, good + '0', good.replace(/^\d+/, '9999999999999')]) {
    assert.equal(isValidSession(bad, env, 2000), false, String(bad));
  }
  assert.equal(isValidSession(good, { ...env, ADMIN_SECRET: 'y'.repeat(32) }, 2000), false);
  assert.equal(isValidSession(good, env, 1000 + 8 * 24 * 3600 * 1000), false);
});

test('without a proper secret nobody gets in', () => {
  for (const ADMIN_SECRET of [undefined, '', 'short', 'admin_secret_12345']) {
    assert.throws(() => createSession({ ...env, ADMIN_SECRET }, 0));
    assert.equal(isValidSession('1.abc', { ...env, ADMIN_SECRET }, 0), false);
  }
});

test('login needs the configured email and password', () => {
  assert.ok(checkLogin('boss@test.local', 'correct horse', env));
  assert.equal(checkLogin('boss@test.local', 'wrong', env), false);
  assert.equal(checkLogin(undefined, undefined, {}), false);
});
