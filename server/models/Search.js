import mongoose from 'mongoose'

const searchSchema = new mongoose.Schema(
  {
    query: {
      type: String,
      required: true,
      trim: true,
    },
    resultsCount: {
      type: Number,
      default: 0,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
)

searchSchema.index({ query: 1, timestamp: -1 })

const Search = mongoose.model('Search', searchSchema)

export default Search
