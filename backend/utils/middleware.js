const jwt = require('jsonwebtoken')
const User = require('../models/user')

const tokenExtractor = (req, res, next) => {
  const authorization = req.get('authorization')

  if (authorization && authorization.startsWith('Bearer ')) {
    req.token = authorization.substring(7)
  }

  next()
}

const userExtractor = async (req, res, next) => {
  try {
    if (!req.token) {
      return res.status(401).json({
        error: 'token invalid',
      })
    }

    const decodedToken = jwt.verify(req.token, process.env.SECRET)
    if (!decodedToken.id) {
      return res.status(401).json({ error: 'token invalid' })
    }

    const user = await User.findById(decodedToken.id)

    if (!user) {
      return res.status(401).json({ error: 'token invalid' })
    }

    req.userId = user._id.toString()
    req.userRole = user.role
    next()
  } catch (err) {
    next(err)
  }
}

const trainerOnly = (req, res, next) => {
  if (req.userRole !== 'trainer') {
    return res.status(403).json({
      error: 'Trainer access required',
    })
  }
  next()
}

const errorHandler = (err, req, res, next) => {
  console.error(err)

  if (err.code === 11000) {
    return res.status(409).json({
      error: 'Registration could not be completed with the current information',
    })
  } else if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'token invalid' })
  } else if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      error: 'token expired',
    })
  }

  return res.status(500).json({
    error: 'An unexpected server error occurred',
  })
}

module.exports = { errorHandler, tokenExtractor, userExtractor, trainerOnly }
