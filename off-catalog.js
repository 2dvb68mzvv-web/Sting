// Open Food Facts (ODbL): https://world.openfoodfacts.org/data
const stingProducts = (() => {
  const cache = new Map();
  const url = new URL('off-fr-v1/', document.currentScript.src);

  function load(file) {
    if (cache.has(file)) {
      const request = cache.get(file);
      cache.delete(file);
      cache.set(file, request);
      return request;
    }
    const request = fetch(new URL(file + '.json', url)).then(response => {
      if (!response.ok) throw new Error('Catalogue local indisponible');
      return response.json();
    }).catch(error => {
      if (cache.get(file) === request) cache.delete(file);
      throw error;
    });
    cache.set(file, request);
    if (cache.size > 16) cache.delete(cache.keys().next().value);
    return request;
  }

  function parse(row) {
    const [code, name, brand, kcal, protein, carbs, fat, portion = ''] = row;
    return {code, name, brand, portion, v: [kcal, protein, carbs, fat]};
  }

  async function search(terms, words) {
    if (!terms[0]) return [];
    const prefix = terms[0].slice(0, 3);
    const index = await load('index');
    if (!index.names.includes(prefix)) return [];
    const rows = await load('name-' + prefix);
    return rows.filter(row => {
      const candidates = words(row[1]).concat(words(row[2]));
      if (!candidates[0].startsWith(terms[0])) return false;
      let next = 1;
      for (const term of terms.slice(1)) {
        while (next < candidates.length && !candidates[next].startsWith(term)) next++;
        if (next === candidates.length) return false;
        next++;
      }
      return true;
    }).map(parse);
  }

  async function byCode(code) {
    const index = await load('index');
    const keys = [code];
    if (code.length === 12) keys.push('0' + code);
    if (code.length === 13 && code.startsWith('0')) keys.push(code.slice(1));
    if (code.length === 14 && code.startsWith('0')) keys.push(code.slice(1));
    for (const key of keys) {
      const suffix = key.slice(-3);
      if (!index.codes.includes(suffix)) continue;
      const codes = await load('code-' + suffix);
      const entry = codes[key];
      if (entry === null) return {excluded: true};
      if (entry) {
        const [prefix, position] = entry;
        const row = (await load('name-' + prefix))[position];
        if (row?.[0] !== key) throw new Error('Catalogue local incohérent');
        return {product: parse(row)};
      }
    }
    return {};
  }

  return {search, byCode};
})();
