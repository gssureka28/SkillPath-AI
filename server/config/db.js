const mysql = require('mysql2/promise');

let pool = null;
let usingDemoStore = false;

async function initDatabase() {
  if (process.env.USE_DEMO_DB === 'true') {
    usingDemoStore = true;
    console.log('[DB] Running in Demo Store mode (USE_DEMO_DB=true).');
    return;
  }

  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'skillpath_ai',
      waitForConnections: true,
      connectionLimit: 10,
      connectTimeout: 3000,
    });

    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    usingDemoStore = false;
    console.log('[DB] Connected to MySQL database:', process.env.DB_NAME || 'skillpath_ai');
  } catch (err) {
    usingDemoStore = true;
    pool = null;
    console.warn(`[DB] MySQL unavailable (${err.code || err.message}). Falling back to local Demo Store.`);
  }
}

function getPool() {
  return pool;
}

function isDemoMode() {
  return usingDemoStore;
}

module.exports = {
  initDatabase,
  getPool,
  isDemoMode,
};
