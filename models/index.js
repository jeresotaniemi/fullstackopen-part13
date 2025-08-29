const Blog = require('./blog')
const User = require('./user')
const ReadList = require('./readlist')
const Session = require('./session')

User.hasMany(Blog)
Blog.belongsTo(User)

User.belongsToMany(Blog, { through: ReadList, as: 'readings' })
Blog.belongsToMany(User, { through: ReadList, as: 'readinglists' })

User.hasMany(Session)
Session.belongsTo(User)

module.exports = {
    Blog, User, ReadList, Session
}