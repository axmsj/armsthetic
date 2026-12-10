require('dotenv').config()
const loginRouter = require('express').Router()
const User = require('../models/user')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

loginRouter.post('/', async (req, res) => {
  const { username, password } = req.body ?? {}

  const normalizedUsername =
    typeof username === 'string' ? username.trim().toLowerCase() : ''

  const user = await User.findOne({ username: normalizedUsername })

  const passwordCorrect =
    user && typeof password === 'string'
      ? await bcrypt.compare(password, user.passwordHash)
      : false

  // if username or password is incorrect, display same msg for both, 401 status
  if (!(user && passwordCorrect)) {
    return res.status(401).json({
      error: 'Invalid username or password',
    })
  }

  const userForToken = {
    username: user.username,
    id: user._id.toString(),
    role: user.role,
  }

  const token = jwt.sign(userForToken, process.env.SECRET, {
    expiresIn: 60 * 60,
  })

  res.status(200).send({
    token,
    username: user.username,
    role: user.role,
    id: user._id.toString(),
  })
})

module.exports = loginRouter
