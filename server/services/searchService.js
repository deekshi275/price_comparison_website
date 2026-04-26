import Search from '../models/Search.js'

export const saveSearchQuery = async (query, resultsCount = 0) => {
  try {
    // Only save if query is not empty
    if (!query || query.trim() === '') {
      return;
    }

    const search = new Search({
      query: query.trim(),
      resultsCount,
    });
    await search.save();
  } catch (error) {
    // Silently fail - don't break the app
    console.warn('Warning: Could not save search query:', error.message);
  }
}

export const getRecentSearches = async (limit = 10) => {
  try {
    const searches = await Search.find()
      .sort({ timestamp: -1 })
      .limit(limit)
    return searches
  } catch (error) {
    console.error('Error fetching recent searches:', error)
    return []
  }
}
