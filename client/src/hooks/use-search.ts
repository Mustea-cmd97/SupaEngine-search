import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { type SearchRequest, type SearchResponse } from '@shared/schema';

export function useSearch() {
  const [searchState, setSearchState] = useState({
    isSearching: false,
    lastQuery: '',
    searchType: 'text' as 'text' | 'voice' | 'image',
  });

  const queryClient = useQueryClient();

  const searchMutation = useMutation({
    mutationFn: async (request: SearchRequest): Promise<SearchResponse> => {
      const response = await apiRequest('POST', '/api/search', request);
      return await response.json();
    },
    onMutate: () => {
      setSearchState(prev => ({ ...prev, isSearching: true }));
    },
    onSuccess: (data, variables) => {
      setSearchState(prev => ({
        ...prev,
        isSearching: false,
        lastQuery: variables.query,
        searchType: variables.searchType || 'text',
      }));
      
      // Invalidate status queries to update dashboard
      queryClient.invalidateQueries({ queryKey: ['/api/status'] });
    },
    onError: () => {
      setSearchState(prev => ({ ...prev, isSearching: false }));
    },
  });

  const voiceSearchMutation = useMutation({
    mutationFn: async (audioData: string) => {
      const response = await apiRequest('POST', '/api/search/voice', { audioData });
      return await response.json();
    },
    onMutate: () => {
      setSearchState(prev => ({ ...prev, isSearching: true, searchType: 'voice' }));
    },
    onSuccess: (data) => {
      setSearchState(prev => ({
        ...prev,
        isSearching: false,
        lastQuery: data.transcribedText,
      }));
      queryClient.invalidateQueries({ queryKey: ['/api/status'] });
    },
    onError: () => {
      setSearchState(prev => ({ ...prev, isSearching: false }));
    },
  });

  const imageSearchMutation = useMutation({
    mutationFn: async (imageData: string) => {
      const response = await apiRequest('POST', '/api/search/image', { imageData });
      return await response.json();
    },
    onMutate: () => {
      setSearchState(prev => ({ ...prev, isSearching: true, searchType: 'image' }));
    },
    onSuccess: (data) => {
      setSearchState(prev => ({
        ...prev,
        isSearching: false,
        lastQuery: 'Image search',
      }));
      queryClient.invalidateQueries({ queryKey: ['/api/status'] });
    },
    onError: () => {
      setSearchState(prev => ({ ...prev, isSearching: false }));
    },
  });

  const performTextSearch = (query: string, filters?: SearchRequest['filters']) => {
    const request: SearchRequest = {
      query,
      searchType: 'text',
      filters,
      page: 1,
      limit: 10,
    };
    searchMutation.mutate(request);
  };

  const performVoiceSearch = (audioData: string) => {
    voiceSearchMutation.mutate(audioData);
  };

  const performImageSearch = (imageData: string) => {
    imageSearchMutation.mutate(imageData);
  };

  return {
    // State
    isSearching: searchState.isSearching,
    lastQuery: searchState.lastQuery,
    searchType: searchState.searchType,

    // Search results
    textSearchResults: searchMutation.data,
    voiceSearchResults: voiceSearchMutation.data,
    imageSearchResults: imageSearchMutation.data,

    // Error states
    textSearchError: searchMutation.error,
    voiceSearchError: voiceSearchMutation.error,
    imageSearchError: imageSearchMutation.error,

    // Actions
    performTextSearch,
    performVoiceSearch,
    performImageSearch,

    // Reset
    reset: () => {
      searchMutation.reset();
      voiceSearchMutation.reset();
      imageSearchMutation.reset();
      setSearchState({
        isSearching: false,
        lastQuery: '',
        searchType: 'text',
      });
    },
  };
}

// Status queries
export function useQuantumStatus() {
  return useQuery({
    queryKey: ['/api/status/quantum'],
    refetchInterval: 5000, // Update every 5 seconds
  });
}

export function useCrawlerStatus() {
  return useQuery({
    queryKey: ['/api/status/crawler'],
    refetchInterval: 10000, // Update every 10 seconds
  });
}

export function useAIModelsStatus() {
  return useQuery({
    queryKey: ['/api/status/ai-models'],
    refetchInterval: 30000, // Update every 30 seconds
  });
}

export function useSystemStatus() {
  return useQuery({
    queryKey: ['/api/status/system'],
    refetchInterval: 5000, // Update every 5 seconds
  });
}
