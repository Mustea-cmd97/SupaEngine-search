import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchInterface from '@/components/SearchInterface';
import SearchResults from '@/components/SearchResults';
import StatusSidebar from '@/components/StatusSidebar';
import { useSearch } from '@/hooks/use-search';

export default function Home() {
  const [hasSearched, setHasSearched] = useState(false);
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header />
      
      <main className="min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent">
                Quantum-Powered
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">Search Engine</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Experience next-generation search with AI, quantum simulation, and multi-modal capabilities. 
              Built entirely with open-source tools.
            </p>
            
            {/* Performance Stats */}
            <div className="flex justify-center space-x-8 mb-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">~800ms</div>
                <div className="text-sm text-gray-500">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">85%</div>
                <div className="text-sm text-gray-500">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-violet-600">10K+</div>
                <div className="text-sm text-gray-500">Indexed Docs</div>
              </div>
            </div>
          </div>

          {/* Multi-Modal Search Interface */}
          <SearchInterface onSearchPerformed={handleSearchPerformed} />
        </div>

        {/* Search Results Section */}
        {hasSearched && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        )}

        {/* Technology Stack Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Open-Source Technology Stack</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">Built entirely with free and open-source tools</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Search Stack */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-search text-blue-600"></i>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Search Engine</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Meilisearch (Rust)</li>
                <li>• Annoy (Spotify)</li>
                <li>• Whoosh (Python)</li>
                <li>• Sentence-BERT</li>
              </ul>
            </div>
            
            {/* AI Models */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-brain text-violet-600"></i>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Models</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• TinyBERT</li>
                <li>• MiniLM-L6</li>
                <li>• OpenCLIP</li>
                <li>• Whisper Tiny</li>
              </ul>
            </div>
            
            {/* Quantum */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-atom text-emerald-600"></i>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Quantum Sim</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Qiskit Aer</li>
                <li>• PennyLane</li>
                <li>• Quantum Gates</li>
                <li>• Superposition</li>
              </ul>
            </div>
            
            {/* Infrastructure */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-server text-gray-600"></i>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Infrastructure</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• FastAPI</li>
                <li>• SQLite</li>
                <li>• Scrapy</li>
                <li>• Vercel/HF Spaces</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
