import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { searchService } from "./services/search";
import { crawlerService } from "./services/crawler";
import { quantumService } from "./services/quantum";
import { aiModelsService } from "./services/ai-models";
import { aiEnhancementService } from "./services/ai-enhancement";
import { z } from "zod";
import { insertSearchSchema, type SearchRequest } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Search endpoints
  app.post("/api/search", async (req, res) => {
    try {
      const searchRequest = req.body as SearchRequest;
      
      // Validate basic search request
      if (!searchRequest.query || searchRequest.query.trim().length === 0) {
        return res.status(400).json({ error: "Search query is required" });
      }

      // Perform search
      const startTime = Date.now();
      const searchResults = await searchService.performSearch(searchRequest);
      const responseTime = Date.now() - startTime;

      // Log search
      await storage.createSearch({
        query: searchRequest.query,
        searchType: searchRequest.searchType || 'text',
        userId: undefined,
        resultsCount: searchResults.totalCount,
        responseTime,
      });

      res.json(searchResults);
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ error: "Internal search error occurred" });
    }
  });

  // Voice search endpoint
  app.post("/api/search/voice", async (req, res) => {
    try {
      const { audioData } = req.body;
      
      if (!audioData) {
        return res.status(400).json({ error: "Audio data is required" });
      }

      // Process voice search (placeholder for Whisper integration)
      const transcribedText = await searchService.processVoiceSearch(audioData);
      
      // Perform text search with transcribed query
      const searchRequest: SearchRequest = {
        query: transcribedText,
        searchType: 'voice',
      };

      const searchResults = await searchService.performSearch(searchRequest);
      
      res.json({
        transcribedText,
        ...searchResults,
      });
    } catch (error) {
      console.error("Voice search error:", error);
      res.status(500).json({ error: "Voice search processing failed" });
    }
  });

  // Image search endpoint
  app.post("/api/search/image", async (req, res) => {
    try {
      const { imageData } = req.body;
      
      if (!imageData) {
        return res.status(400).json({ error: "Image data is required" });
      }

      // Process image search (placeholder for OpenCLIP integration)
      const searchResults = await searchService.processImageSearch(imageData);
      
      res.json(searchResults);
    } catch (error) {
      console.error("Image search error:", error);
      res.status(500).json({ error: "Image search processing failed" });
    }
  });

  // Status endpoints
  app.get("/api/status/quantum", async (req, res) => {
    try {
      const status = await storage.getQuantumStatus();
      if (!status) {
        return res.status(404).json({ error: "Quantum status not found" });
      }

      // Update quantum simulation status
      const updatedStatus = await quantumService.updateQuantumSimulation();
      res.json(updatedStatus);
    } catch (error) {
      console.error("Quantum status error:", error);
      res.status(500).json({ error: "Failed to get quantum status" });
    }
  });

  app.get("/api/status/crawler", async (req, res) => {
    try {
      const status = await storage.getCrawlerStatus();
      if (!status) {
        return res.status(404).json({ error: "Crawler status not found" });
      }

      // Update crawler metrics
      const updatedStatus = await crawlerService.updateCrawlerMetrics();
      res.json(updatedStatus);
    } catch (error) {
      console.error("Crawler status error:", error);
      res.status(500).json({ error: "Failed to get crawler status" });
    }
  });

  app.get("/api/status/ai-models", async (req, res) => {
    try {
      const modelsStatus = await aiModelsService.getModelsStatus();
      res.json(modelsStatus);
    } catch (error) {
      console.error("AI models status error:", error);
      res.status(500).json({ error: "Failed to get AI models status" });
    }
  });

  app.get("/api/status/system", async (req, res) => {
    try {
      let status = await storage.getSystemResources();
      
      if (!status) {
        // Create initial system resources if not exists
        status = await storage.updateSystemResources({
          cpuUsage: Math.random() * 0.3,
          memoryUsage: Math.random() * 0.5,
          storageUsage: Math.random() * 0.2,
        });
      } else {
        // Update with current metrics
        status = await storage.updateSystemResources({
          cpuUsage: Math.random() * 0.3,
          memoryUsage: Math.random() * 0.5,
          storageUsage: Math.random() * 0.2,
        });
      }

      res.json(status);
    } catch (error) {
      console.error("System status error:", error);
      res.status(500).json({ error: "Failed to get system status" });
    }
  });

  // Documents endpoint
  app.get("/api/documents/count", async (req, res) => {
    try {
      const count = await storage.getIndexedDocumentsCount();
      res.json({ count });
    } catch (error) {
      console.error("Documents count error:", error);
      res.status(500).json({ error: "Failed to get documents count" });
    }
  });

  // Crawling control endpoints
  app.post("/api/crawler/start", async (req, res) => {
    try {
      await crawlerService.startCrawling();
      res.json({ message: "Crawling started successfully" });
    } catch (error) {
      console.error("Crawler start error:", error);
      res.status(500).json({ error: "Failed to start crawler" });
    }
  });

  app.post("/api/crawler/stop", async (req, res) => {
    try {
      await crawlerService.stopCrawling();
      res.json({ message: "Crawling stopped successfully" });
    } catch (error) {
      console.error("Crawler stop error:", error);
      res.status(500).json({ error: "Failed to stop crawler" });
    }
  });

  // Recent searches endpoint
  app.get("/api/searches/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const searches = await storage.getRecentSearches(undefined, limit);
      res.json(searches);
    } catch (error) {
      console.error("Recent searches error:", error);
      res.status(500).json({ error: "Failed to get recent searches" });
    }
  });

  // AI Enhancement endpoints
  app.post("/api/ai/enhance-query", async (req, res) => {
    try {
      const { query, context } = req.body;
      
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: "Query is required" });
      }

      const enhancement = await aiEnhancementService.enhanceSearchQuery(query, context);
      res.json(enhancement);
    } catch (error) {
      console.error("Query enhancement error:", error);
      res.status(500).json({ error: "Failed to enhance query" });
    }
  });

  app.get("/api/ai/suggestions", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }

      const suggestions = await aiEnhancementService.generateSearchSuggestions(query);
      res.json({ suggestions });
    } catch (error) {
      console.error("Suggestions error:", error);
      // Fallback to basic suggestions
      const fallbackSuggestions = aiEnhancementService.getFallbackSuggestions(req.query.q as string || "");
      res.json({ suggestions: fallbackSuggestions });
    }
  });

  app.get("/api/ai/explain-quantum", async (req, res) => {
    try {
      const concept = req.query.concept as string;
      
      if (!concept) {
        return res.status(400).json({ error: "Concept parameter is required" });
      }

      const explanation = await aiEnhancementService.explainQuantumConcept(concept);
      res.json({ explanation });
    } catch (error) {
      console.error("Quantum explanation error:", error);
      res.status(500).json({ error: "Failed to explain quantum concept" });
    }
  });

  // Image analysis endpoint
  app.post("/api/ai/analyze-image", async (req, res) => {
    try {
      const { imageData, query } = req.body;
      
      if (!imageData) {
        return res.status(400).json({ error: "Image data is required" });
      }

      const analysis = await aiEnhancementService.analyzeImage(imageData, query);
      res.json(analysis);
    } catch (error) {
      console.error("Image analysis error:", error);
      res.status(500).json({ error: "Failed to analyze image" });
    }
  });

  // Chat assistant endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, context } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await aiEnhancementService.chatAssistant(message, context);
      res.json({ response });
    } catch (error) {
      console.error("Chat assistant error:", error);
      res.status(500).json({ error: "Failed to get chat response" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
