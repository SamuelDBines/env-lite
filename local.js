const { config } = require('./dist/index.cjs');
config();
console.log(process.env.TEST);
console.log(process.env);
