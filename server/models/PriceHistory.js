import mongoose from 'mongoose';

/**
 * PriceHistory Model
 * Tracks price changes for products over time
 */
const priceHistorySchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true,
      index: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    platform: {
      type: String,
      required: true,
      enum: ['Amazon', 'Flipkart', 'Myntra', 'Online Retailer'],
    },
    price: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    trackedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
priceHistorySchema.index({ productId: 1, platform: 1, trackedAt: -1 });

// Static method to get price trend
priceHistorySchema.statics.getPriceTrend = async function(productId, platform, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const history = await this.find({
    productId,
    platform,
    trackedAt: { $gte: startDate }
  }).sort({ trackedAt: 1 });

  return history;
};

// Static method to get lowest price in period
priceHistorySchema.statics.getLowestPrice = async function(productId, platform, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const result = await this.findOne({
    productId,
    platform,
    trackedAt: { $gte: startDate }
  }).sort({ price: 1 });

  return result;
};

// Static method to get price statistics
priceHistorySchema.statics.getPriceStats = async function(productId, platform, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const stats = await this.aggregate([
    {
      $match: {
        productId,
        platform,
        trackedAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: null,
        lowest: { $min: '$price' },
        highest: { $max: '$price' },
        average: { $avg: '$price' },
        current: { $last: '$price' },
        count: { $sum: 1 }
      }
    }
  ]);

  return stats[0] || null;
};

const PriceHistory = mongoose.model('PriceHistory', priceHistorySchema);

export default PriceHistory;
