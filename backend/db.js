const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost:3307',
  user: 'root', // Default XAMPP user
  password: '', // Default XAMPP password (empty)
  database: 'school_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool.promise();
