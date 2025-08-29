const router = require('express').Router()
const { ReadList, User } = require('../models')

const { tokenExtractor } = require('../util/middleware')

router.post('/', async (req, res) => {
  const blogToAdd = await ReadList.create(req.body)
  res.json(blogToAdd)
})

router.put('/:id', tokenExtractor, async (req, res) => {
  const blogInList = await ReadList.findByPk(req.params.id)
  const user = await User.findByPk(req.decodedToken.id)

  if (!blogInList) {
    return res.status(404).end
  }

  if (blogInList.userId !== user.id) {
    return res.status(403).end()
  }
  
  blogInList.read = req.body.read
  await blogInList.save()
  res.json(blogInList) 
})

module.exports = router