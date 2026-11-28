import assert from 'node:assert/strict';
import test from 'node:test';
import { checkGmailTokenInfo } from './gmail';

test('Gmail connection test passes on a send-only token (no read-mail scope needed)', () => {
  const ok = checkGmailTokenInfo({
    scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/userinfo.email',
    email: 'support@example.com',
  });
  assert.equal(ok.emailAddress, 'support@example.com');
});

test('Gmail connection test fails when sending was not approved', () => {
  assert.throws(
    () => checkGmailTokenInfo({ scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/spreadsheets' }),
    /missing the gmail\.send permission/,
  );
});
