// The Host exposes provider identity, not a verified balance or reset schedule.
function modeFor(provider) {
  if (provider === 'deepseek-official') return 'api';
  if (provider === 'deepseek-account') return 'account';
  return 'unknown';
}

export function quotaForModels(catalog) {
  const modelModes = {};
  const add = (provider, model) => {
    if (typeof provider !== 'string' || !provider || typeof model !== 'string' || !model) return;
    modelModes[provider + '/' + model] = modeFor(provider);
  };
  add(catalog?.default?.provider, catalog?.default?.model);
  for (const group of catalog?.groups ?? []) {
    for (const model of group.models ?? []) add(group.provider ?? group.id, model.id);
  }
  return { mode: modeFor(catalog?.default?.provider), groups: [], modelModes };
}
