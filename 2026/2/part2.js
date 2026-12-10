const fs = require('fs');
const data = fs
  .readFileSync('./input', 'utf8')
  .split('').filter(e=>e!='')

let pattern = 'roygbv'.split('')
  distance = 0

while(data.length > 0) {
  let length = data.length
  data = data.filter(ins => ins != pattern[0])
}

console.log(distance)