const mongoose = require('mongoose')

const setSchema = new mongoose.Schema({
  reps: {
    type: Number,
    required: true,
    min: 1,
  },
  weight: {
    type: Number,
    required: true,
    min: 0,
  },
})

const exerciseSchema = new mongoose.Schema({
  exerciseName: {
    type: String,
    required: true,
    trim: true,
  },
  sets: {
    type: [setSchema],
    validate: {
      validator: (sets) => sets.length > 0,
      message: 'Must contain at least one set',
    },
  },
})

const workoutSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    exercises: {
      type: [exerciseSchema],
      validate: {
        validator: (exercises) => exercises.length > 0,
        message: 'Workout must contain at least one exercise',
      },
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Workout', workoutSchema)
