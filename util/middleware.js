const jwt = require('jsonwebtoken')
const { User, Session } = require('../models')
const { SECRET } = require('../util/config')


const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'SequelizeValidationError') {
    const messages = error.errors.map(e => e.message)
    return response.status(400).json({ error: messages.join(', ') })
  }

  if (error.name === 'SequelizeDatabaseError') {
    return response.status(400).json({ error: error.messsage})
  }

  next(error)
}

const tokenExtractor = async (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    const token = authorization.substring(7)
    try {
      console.log(token)
      req.decodedToken = jwt.verify(token, SECRET)

      const session = await Session.findOne({ where: { token } })
      if (!session) {
        return res.status(401).json({ error: 'session expired, login again' })
      }
    } catch (error){
      console.log(error)
      return res.status(401).json({ error: 'token invalid' })
    }
  } else {
    return res.status(401).json({ error: 'token missing' })
  }
  next()
}

module.exports = {
    unknownEndpoint,
    errorHandler,
    tokenExtractor
}