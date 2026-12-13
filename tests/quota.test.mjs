import assert from 'node:assert/strict';
import { test } from 'node:test';
import { quotaForModels } from '../bundle/quota.mjs';

test('billing follows the selected provider, even for identical model names', () => {
  assert.deepEqual(quotaForModels({
    default: { provider: 'deepseek-official', model: 'pro', account: 'private' },
    groups: [
      { id: 'deepseek-official', models: [{ id: 'pro' }] },
      { id: 'alias', provider: 'deepseek-account', models: [{ id: 'pro' }] },
      { id: 'other', models: [{ id: 'pro' }] },
    ],
  }), { mode: 'api', groups: [], modelModes: {
    'deepseek-official/pro': 'api', 'deepseek-account/pro': 'account', 'other/pro': 'unknown',
  } });
  assert.deepEqual(quotaForModels({}), { mode: 'unknown', groups: [], modelModes: {} });
});
