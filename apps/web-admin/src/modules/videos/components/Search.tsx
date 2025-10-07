/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import { Search, Loader2, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Input, Button } from "@metube/ui";
import { trpcClient } from "@/libs/trpc-client";

// Define types for better type safety
interface SearchResult {
  videos: any[];
  suggestions: string[];
}

function SearchVideoInner() {
  const [searchQuery, setSearchQuery] = useState("");
  const [actualSearchQuery, setActualSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [limit] = useState(10);

  // Load search history from localStorage on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("search-history");
      if (savedHistory) {
        setSearchHistory(JSON.parse(savedHistory));
      }
    } catch (e) {
      console.error("Failed to load search history", e);
    }
  }, []);

  const {
    data,
    isLoading,
    error,
  } = useQuery<SearchResult>({
    queryKey: ["search", actualSearchQuery, limit],
    queryFn: async () => {
      const [videos, suggestions] = await Promise.all([
        trpcClient.search.search.query({ query: actualSearchQuery }),
        trpcClient.search.searchSuggestions.query({ query: actualSearchQuery }),
      ]);
      return { videos, suggestions };
    },
    enabled: actualSearchQuery.trim().length > 0,
    retry: 1,
  });

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setActualSearchQuery(searchQuery.trim());
      const newHistory = [
        searchQuery.trim(),
        ...searchHistory.filter((h) => h !== searchQuery.trim()),
      ].slice(0, 10);
      setSearchHistory(newHistory);
      try {
        localStorage.setItem("search-history", JSON.stringify(newHistory));
      } catch (e) {
        console.error("Failed to save search history", e);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setActualSearchQuery("");
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-6">
      <div className="relative max-w-2xl mx-auto">
        <div className="flex items-center border border-gray-300 rounded-full overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyPress}
              className="border-0 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 pl-4 pr-10 py-3 text-base"
              aria-label="Search videos"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Button
            onClick={handleSearch}
            disabled={!searchQuery.trim() || isLoading}
            className="rounded-none rounded-r-full px-6 py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 border-l border-gray-300"
            variant="ghost"
            aria-label="Search"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Display error if query fails */}
      {error && (
        <div className="text-red-500 text-center">
          Failed to load search results. Please try again.
        </div>
      )}

      {/* Display search history */}
      {searchHistory.length > 0 && !actualSearchQuery && (
        <div className="max-w-2xl mx-auto">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Recent Searches</h3>
          <ul className="space-y-1">
            {searchHistory.map((history, index) => (
              <li
                key={index}
                className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer"
                onClick={() => {
                  setSearchQuery(history);
                  setActualSearchQuery(history);
                }}
              >
                {history}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Display search suggestions */}
      {data?.suggestions?.length > 0 && (
        <div className="max-w-2xl mx-auto">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Suggestions</h3>
          <ul className="space-y-1">
            {data.suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer"
                onClick={() => {
                  setSearchQuery(suggestion);
                  setActualSearchQuery(suggestion);
                }}
              >
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Display search results */}
      {data?.videos?.length > 0 && (
        <div className="max-w-2xl mx-auto">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Results</h3>
          <ul className="space-y-2">
            {data.videos.map((video, index) => (
              <li key={index} className="text-sm text-gray-700">
                {/* Adjust based on your video data structure */}
                {video.title || "Video result"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function SearchVideo() {
  return <SearchVideoInner />;
}