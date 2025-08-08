import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, json, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  url: text("url").notNull().unique(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  description: text("description"),
  domain: text("domain").notNull(),
  language: text("language").default("en"),
  crawlDate: timestamp("crawl_date").defaultNow(),
  readTime: integer("read_time"), // in minutes
  embedding: text("embedding"), // JSON string of vector embedding
  relevanceScore: real("relevance_score").default(0),
  isIndexed: boolean("is_indexed").default(false),
});

export const searches = pgTable("searches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  query: text("query").notNull(),
  searchType: text("search_type").notNull(), // text, voice, image
  userId: varchar("user_id"),
  timestamp: timestamp("timestamp").defaultNow(),
  resultsCount: integer("results_count").default(0),
  responseTime: integer("response_time"), // in milliseconds
});

export const quantumStatus = pgTable("quantum_status", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  qubitsActive: integer("qubits_active").default(16),
  quantumGates: integer("quantum_gates").default(42),
  superpositionActive: boolean("superposition_active").default(true),
  circuitData: json("circuit_data"),
  lastUpdate: timestamp("last_update").defaultNow(),
});

export const crawlerStatus = pgTable("crawler_status", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pagesCrawled: integer("pages_crawled").default(0),
  queueSize: integer("queue_size").default(0),
  lastUpdate: timestamp("last_update").defaultNow(),
  indexingProgress: real("indexing_progress").default(0),
  isActive: boolean("is_active").default(false),
});

export const systemResources = pgTable("system_resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cpuUsage: real("cpu_usage").default(0),
  memoryUsage: real("memory_usage").default(0),
  storageUsage: real("storage_usage").default(0),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  crawlDate: true,
});

export const insertSearchSchema = createInsertSchema(searches).omit({
  id: true,
  timestamp: true,
});

export const insertQuantumStatusSchema = createInsertSchema(quantumStatus).omit({
  id: true,
  lastUpdate: true,
});

export const insertCrawlerStatusSchema = createInsertSchema(crawlerStatus).omit({
  id: true,
  lastUpdate: true,
});

export const insertSystemResourcesSchema = createInsertSchema(systemResources).omit({
  id: true,
  timestamp: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

export type InsertSearch = z.infer<typeof insertSearchSchema>;
export type Search = typeof searches.$inferSelect;

export type InsertQuantumStatus = z.infer<typeof insertQuantumStatusSchema>;
export type QuantumStatus = typeof quantumStatus.$inferSelect;

export type InsertCrawlerStatus = z.infer<typeof insertCrawlerStatusSchema>;
export type CrawlerStatus = typeof crawlerStatus.$inferSelect;

export type InsertSystemResources = z.infer<typeof insertSystemResourcesSchema>;
export type SystemResources = typeof systemResources.$inferSelect;

// Search result interface for frontend
export interface SearchResult {
  id: string;
  url: string;
  title: string;
  description: string;
  domain: string;
  language: string;
  crawlDate: string;
  readTime: number;
  relevanceScore: number;
  isAiReranked: boolean;
}

// Search request interface
export interface SearchRequest {
  query: string;
  searchType: 'text' | 'voice' | 'image';
  filters?: {
    domain?: string;
    language?: string;
    contentType?: 'all' | 'web' | 'images' | 'videos' | 'academic';
  };
  page?: number;
  limit?: number;
}

// Search response interface
export interface SearchResponse {
  results: SearchResult[];
  totalCount: number;
  responseTime: number;
  page: number;
  hasMore: boolean;
  quantumEnhanced: boolean;
}
