const fs=require('fs'),vm=require('vm'),assert=require('assert')
class Element{constructor(tag){this.tag=tag;this.children=[]} append(...x){this.children.push(...x)} replaceChildren(){this.children=[]} focus(){}}
const stage=new Element(),bar=new Element(),document={querySelector:s=>s==='#stage'?stage:bar,createElement:t=>new Element(t)}
const ctx={document};vm.runInNewContext(fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]+';this.keys=rounds.map(r=>r[5])',ctx)
function click(id){stage.children.find(el=>el.id===id).onclick()}
for(let run of [0,1]){
for(let [i,key] of ctx.keys.entries()){
let buttons=stage.children.filter(e=>e.tag==='button')
buttons[key^run].onclick();buttons[key].onclick()
assert.equal(bar.value,i+1);assert.equal(buttons[key].className,'right');assert(buttons.every(b=>b.disabled));click('next')}
assert.equal(stage.children[0].textContent,(run?0:10)+' of 10 safe choices');click('next');assert.equal(bar.value,0)}
console.log('Passed 20 choices, duplicate clicks, scores and restart.')
