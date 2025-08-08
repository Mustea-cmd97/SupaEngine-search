import { 
  type User, type InsertUser,
  type Document, type InsertDocument,
  type Search, type InsertSearch,
  type QuantumStatus, type InsertQuantumStatus,
  type CrawlerStatus, type InsertCrawlerStatus,
  type SystemResources, type InsertSystemResources,
  type SearchResult, type SearchRequest, type SearchResponse
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Document operations
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentByUrl(url: string): Promise<Document | undefined>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocument(id: string, document: Partial<Document>): Promise<Document | undefined>;
  searchDocuments(request: SearchRequest): Promise<SearchResponse>;
  getIndexedDocumentsCount(): Promise<number>;

  // Search operations
  createSearch(search: InsertSearch): Promise<Search>;
  getRecentSearches(userId?: string, limit?: number): Promise<Search[]>;

  // Status operations
  getQuantumStatus(): Promise<QuantumStatus | undefined>;
  updateQuantumStatus(status: Partial<InsertQuantumStatus>): Promise<QuantumStatus>;
  
  getCrawlerStatus(): Promise<CrawlerStatus | undefined>;
  updateCrawlerStatus(status: Partial<InsertCrawlerStatus>): Promise<CrawlerStatus>;
  
  getSystemResources(): Promise<SystemResources | undefined>;
  updateSystemResources(resources: Partial<InsertSystemResources>): Promise<SystemResources>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private documents: Map<string, Document> = new Map();
  private searches: Map<string, Search> = new Map();
  private quantumStatus: QuantumStatus | undefined;
  private crawlerStatus: CrawlerStatus | undefined;
  private systemResources: SystemResources | undefined;

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize quantum status
    this.quantumStatus = {
      id: randomUUID(),
      qubitsActive: 16,
      quantumGates: 42,
      superpositionActive: true,
      circuitData: { gates: ['H', 'CNOT', 'X'], qubits: 16 },
      lastUpdate: new Date(),
    };

    // Initialize crawler status
    this.crawlerStatus = {
      id: randomUUID(),
      pagesCrawled: 10247,
      queueSize: 1523,
      indexingProgress: 0.67,
      isActive: true,
      lastUpdate: new Date(),
    };

    // Initialize system resources
    this.systemResources = {
      id: randomUUID(),
      cpuUsage: 0.23,
      memoryUsage: 0.45,
      storageUsage: 0.12,
      timestamp: new Date(),
    };

    // Add some sample documents
    this.addSampleDocuments();
  }

  private addSampleDocuments() {
    const sampleDocs = [
      {
        url: "https://en.wikipedia.org/wiki/Quantum_computing",
        title: "Quantum Computing - Wikipedia",
        content: "Quantum computing is a type of computation that harnesses the collective properties of quantum states, such as superposition, interference, and entanglement, to perform calculations. The devices that perform quantum computations are known as quantum computers.",
        description: "Quantum computing is a type of computation that harnesses the collective properties of quantum states, such as superposition, interference, and entanglement, to perform calculations...",
        domain: "wikipedia.org",
        language: "en",
        readTime: 3,
        relevanceScore: 0.95,
        isIndexed: true,
      },
      {
        url: "https://www.youtube.com/watch?v=JhHMJCUmq28",
        title: "Quantum Computing Explained - 3Blue1Brown",
        content: "A visual explanation of quantum computing concepts including qubits, superposition, and quantum gates. Perfect introduction to quantum mechanics for beginners.",
        description: "A visual explanation of quantum computing concepts including qubits, superposition, and quantum gates. Perfect introduction to quantum mechanics...",
        domain: "youtube.com",
        language: "en",
        readTime: 15,
        relevanceScore: 0.89,
        isIndexed: true,
      }
    ];

    sampleDocs.forEach(doc => {
      const document: Document = {
        id: randomUUID(),
        crawlDate: new Date(),
        embedding: null,
        ...doc
      };
      this.documents.set(document.id, document);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getDocument(id: string): Promise<Document | undefined> {
    return this.documents.get(id);
  }

  async getDocumentByUrl(url: string): Promise<Document | undefined> {
    return Array.from(this.documents.values()).find(doc => doc.url === url);
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const id = randomUUID();
    const document: Document = {
      ...insertDocument,
      id,
      crawlDate: new Date(),
      embedding: null,
    };
    this.documents.set(id, document);
    return document;
  }

  async updateDocument(id: string, updates: Partial<Document>): Promise<Document | undefined> {
    const document = this.documents.get(id);
    if (!document) return undefined;

    const updated = { ...document, ...updates };
    this.documents.set(id, updated);
    return updated;
  }

  async searchDocuments(request: SearchRequest): Promise<SearchResponse> {
    const { query, filters, page = 1, limit = 10 } = request;
    const startTime = Date.now();

    // Simple text search implementation
    const allDocs = Array.from(this.documents.values())
      .filter(doc => doc.isIndexed)
      .filter(doc => {
        const searchText = `${doc.title} ${doc.content} ${doc.description}`.toLowerCase();
        return searchText.includes(query.toLowerCase());
      })
      .filter(doc => {
        if (filters?.domain && doc.domain !== filters.domain) return false;
        if (filters?.language && doc.language !== filters.language) return false;
        return true;
      })
      .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));

    const startIndex = (page - 1) * limit;
    const paginatedDocs = allDocs.slice(startIndex, startIndex + limit);

    const results: SearchResult[] = paginatedDocs.map(doc => ({
      id: doc.id,
      url: doc.url,
      title: doc.title,
      description: doc.description || "",
      domain: doc.domain,
      language: doc.language || "en",
      crawlDate: doc.crawlDate?.toISOString() || new Date().toISOString(),
      readTime: doc.readTime || 1,
      relevanceScore: doc.relevanceScore || 0,
      isAiReranked: true,
    }));

    const responseTime = Date.now() - startTime;

    return {
      results,
      totalCount: allDocs.length,
      responseTime,
      page,
      hasMore: startIndex + limit < allDocs.length,
      quantumEnhanced: true,
    };
  }

  async getIndexedDocumentsCount(): Promise<number> {
    return Array.from(this.documents.values()).filter(doc => doc.isIndexed).length;
  }

  async createSearch(insertSearch: InsertSearch): Promise<Search> {
    const id = randomUUID();
    const search: Search = {
      ...insertSearch,
      id,
      timestamp: new Date(),
    };
    this.searches.set(id, search);
    return search;
  }

  async getRecentSearches(userId?: string, limit = 10): Promise<Search[]> {
    return Array.from(this.searches.values())
      .filter(search => !userId || search.userId === userId)
      .sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0))
      .slice(0, limit);
  }

  async getQuantumStatus(): Promise<QuantumStatus | undefined> {
    return this.quantumStatus;
  }

  async updateQuantumStatus(updates: Partial<InsertQuantumStatus>): Promise<QuantumStatus> {
    this.quantumStatus = {
      ...this.quantumStatus!,
      ...updates,
      lastUpdate: new Date(),
    };
    return this.quantumStatus;
  }

  async getCrawlerStatus(): Promise<CrawlerStatus | undefined> {
    return this.crawlerStatus;
  }

  async updateCrawlerStatus(updates: Partial<InsertCrawlerStatus>): Promise<CrawlerStatus> {
    this.crawlerStatus = {
      ...this.crawlerStatus!,
      ...updates,
      lastUpdate: new Date(),
    };
    return this.crawlerStatus;
  }

  async getSystemResources(): Promise<SystemResources | undefined> {
    return this.systemResources;
  }

  async updateSystemResources(updates: Partial<InsertSystemResources>): Promise<SystemResources> {
    this.systemResources = {
      ...this.systemResources!,
      ...updates,
      timestamp: new Date(),
    };
    return this.systemResources;
  }
}

export const storage = new MemStorage();
