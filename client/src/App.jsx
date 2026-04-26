import { useState, useEffect } from 'react'
import axios from 'axios'
import SearchBar from './components/SearchBar'
import ProductCard from './components/ProductCard'

/**
 * Main App Component
 * Handles state management and API calls
 */
function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isDarkTheme, setIsDarkTheme] = useState(true)

  // Load initial products on mount
  useEffect(() => {
    fetchProducts('')
  }, [])

  /**
   * Fetch products from API
   * @param {string} query - Search query
   */
  const fetchProducts = async (query) => {
    try {
      setLoading(true)
      setError(null)
      
      // Always use search API to get real products from external API
      const searchQuery = query || 'popular electronics' // Default search for homepage
      const endpoint = `/api/search?query=${encodeURIComponent(searchQuery)}`
      
      const response = await axios.get(endpoint)
      const allProducts = response.data.data || []
      // Show exactly 4 products on homepage
      setProducts(query ? allProducts : allProducts.slice(0, 4))
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch products. Please try again later.')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`min-h-screen ${isDarkTheme ? 'bg-dark-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${isDarkTheme ? 'bg-dark-800/95 border-dark-600' : 'bg-white/95 border-gray-200'} backdrop-blur-md border-b`}>
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="text-center space-y-4 relative">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkTheme(!isDarkTheme)}
              className={`absolute right-0 top-0 p-3 rounded-xl transition-all duration-300 ${
                isDarkTheme 
                  ? 'bg-dark-700 text-yellow-400 hover:bg-dark-600 border border-dark-600' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
              title={isDarkTheme ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkTheme ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            <h1 className={`text-3xl font-bold tracking-tight ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
              Price Comparison App
            </h1>
            <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
              Compare prices across Amazon, Flipkart, and Myntra
            </p>
            <SearchBar onSearch={fetchProducts} isDarkTheme={isDarkTheme} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Stats */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-3 gap-8 mb-16">
            <div className={`${isDarkTheme ? 'bg-dark-800 border-dark-600' : 'bg-white border-gray-200'} rounded-2xl p-8 border text-center shadow-lg`}>
              <div className={`text-4xl font-bold mb-2 ${isDarkTheme ? 'text-accent-cyan' : 'text-blue-600'}`}>{products.length}</div>
              <div className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Products</div>
            </div>
            <div className={`${isDarkTheme ? 'bg-dark-800 border-dark-600' : 'bg-white border-gray-200'} rounded-2xl p-8 border text-center shadow-lg`}>
              <div className={`text-4xl font-bold mb-2 ${isDarkTheme ? 'text-accent-purple' : 'text-purple-600'}`}>3</div>
              <div className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Platforms</div>
            </div>
            <div className={`${isDarkTheme ? 'bg-dark-800 border-dark-600' : 'bg-white border-gray-200'} rounded-2xl p-8 border text-center shadow-lg`}>
              <div className={`text-4xl font-bold mb-2 ${isDarkTheme ? 'text-accent-green' : 'text-green-600'}`}>100%</div>
              <div className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Free</div>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-32">
            <div className={`animate-spin rounded-full h-12 w-12 border-4 ${isDarkTheme ? 'border-dark-600 border-t-accent-cyan' : 'border-gray-200 border-t-gray-900'}`}></div>
          </div>
        )}
        
        {/* Error */}
        {error && (
          <div className={`max-w-md mx-auto ${isDarkTheme ? 'bg-dark-800 border-red-500/30' : 'bg-white border-red-200'} rounded-2xl p-8 text-center space-y-4 shadow-lg border`}>
            <p className={`${isDarkTheme ? 'text-red-400' : 'text-red-600'} font-medium`}>{error}</p>
            <button 
              onClick={() => fetchProducts('')} 
              className={`px-6 py-2.5 ${isDarkTheme ? 'bg-accent-cyan text-dark-900 hover:bg-accent-cyan/90' : 'bg-gray-900 text-white hover:bg-gray-800'} font-semibold rounded-xl transition-colors`}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} isDarkTheme={isDarkTheme} />
            ))}
          </div>
        )}

        {/* No Products */}
        {!loading && !error && products.length === 0 && (
          <div className={`text-center py-32 ${isDarkTheme ? 'bg-dark-800 border-dark-600' : 'bg-white border-gray-200'} rounded-2xl border shadow-lg`}>
            <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} font-medium`}>No products found</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
