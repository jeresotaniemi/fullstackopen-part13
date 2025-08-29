const { Model, DataTypes } = require('sequelize')

const { sequelize } = require('../util/db')

class  Blog extends Model {}

Blog.init({
  id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  author: {
    type: DataTypes.TEXT,
    defaultValue: 'Unkown Author'
  },
  url: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  likes: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: {
        args: [1991],
        msg: 'Year must at least 1991'
      },
      max: {
        args: [new Date().getFullYear()],
        msg: `Year cannot be later than ${new Date().getFullYear()}`
      }
    }
  }
}, {
  sequelize,
  underscored: true,
  timestamps: true,
  modelName: 'blog'
})

module.exports = Blog