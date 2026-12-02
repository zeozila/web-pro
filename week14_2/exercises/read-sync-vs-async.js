// Exercise 1: readFileSync blocks, readFile does not
const fs = require('fs');

console.log('1. before reading');
const text = fs.readFileSync(__filename, 'utf8');      // waits here until done
console.log('2. sync read finished:', text.length, 'characters');

fs.readFile(__filename, 'utf8', (err, data) => {      // starts, then moves on
  if (err) return console.error(err);
  console.log('4. async read finished:', data.length, 'characters');
});

console.log('3. this prints BEFORE the async read finishes');
