import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useSearch } from '@/hooks/use-search';
import { speechService } from '@/lib/speech';

interface SearchInterfaceProps {
  onSearchPerformed?: () => void;
}

export default function SearchInterface({ onSearchPerformed }: SearchInterfaceProps) {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  
  const {
    isSearching,
    performTextSearch,
    performVoiceSearch,
    performImageSearch,
    textSearchError,
    voiceSearchError,
    imageSearchError,
  } = useSearch();

  const handleTextSearch = () => {
    if (!query.trim()) {
      toast({
        title: "Search query required",
        description: "Please enter a search query",
        variant: "destructive",
      });
      return;
    }

    const filters = activeFilter !== 'all' ? { contentType: activeFilter as any } : undefined;
    performTextSearch(query, filters);
    onSearchPerformed?.();
  };

  const handleVoiceSearch = async () => {
    if (!speechService.isRecognitionSupported()) {
      toast({
        title: "Voice search not supported",
        description: "Your browser doesn't support voice recognition",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsListening(true);
      const transcript = await speechService.startRecognition();
      setQuery(transcript);
      performVoiceSearch('audio-placeholder'); // Placeholder for actual audio data
      onSearchPerformed?.();
    } catch (error) {
      console.error('Voice search error:', error);
      toast({
        title: "Voice search failed",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsListening(false);
    }
  };

  const handleImageSearch = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      performImageSearch(imageData);
      onSearchPerformed?.();
    };
    reader.readAsDataURL(file);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTextSearch();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
      <div className="flex flex-col space-y-4">
        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <i className="fas fa-search text-gray-400"></i>
          </div>
          <Input
            type="text"
            placeholder="Ask anything... quantum search understands text, images, and voice"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
          />
        </div>
        
        {/* Multi-Modal Options */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-4">
            <Button
              onClick={handleVoiceSearch}
              disabled={isListening || isSearching}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
              variant="ghost"
            >
              <i className={`fas ${isListening ? 'fa-stop' : 'fa-microphone'} ${isListening ? 'animate-pulse' : ''}`}></i>
              <span>{isListening ? 'Listening...' : 'Voice'}</span>
            </Button>
            
            <Button
              onClick={handleImageSearch}
              disabled={isSearching}
              className="flex items-center space-x-2 px-4 py-2 bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 rounded-lg hover:bg-violet-100 dark:hover:bg-violet-900/50 transition-colors"
              variant="ghost"
            >
              <i className="fas fa-image"></i>
              <span>Image</span>
            </Button>
            
            <Button
              disabled={isSearching}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
              variant="ghost"
            >
              <i className="fas fa-atom"></i>
              <span>Quantum</span>
            </Button>
          </div>
          
          <Button
            onClick={handleTextSearch}
            disabled={isSearching || !query.trim()}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg hover:from-blue-700 hover:to-violet-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSearching ? (
              <>
                <i className="fas fa-spinner animate-spin mr-2"></i>
                Searching...
              </>
            ) : (
              'Search'
            )}
          </Button>
        </div>
      </div>
      
      {/* Search Filters */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-500 mr-2">Filters:</span>
          {['all', 'web', 'images', 'videos', 'academic'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                activeFilter === filter
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Hidden file input for image upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Error messages */}
      {(textSearchError || voiceSearchError || imageSearchError) && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">
            {textSearchError?.message || voiceSearchError?.message || imageSearchError?.message}
          </p>
        </div>
      )}
    </div>
  );
}
