// Run with node --test tests/muscle-map.test.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const catalogue = JSON.parse(read('index.html').match(/const exerciseCatalogByGroup=(\{[\s\S]*?\n\});/)[1]);
const api = vm.runInNewContext(read('muscle-data.js')+';({validateCatalogue,muscleTotals,customMuscles,muscleLevel,muscleNames})');
test('every Sport exercise has a valid profile and every muscle has an SVG region',()=>{
  api.validateCatalogue(Object.assign({},...Object.values(catalogue)));
  const svg=read('muscle-anatomy.js');
  for(const key of Object.keys(api.muscleNames))assert.ok(svg.includes('data-region="'+key+'"'),key);
});
test('completed sets, inclusive date boundaries and fixed intensity',()=>{
  const ex={id:'developpe_couche_a_la_barre',sets:[{reps:8},{reps:6},{reps:0},{}]};
  const sessions=['2026-12-01','2026-12-02','2026-12-09'].map(date=>({date,kind:'program',exercises:[ex]}));
  const result=days=>api.muscleTotals(sessions,[],'2026-12-08',days);
  assert.equal(result(7).pec.primary,2);
  assert.equal(result(7).tri.secondary,2);
  assert.equal(result(7).ant.total,1);
  assert.equal(result(30).pec.total,4);
  assert.equal(api.muscleLevel(1),1);
  assert.equal(api.customMuscles({group:'Dos'}),null);
  assert.equal(api.customMuscles({group:'Biceps'}).bi,1);
});
