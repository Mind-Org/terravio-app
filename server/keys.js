const env = require("dotenv");
env.config();

module.exports = {
  pgUser: process.env.PG_USER,
  pgPassword: process.env.PG_PASSWORD,
  pgHost: process.env.PG_HOST,
  pgDatabase: process.env.PG_DB,
  pgPort: process.env.PG_PORT,
};
