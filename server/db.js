const keys = require("./keys");
const Pool = require("pg").Pool;

const pool = new Pool({
  user: keys.pgUser,
  password: keys.pgPassword,
  host: keys.pgHost,
  database: keys.pgDatabase,
  port: keys.pgPort,
});

module.exports = pool;
