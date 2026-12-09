const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
test('chaque exercice officiel possède une fiche et une illustration ou une absence déclarée',()=>{
  const catalog=JSON.parse(read('index.html').match(/const exerciseCatalogByGroup=(\{[\s\S]*?\n\});/)[1]);
  const ids=Object.keys(Object.assign({},...Object.values(catalog))).sort();
  const data=vm.runInNewContext(read('movement-data.js')+';movementData');
  assert.deepEqual(Object.keys(data).sort(),ids);
  const credits=read('movements/CREDITS.txt'),missing=[],unique=new Set();
  for(const id of ids){
    const row=data[id];
    for(const field of ['gear','cue','mistake','art'])assert.ok(row[field],id+' '+field);
    if(row.art==='-'){missing.push(id);continue}
    const svg=read('movements/'+id+'.svg');
    assert.match(svg,/<svg\b/);assert.match(svg,/<path\b/);
    assert.ok(credits.includes(id+' — '),id);
    assert.ok(!unique.has(svg),'Illustration dupliquée : '+id);unique.add(svg);
  }
  console.info(unique.size+' exercices illustrés ; '+missing.length+' sans illustration : '+missing.join(', '));
});
