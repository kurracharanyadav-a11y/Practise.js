// Q1 - var re-assignment
var a = 10;
a = 15;
console.log("Q1:", a);        // 15

// Q2 - let re-declaration (will throw error)
let b = 20;
// let b = 30;  ← SyntaxError if uncommented

// Q3 - const
const c = 50;
console.log("Q3:", c);        // 50

// Q4 - const re-assignment (will throw error)
// const x = 10;
// x = 20;   ← TypeError if uncommented

// Q5 - var re-declaration
var p = 5;
var p = 10;
console.log("Q5:", p);        // 10