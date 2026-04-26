/**
 * ProductCard Component
 * Displays product information with price comparisons
 * 
 * @param {Object} product - Product object with prices from multiple platforms
 * @param {boolean} isDarkTheme - Current theme state
 */
function ProductCard({ product, isDarkTheme = true }) {
  const { name, category, prices, bestDeal } = product

  // Get lowest and highest prices
  const getPriceAnalysis = () => {
    if (!prices || prices.length === 0) return { lowest: 0, highest: 0, lowestPlatform: '', highestPlatform: '' }
    
    const availablePrices = prices.filter(p => p.inStock)
    if (availablePrices.length === 0) return { lowest: 0, highest: 0, lowestPlatform: '', highestPlatform: '' }
    
    const lowest = Math.min(...availablePrices.map(p => p.price))
    const highest = Math.max(...prices.map(p => p.price))
    const lowestPlatform = availablePrices.find(p => p.price === lowest)?.platform || ''
    const highestPlatform = prices.find(p => p.price === highest)?.platform || ''
    
    return { lowest, highest, lowestPlatform, highestPlatform }
  }

  // Get platform icon
  const getPlatformIcon = (platform) => {
    const icons = {
      'Amazon': '📦',
      'Flipkart': '🛒',
      'Myntra': '👕'
    }
    return icons[platform] || '🏬'
  }

  const { lowest, highest, lowestPlatform, highestPlatform } = getPriceAnalysis()
  const bestPlatform = bestDeal?.platform || ''

  return (
    <div className={`group rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border flex flex-col ${
      isDarkTheme 
        ? 'bg-dark-800 border-dark-600 hover:border-accent-cyan/50' 
        : 'bg-white border-gray-200 hover:border-blue-400'
    }`}>
      {/* Product Header */}
      <div className="px-10 pt-10 pb-6">
        <h2 className={`text-3xl font-bold mb-4 leading-tight ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
          {name}
        </h2>
        <span className={`inline-block px-5 py-2 text-base font-bold rounded-xl ${
          isDarkTheme ? 'bg-dark-700 text-gray-300' : 'bg-gray-100 text-gray-600'
        }`}>
          {category}
        </span>
      </div>

      {/* Best Deal Banner */}
      {bestDeal && (
        <div className={`mx-10 mb-8 px-8 py-6 rounded-2xl border-2 ${
          isDarkTheme 
            ? 'bg-accent-green/10 border-accent-green/40' 
            : 'bg-green-50 border-green-300'
        }`}>
          <div className="flex items-baseline gap-4">
            <span className={`text-4xl font-bold ${isDarkTheme ? 'text-accent-green' : 'text-green-700'}`}>${lowest.toFixed(2)}</span>
            <span className={`text-lg font-semibold ${isDarkTheme ? 'text-accent-green/80' : 'text-green-600'}`}>at {bestPlatform}</span>
          </div>
        </div>
      )}

      {/* Divider */}
      <div className={`mx-10 border-t-2 ${isDarkTheme ? 'border-dark-600' : 'border-gray-200'}`}></div>

      {/* Platform Prices */}
      <div className="p-10 space-y-8 flex-1">
        {prices
          .sort((a, b) => a.price - b.price)
          .map((price, index) => {
            const isLowest = price.platform === lowestPlatform && price.price === lowest && price.inStock
            const isHighest = price.platform === highestPlatform && price.price === highest
            
            return (
              <div 
                key={index} 
                className={`
                  rounded-2xl border-2 transition-all duration-200 overflow-hidden
                  ${isLowest 
                    ? (isDarkTheme ? 'border-accent-green/50 bg-accent-green/10' : 'border-green-400 bg-green-50/70') 
                    : (isDarkTheme ? 'border-dark-600 bg-dark-700/50 hover:border-dark-500' : 'border-gray-200 bg-gray-50 hover:border-gray-300')
                  }
                  ${!price.inStock ? 'opacity-50' : ''}
                `}
              >
                <div className="p-8">
                  {/* Platform & Price Row */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-opacity-20 ${isDarkTheme ? 'border-gray-600' : 'border-gray-300'}">
                    <div className="flex items-center gap-6">
                      <span className="text-3xl">{getPlatformIcon(price.platform)}</span>
                      <span className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        {price.platform}
                      </span>
                    </div>
                    <span className={`text-4xl font-bold ${
                      isLowest 
                        ? (isDarkTheme ? 'text-accent-green' : 'text-green-600') 
                        : isHighest 
                          ? (isDarkTheme ? 'text-accent-red' : 'text-red-500') 
                          : (isDarkTheme ? 'text-white' : 'text-gray-900')
                    }`}>
                      ${price.price.toFixed(2)}
                    </span>
                  </div>
                  
                  {/* Badges Row */}
                  <div className="flex items-center gap-4 mb-6 flex-wrap">
                    {isLowest && (
                      <span className={`px-4 py-2 text-base font-bold rounded-xl ${
                        isDarkTheme ? 'bg-accent-green text-dark-900' : 'bg-green-500 text-white'
                      }`}>
                        ✓ Lowest Price
                      </span>
                    )}
                    {isHighest && !isLowest && (
                      <span className={`px-4 py-2 text-base font-bold rounded-xl ${
                        isDarkTheme ? 'bg-accent-red text-white' : 'bg-red-500 text-white'
                      }`}>
                        Highest
                      </span>
                    )}
                    {price.inStock ? (
                      <span className={`px-4 py-2 text-base font-bold rounded-xl ${
                        isDarkTheme ? 'bg-dark-600 text-gray-300' : 'bg-gray-200 text-gray-700'
                      }`}>
                        ● In Stock
                      </span>
                    ) : (
                      <span className={`px-4 py-2 text-base font-bold rounded-xl ${
                        isDarkTheme ? 'bg-accent-red/20 text-accent-red' : 'bg-red-100 text-red-600'
                      }`}>
                        ● Out of Stock
                      </span>
                    )}
                    {price.rating && (
                      <span className={`px-4 py-2 text-base font-bold rounded-xl flex items-center gap-3 ${
                        isDarkTheme ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-50 text-amber-700'
                      }`}>
                        ⭐ {price.rating}/5.0
                      </span>
                    )}
                  </div>
                  
                  {/* Action Button */}
                  <a 
                    href={price.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`
                      block w-full text-center px-6 py-5 rounded-xl text-lg font-bold transition-all duration-200
                      ${isLowest 
                        ? (isDarkTheme ? 'bg-accent-green text-dark-900 hover:bg-accent-green/90' : 'bg-green-500 text-white hover:bg-green-600') 
                        : (isDarkTheme ? 'bg-dark-600 text-white hover:bg-dark-500' : 'bg-gray-900 text-white hover:bg-gray-800')
                      }
                    `}
                  >
                    Visit {price.platform} →
                  </a>
                </div>
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default ProductCard
