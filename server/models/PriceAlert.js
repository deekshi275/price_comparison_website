import mongoose from 'mongoose';

/**
 * PriceAlert Model
 * Tracks price drop alerts for products
 */
const priceAlertSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    productId: {
      type: String,
      required: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    targetPrice: {
      type: Number,
      required: true,
      validate: {
        validator: function(value) {
          return value > 0;
        },
        message: 'Target price must be greater than 0'
      }
    },
    currentPrice: {
      type: Number,
      required: true,
    },
    platform: {
      type: String,
      required: true,
      enum: ['Amazon', 'Flipkart', 'Myntra', 'Online Retailer', 'Any'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isTriggered: {
      type: Boolean,
      default: false,
    },
    triggeredAt: {
      type: Date,
      default: null,
    },
    triggeredPrice: {
      type: Number,
      default: null,
    },
    notificationEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    expiresAt: {
      type: Date,
      default: function() {
        // Default expiration: 90 days from creation
        const date = new Date();
        date.setDate(date.getDate() + 90);
        return date;
      },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
priceAlertSchema.index({ userId: 1, isActive: 1 });
priceAlertSchema.index({ productId: 1, isActive: 1 });
priceAlertSchema.index({ isTriggered: 1, isActive: 1 });
priceAlertSchema.index({ expiresAt: 1 });

// Static method to check if price drop occurred
priceAlertSchema.statics.checkPriceDrop = async function(productId, newPrice) {
  const alerts = await this.find({
    productId,
    isActive: true,
    isTriggered: false,
    targetPrice: { $gte: newPrice }, // Target price >= new price means drop occurred
    expiresAt: { $gt: new Date() }
  });

  return alerts;
};

// Static method to get user's active alerts
priceAlertSchema.statics.getUserAlerts = async function(userId) {
  return await this.find({
    userId,
    isActive: true,
    expiresAt: { $gt: new Date() }
  }).sort({ createdAt: -1 });
};

// Static method to trigger alert
priceAlertSchema.statics.triggerAlert = async function(alertId, triggeredPrice) {
  return await this.findByIdAndUpdate(
    alertId,
    {
      $set: {
        isTriggered: true,
        triggeredAt: new Date(),
        triggeredPrice
      }
    }
  );
};

// Static method to get expired alerts
priceAlertSchema.statics.getExpiredAlerts = async function() {
  return await this.find({
    isActive: true,
    expiresAt: { $lte: new Date() }
  });
};

const PriceAlert = mongoose.model('PriceAlert', priceAlertSchema);

export default PriceAlert;
