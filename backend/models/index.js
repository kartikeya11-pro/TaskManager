const sequelize = require('../config/database');
const User = require('./user');
const Task = require('./task');

// Relationships
User.hasMany(Task, {
  foreignKey: 'user_id',
  onDelete: 'CASCADE',
  as: 'tasks',
});

Task.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

module.exports = {
  sequelize,
  User,
  Task,
};
