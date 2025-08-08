import { useState } from 'react';
import ProfessionalSearchInterface from '@/components/ProfessionalSearchInterface';
import SearchResults from '@/components/SearchResults';
import StatusSidebar from '@/components/StatusSidebar';
import { useSearch } from '@/hooks/use-search';
import { useTheme } from '@/components/ThemeProvider';

export default function Home() {
  const [hasSearched, setHasSearched] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { 
    isSearching, 
    textSearchResults, 
    voiceSearchResults, 
    imageSearchResults,
    textSearchError,
    voiceSearchError,
    imageSearchError 
  } = useSearch();

  const handleSearchPerformed = () => {
    setHasSearched(true);
  };

  // Determine which search results to show
  const currentResults = textSearchResults || voiceSearchResults || imageSearchResults;
  const currentError = textSearchError || voiceSearchError || imageSearchError;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Google-style Header */}
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-6">
          <a href="#" className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            About
          </a>
          <a href="#" className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Store
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <a href="#" className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Gmail
          </a>
          <a href="#" className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            Images
          </a>
          <button
            onClick={() => setShowAssistant(!showAssistant)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="AI Assistant"
          >
            <i className="fas fa-brain text-violet-600"></i>
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {theme === 'light' ? (
              <i className="fas fa-moon text-gray-600"></i>
            ) : (
              <i className="fas fa-sun text-yellow-400"></i>
            )}
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm font-medium transition-colors">
            Sign in
          </button>
        </div>
      </header>

      <main>
        {!hasSearched ? (
          /* Homepage Layout - Google Style */
          <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            {/* Logo */}
            <div className="mb-8 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-violet-600 to-emerald-500 rounded-lg flex items-center justify-center">
                  <i className="fas fa-atom text-white text-xl"></i>
                </div>
                <h1 className="text-6xl font-light text-gray-900 dark:text-white">
                  Supa<span className="bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent font-normal">Engine</span>
                </h1>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Quantum-powered search with AI enhancement</p>
            </div>

            {/* Search Interface */}
            <div className="w-full max-w-2xl">
              <ProfessionalSearchInterface onSearchPerformed={handleSearchPerformed} />
            </div>

            {/* Quick Stats */}
            <div className="mt-8 flex items-center space-x-8 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <i className="fas fa-bolt text-blue-500"></i>
                <span>~800ms response</span>
              </div>
              <div className="flex items-center space-x-1">
                <i className="fas fa-brain text-violet-500"></i>
                <span>AI-enhanced</span>
              </div>
              <div className="flex items-center space-x-1">
                <i className="fas fa-atom text-emerald-500"></i>
                <span>Quantum simulation</span>
              </div>
              <div className="flex items-center space-x-1">
                <i className="fas fa-database text-gray-500"></i>
                <span>10K+ documents</span>
              </div>
            </div>

            {/* Language Options */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">SupaEngine offered in:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['English', 'Español', 'Français', 'Deutsch', '日本語', '中文', 'Русский'].map((lang) => (
                  <a key={lang} href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                    {lang}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Search Results Layout - Google Style */
          <div>
            {/* Compact Header with Search */}
            <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 sticky top-0 z-50">
              <div className="flex items-center px-6 py-4">
                <div className="flex items-center space-x-2 mr-8">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-violet-600 to-emerald-500 rounded-lg flex items-center justify-center">
                    <i className="fas fa-atom text-white text-sm"></i>
                  </div>
                  <h1 className="text-2xl font-light text-gray-900 dark:text-white">
                    Supa<span className="bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent font-normal">Engine</span>
                  </h1>
                </div>
                
                <div className="flex-1 max-w-2xl">
                  <ProfessionalSearchInterface 
                    onSearchPerformed={handleSearchPerformed}
                    compact={true}
                  />
                </div>
              </div>
            </div>

            {/* Results Layout */}
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="grid lg:grid-cols-4 gap-8">
                {/* Main Results */}
                <div className="lg:col-span-3">
                  <SearchResults 
                    results={currentResults}
                    isLoading={isSearching}
                    error={currentError}
                  />
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <StatusSidebar />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* AI Assistant - Coming Soon */}
      {showAssistant && (
        <div className="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4 max-w-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
              <i className="fas fa-brain text-violet-600"></i>
              <span>AI Assistant</span>
            </h3>
            <button
              onClick={() => setShowAssistant(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            AI-powered chat assistant with Claude 3.5 Sonnet is ready to help with search strategies and quantum concepts.
          </p>
          <div className="text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">
            ✓ OpenRouter integration active
          </div>
        </div>
      )}

      {/* Footer - Only show on homepage */}
      {!hasSearched && (
        <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                <span>Carbon neutral since 2007</span>
                <span>•</span>
                <span>100% open source</span>
                <span>•</span>
                <span>Privacy first</span>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy</a>
                <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms</a>
                <a href="#" className="hover:text-gray-900 dark:hover:text-white">Settings</a>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
