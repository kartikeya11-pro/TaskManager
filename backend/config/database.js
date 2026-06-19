const { Sequelize } = require('sequelize');
require('dotenv').config();

const env = process.env.NODE_ENV || 'development';
const dbName = env === 'test' 
  ? `${process.env.DB_NAME || 'taskmanager_db'}_test` 
  : (process.env.DB_NAME || 'taskmanager_db');

const sequelize = new Sequelize(
  dbName,
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'Akash@3011',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false, // Set to console.log to see SQL queries
    define: {
      timestamps: true,
      underscored: true, // Use snake_case in DB
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;
