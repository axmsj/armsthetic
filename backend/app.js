const express = require('express')
const app = express()
const usersRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const middleware = require('./utils/middleware')

app.use(express.json())
app.use(middleware.tokenExtractor)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Armsthetic API is running',
  })
})

app.get('/api/protected', middleware.userExtractor, (req, res) => {
  res.status(200).json({
    message: 'You are authenticated!',
    userId: req.userId,
  })
})

app.get(
  '/api/trainer-only',
  middleware.userExtractor,
  middleware.trainerOnly,
  (req, res) => {
    res.status(200).json({
      message: 'Welcome, Trainer',
      userId: req.userId,
      role: req.userRole,
    })
  },
)

app.use(middleware.errorHandler)

module.exports = app
