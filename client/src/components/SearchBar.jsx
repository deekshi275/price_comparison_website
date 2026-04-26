import { useState } from 'react'

/**
 * SearchBar Component
 * Handles search input and triggers API calls
 * 
 * @param {Function} onSearch - Callback function with search query
 * @param {boolean} isDarkTheme - Current theme state
 */
function SearchBar({ onSearch, isDarkTheme }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-5xl mx-auto">
      <div className="flex gap-5">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className={`flex-1 px-8 py-5 text-lg font-medium rounded-2xl focus:outline-none transition-all ${
            isDarkTheme
              ? 'bg-dark-700 border-2 border-dark-600 text-white placeholder-gray-400 focus:bg-dark-600 focus:border-accent-cyan focus:ring-4 focus:ring-accent-cyan/30'
              : 'bg-white border-2 border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50 focus:border-blue-500 focus:ring-4 focus:ring-blue-200'
          }`}
        />
        <button 
          type="submit" 
          className={`px-10 py-5 text-lg font-bold rounded-2xl transition-all hover:scale-105 ${
            isDarkTheme
              ? 'bg-accent-cyan text-dark-900 hover:bg-accent-cyan/90 shadow-lg shadow-accent-cyan/30'
              : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg shadow-gray-900/30'
          }`}
        >
          Search
        </button>
        {query && (
          <button 
            type="button" 
            onClick={handleClear} 
            className={`px-8 py-5 text-lg font-semibold rounded-2xl transition-all hover:scale-105 border-2 ${
              isDarkTheme
                ? 'bg-dark-700 text-gray-300 hover:bg-dark-600 border-dark-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-300'
            }`}
          >
            Clear
          </button>
        )}
      </div>
    </form>
  )
}

export default SearchBar
