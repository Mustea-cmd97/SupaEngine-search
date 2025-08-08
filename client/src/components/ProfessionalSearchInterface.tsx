import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useSearch } from '@/hooks/use-search';
import { speechService } from '@/lib/speech';
import { apiRequest } from '@/lib/queryClient';

interface ProfessionalSearchInterfaceProps {
  onSearchPerformed?: () => void;
  compact?: boolean;
}

export default function ProfessionalSearchInterface({ 
  onSearchPerformed, 
  compact = false 
}: ProfessionalSearchInterfaceProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const suggestionsTimeoutRef = useRef<NodeJS.Timeout>();
  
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

  // Fetch AI-powered suggestions
  const fetchSuggestions = async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoadingSuggestions(true);
    try {
      const response = await apiRequest('GET', `/api/ai/suggestions?q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error('Failed to fetch suggestions:', error);
      // Fallback to basic suggestions
      setSuggestions([
        `${searchQuery} tutorial`,
        `${searchQuery} guide`,
        `what is ${searchQuery}`,
        `${searchQuery} examples`,
        `${searchQuery} documentation`,
      ]);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  // Handle input changes with debounced suggestions
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    // Clear previous timeout
    if (suggestionsTimeoutRef.current) {
      clearTimeout(suggestionsTimeoutRef.current);
    }
    
    // Set new timeout for suggestions
    if (value.length > 1) {
      setShowSuggestions(true);
      suggestionsTimeoutRef.current = setTimeout(() => {
        fetchSuggestions(value);
      }, 300);
    } else {
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  const handleTextSearch = () => {
    if (!query.trim()) {
      toast({
        title: "Search query required",
        description: "Please enter a search query",
        variant: "destructive",
      });
      return;
    }

    performTextSearch(query);
    setShowSuggestions(false);
    onSearchPerformed?.();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    performTextSearch(suggestion);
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
      performVoiceSearch('audio-placeholder');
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

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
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
    reader.onload = async (e) => {
      const imageData = e.target?.result as string;
      
      // First, analyze the image with AI
      try {
        const response = await apiRequest('POST', '/api/ai/analyze-image', {
          imageData,
          query: query || undefined
        });
        
        const analysis = await response.json();
        
        // Update query with AI-generated search terms
        if (analysis.searchTerms && analysis.searchTerms.length > 0) {
          const aiQuery = analysis.searchTerms.join(' ');
          setQuery(aiQuery);
          performTextSearch(aiQuery);
        } else {
          performImageSearch(imageData);
        }
        
        // Show AI analysis in a toast
        if (analysis.description) {
          toast({
            title: "AI Image Analysis",
            description: `${analysis.description.substring(0, 100)}...`,
          });
        }
        
      } catch (error) {
        console.error('Image analysis failed:', error);
        // Fallback to regular image search
        performImageSearch(imageData);
      }
      
      onSearchPerformed?.();
    };
    reader.readAsDataURL(file);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTextSearch();
    } else if (e.key === 'ArrowDown' && suggestions.length > 0) {
      e.preventDefault();
      // Focus first suggestion (you could implement keyboard navigation here)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  // Hide suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchBoxClasses = compact 
    ? "relative flex items-center w-full max-w-xl"
    : "relative w-full max-w-2xl mx-auto";

  const inputClasses = compact
    ? "w-full px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
    : "w-full px-6 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-lg hover:shadow-xl transition-shadow";

  return (
    <div className={searchBoxClasses}>
      <div className="relative w-full">
        {/* Search Input */}
        <div className="relative">
          <Input
            ref={searchInputRef}
            type="text"
            placeholder="Search SupaEngine or type a URL"
            value={query}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            onFocus={() => query.length > 1 && setShowSuggestions(true)}
            className={inputClasses}
          />
          
          {/* Search Icon */}
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <i className="fas fa-search text-gray-400"></i>
          </div>
          
          {/* Voice and Image Search Buttons */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 space-x-2">
            <button
              onClick={handleVoiceSearch}
              disabled={isListening || isSearching}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="Voice search"
            >
              <i className={`fas ${isListening ? 'fa-stop animate-pulse text-red-500' : 'fa-microphone text-gray-500'}`}></i>
            </button>
            
            <button
              onClick={handleImageSearch}
              disabled={isSearching}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="Search by image"
            >
              <i className="fas fa-camera text-gray-500"></i>
            </button>
          </div>
        </div>

        {/* AI-Powered Suggestions Dropdown */}
        {showSuggestions && (suggestions.length > 0 || isLoadingSuggestions) && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
            {isLoadingSuggestions ? (
              <div className="p-4 text-center text-gray-500">
                <i className="fas fa-spinner animate-spin mr-2"></i>
                AI is generating suggestions...
              </div>
            ) : (
              suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center space-x-3 transition-colors"
                >
                  <i className="fas fa-search text-gray-400 text-sm"></i>
                  <span className="text-gray-900 dark:text-white">{suggestion}</span>
                </button>
              ))
            )}
            
            {/* AI Enhancement Note */}
            {suggestions.length > 0 && (
              <div className="border-t border-gray-200 dark:border-gray-700 p-2 text-xs text-center text-gray-500">
                <i className="fas fa-brain mr-1"></i>
                AI-powered suggestions via Claude 3.5 Sonnet
              </div>
            )}
          </div>
        )}
      </div>

      {/* Search Buttons (for non-compact mode) */}
      {!compact && (
        <div className="flex justify-center space-x-4 mt-8">
          <Button
            onClick={handleTextSearch}
            disabled={isSearching || !query.trim()}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded border border-gray-300 dark:border-gray-600 transition-colors"
          >
            {isSearching ? (
              <>
                <i className="fas fa-spinner animate-spin mr-2"></i>
                Searching...
              </>
            ) : (
              'SupaEngine Search'
            )}
          </Button>
          
          <Button
            onClick={() => {/* Random search functionality */}}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded border border-gray-300 dark:border-gray-600 transition-colors"
          >
            I'm Feeling Quantum
          </Button>
        </div>
      )}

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