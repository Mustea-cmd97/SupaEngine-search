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
      {/* Results Stats - Google Style */}
      <div className="mb-6">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          About {results.totalCount.toLocaleString()} results ({(results.responseTime / 1000).toFixed(2)} seconds)
        </p>
      </div>

      {/* Search Results */}
      <div className="space-y-6">
        {results.results.map((result, index) => (
          <div key={result.id || index} className="max-w-2xl">
            {/* URL breadcrumb */}
            <div className="flex items-center text-sm text-green-700 dark:text-green-400 mb-1">
              <span className="truncate">{result.domain || 'example.com'}</span>
              <span className="mx-1">›</span>
              <span className="truncate">{result.path || result.title?.toLowerCase().replace(/\s+/g, '-')}</span>
            </div>

            {/* Title */}
            <h3 className="mb-1">
              <a 
                href={result.url || '#'} 
                className="text-lg text-blue-700 dark:text-blue-400 hover:underline visited:text-purple-700 dark:visited:text-purple-400"
                target="_blank" 
                rel="noopener noreferrer"
              >
                {result.title || 'Untitled Page'}
              </a>
            </h3>

            {/* Snippet/Description */}
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {result.description || result.content?.substring(0, 160) + '...' || 'No description available for this page.'}
            </p>

            {/* Additional metadata */}
            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
              {result.lastModified && (
                <span>{new Date(result.lastModified).toLocaleDateString()}</span>
              )}
              {result.fileType && (
                <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded uppercase">
                  {result.fileType}
                </span>
              )}
              {result.score && (
                <span>Relevance: {Math.round(result.score * 100)}%</span>
              )}
              {result.isAiReranked && (
                <span className="text-violet-600 dark:text-violet-400">AI Enhanced</span>
              )}
            </div>

            {/* Additional links (sitelinks) */}
            {result.sitelinks && result.sitelinks.length > 0 && (
              <div className="mt-3 ml-4">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {result.sitelinks.slice(0, 4).map((link, idx) => (
                    <a 
                      key={idx}
                      href={link.url || '#'}
                      className="text-blue-700 dark:text-blue-400 hover:underline truncate"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {results.totalCount > results.results.length && (
        <div className="mt-12 flex justify-center">
          <div className="flex items-center space-x-1">
            <button className="px-3 py-2 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded">
              Previous
            </button>
            
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((page) => (
                <button 
                  key={page}
                  className={`w-10 h-10 text-sm rounded ${
                    page === 1 
                      ? 'bg-blue-600 text-white' 
                      : 'text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button className="px-3 py-2 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
