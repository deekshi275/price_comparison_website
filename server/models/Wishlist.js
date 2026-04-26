import mongoose from 'mongoose';

/**
 * Wishlist Model
 * Stores user's saved products for later viewing
 */
const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
      // Can be email, user ID, or session ID for anonymous users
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
    category: {
      type: String,
      trim: true,
    },
    currentPrice: {
      type: Number,
      required: true,
    },
    bestPlatform: {
      type: String,
      required: true,
    },
    productLink: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    priceWhenAdded: {
      type: Number,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure unique wishlist items per user
wishlistSchema.index({ userId: 1, productId: 1 }, { unique: true });
wishlistSchema.index({ userId: 1, createdAt: -1 });

// Static method to check if product is in wishlist
wishlistSchema.statics.isInWishlist = async function(userId, productId) {
  const item = await this.findOne({ userId, productId, isActive: true });
  return !!item;
};

// Static method to get user's wishlist
wishlistSchema.statics.getUserWishlist = async function(userId) {
  return await this.find({ userId, isActive: true }).sort({ createdAt: -1 });
};

// Static method to update prices in wishlist
wishlistSchema.statics.updatePrices = async function(productId, newPrice, platform) {
  return await this.updateMany(
    { productId, isActive: true },
    { 
      $set: { 
        currentPrice: newPrice,
        bestPlatform: platform
      }
    }
  );
};

const Wishlist = mongoose.model('Wishlist', wishlistSchema);

export default Wishlist;
