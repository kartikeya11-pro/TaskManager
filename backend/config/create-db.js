const mysql = require('mysql2/promise');
require('dotenv').config();

const createDatabases = async () => {
  const connectionConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'Akash@3011',
  };

  try {
    const connection = await mysql.createConnection(connectionConfig);
    console.log('Connected to MySQL server for initialization...');

    const dbName = process.env.DB_NAME || 'taskmanager_db';
    const testDbName = `${dbName}_test`;

    // Create Main Database
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`Database "${dbName}" checked/created successfully.`);

    // Create Test Database
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${testDbName}\`;`);
    console.log(`Database "${testDbName}" checked/created successfully.`);

    await connection.end();
    console.log('Database initialization completed.');
    process.exit(0);
  } catch (error) {
    console.error('Failed to initialize database schemas:', error);
    process.exit(1);
  }
};

createDatabases();
