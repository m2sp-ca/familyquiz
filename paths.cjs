const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const page=fs.readFileSync(__dirname+'/index.html','utf8')
const source=page.split('<script>')[1].split('</script>')[0]
const answers='BABABABABA'
assert.doesNotMatch(source,/fetch\(|XMLHttpRequest|localStorage|sessionStorage|document.cookie|sendBeacon|WebSocket/)
class Node {constructor(tag){this.tag=tag;this.list=[]}append(...x){this.list.push(...x)}replaceChildren(){this.list=[]}focus(){focus=this}}
let focus,stage=new Node('stage'),bar=new Node('progress')
const document={querySelector:s=>s==='#stage'?stage:bar,createElement:s=>new Node(s)}
vm.runInNewContext(source,{document},{timeout:1000})
const next=()=>stage.list.find(x=>x.id==='next').onclick()
for(let path=0;path<1024;path++){
 let expected=0
 for(let j=0;j<10;j++){
  let options=stage.list.filter(x=>x.tag==='button'),k=+(answers[j]==='B'),pick=(path>>j)&1
  assert.equal(options.length,2);assert.equal(bar.value,j);assert.ok(options[k].textContent.startsWith(answers[j]))
  options[pick].onclick();options[1-pick].onclick()
  expected+=+(k===pick)
  assert.equal(options[k].className,'right');assert.ok(options.every(x=>x.disabled))
  assert.equal(bar.value,j+1);assert.equal(focus.id,'feedback')
  assert.equal(stage.list.filter(x=>x.id==='next').length,1);next()
 }
 assert.equal(focus.textContent,expected+' of 10 safe choices');next();assert.equal(bar.value,0)
}
console.log('All 1,024 answer paths passed, including focus targets, duplicate input, score and restart.')
