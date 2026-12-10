const fs = require('fs');
const data = fs
  .readFileSync('./input', 'utf8')
  .split('').filter(e=>e!='')

let pattern = 'roygbv'.split('')
  distance = 0

data.forEach(instruction=>{
  let destination = pattern.indexOf(instruction)
  
  if(destination == 0) {
    distance += pattern.length
  } else {
    distance += destination
    pattern = pattern.slice(destination).concat(pattern.slice(0,destination))
  }
})

console.log(distance)