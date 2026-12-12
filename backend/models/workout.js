const mongoose = require('mongoose')

const setSchema = new mongoose.Schema({
  reps: Number,
  weight: Number,
})

const exerciseSchema = new mongoose.Schema({
  exerciseName: String,
  sets: [setSchema],
})

const workoutSchema = new mongoose.Schema(
  {
    name: String,
    exercises: [exerciseSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Workout', workoutSchema)
