const fs = require('fs');
const data = fs
  .readFileSync('./input', 'utf8')
  .split(/\n/).filter(e=>e!='')
  .map(id=>parseInt(id))

let ids = []
data.forEach(index => {
  if (Number.isInteger(ids[index])) {
    ids[index]++
  } else {
    ids[index] = 1 
  }
});

ids = ids.map((e,i)=>{
  return {
    index: i,
    value: e
  }
}).filter(e=>Number.isInteger(e.value))
ids.sort((a,b)=>a.value-b.value)
let top = ids.slice(0,3),
  bottom = ids.slice(-3)

console.log(`top: ${top.reduce((acc,e)=>(acc*=e.index),1)}`)
console.log(`top: ${bottom.reduce((acc,e)=>(acc*=e.index),1)}`)
