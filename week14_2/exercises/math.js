// Exercise 2: module.exports vs exports
exports.add = (a, b) => a + b;          // OK: adds a property to module.exports
exports.multiply = (a, b) => a * b;

// exports = { broken: true };          // WRONG: breaks the link, nothing would be exported
