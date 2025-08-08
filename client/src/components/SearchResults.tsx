import { type SearchResponse } from '@shared/schema';

interface SearchResultsProps {
  results: SearchResponse | null;
  isLoading: boolean;
  error: Error | null;
}

export default function SearchResults({ results, isLoading, error }: SearchResultsProps) {
  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
        <div className="flex items-center space-x-2 text-red-600 dark:text-red-400">
          <i className="fas fa-exclamation-triangle"></i>
          <span className="font-medium">Search Error</span>
        </div>
        <p className="text-red-600 dark:text-red-400 mt-2">{error.message}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {/* Loading skeleton */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="animate-pulse">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded-sm"></div>
                  <div className="w-24 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                </div>
                <div className="w-16 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
              <div className="w-3/4 h-6 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-5/6 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!results || results.results.length === 0) {
    return (
      <div className="text-center py-12">
        <i className="fas fa-search text-4xl text-gray-400 mb-4"></i>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          {results ? 'No results found' : 'Start your quantum search'}
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          {results 
            ? 'Try adjusting your search query or filters' 
            : 'Enter a search query above to begin exploring with quantum-enhanced search'
          }
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Search Results</h3>
          <p className="text-sm text-gray-500">
            About {results.totalCount.toLocaleString()} results ({(results.responseTime / 1000).toFixed(2)} seconds)
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <i className="fas fa-atom text-blue-500 animate-spin"></i>
          <span className="text-sm text-blue-600">Quantum Enhanced</span>
        </div>
      </div>

      {/* Search Results */}
      <div className="space-y-4">
        {results.results.map((result) => (
          <div 
            key={result.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center space-x-2">
                {/* Website favicon placeholder */}
                <div className={`w-5 h-5 rounded-sm flex items-center justify-center ${
                  result.domain.includes('youtube') ? 'bg-red-500' :
                  result.domain.includes('wikipedia') ? 'bg-blue-500' :
                  'bg-gray-500'
                }`}>
                  <i className={`text-white text-xs ${
                    result.domain.includes('youtube') ? 'fas fa-play' :
                    result.domain.includes('wikipedia') ? 'fas fa-globe' :
                    'fas fa-file'
                  }`}></i>
                </div>
                <span className="text-sm text-emerald-600">{result.domain}</span>
                <span className="text-xs text-gray-400">• Crawled {new Date(result.crawlDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                <span className="text-xs text-gray-500">{Math.round(result.relevanceScore * 100)}% match</span>
              </div>
            </div>
            
            <h4 className="text-lg font-semibold text-blue-600 hover:text-blue-700 cursor-pointer mb-2">
              <a href={result.url} target="_blank" rel="noopener noreferrer">
                {result.title}
              </a>
            </h4>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3">
              {result.description}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                {result.isAiReranked && (
                  <span className="flex items-center space-x-1">
                    <i className="fas fa-brain"></i>
                    <span>AI Re-ranked</span>
                  </span>
                )}
                <span className="flex items-center space-x-1">
                  <i className="fas fa-language"></i>
                  <span>{result.language.toUpperCase()}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <i className="fas fa-clock"></i>
                  <span>{result.readTime} min read</span>
                </span>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                <i className="fas fa-bookmark mr-1"></i>Save
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      {results.hasMore && (
        <div className="text-center mt-8">
          <button className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            Load More Results
          </button>
        </div>
      )}
    </div>
  );
}
