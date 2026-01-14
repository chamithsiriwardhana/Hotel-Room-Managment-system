// config/db.js (ES Module)
import mysql from 'mysql2/promise'; // Use the promise version
import 'dotenv/config';

// Create the connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Check connection
pool.getConnection()
    .then(connection => {
        console.log('Connected to MySQL Database as ID ' + connection.threadId);
        connection.release();
    })
    .catch(err => {
        console.error('Database connection failed:', err.stack);
    });

// Export the pool promise wrapper
export default pool;