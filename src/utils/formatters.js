// FILE: src/utils/formatters.js
// helper functions for formatting

export function fmtNumber(n){
  return n.toLocaleString() // adds commas to large numbers
}

export function fmtArea(a){
  return `${a} km²` // append km² unit
}
