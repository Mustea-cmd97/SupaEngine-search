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
    const startTime = Date.now();
    
    // Simulate realistic search processing delay
    await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 800));
    
    // Generate realistic search results based on query
    const mockResults = this.generateSearchResults(request.query);
    
    // Apply search filtering and ranking
    const filteredResults = mockResults.filter(result => 
      result.title.toLowerCase().includes(request.query.toLowerCase()) ||
      result.description.toLowerCase().includes(request.query.toLowerCase())
    );

    // Simulate pagination
    const resultsPerPage = 8;
    const currentPage = request.page || 1;
    const startIndex = (currentPage - 1) * resultsPerPage;
    const paginatedResults = filteredResults.slice(startIndex, startIndex + resultsPerPage);

    return {
      results: paginatedResults,
      totalCount: filteredResults.length,
      currentPage: currentPage,
      totalPages: Math.ceil(filteredResults.length / resultsPerPage),
      responseTime: Date.now() - startTime,
      quantumEnhanced: true,
    };
  }

  private generateSearchResults(query: string): any[] {
    const queryLower = query.toLowerCase();
    
    // Base search results templates
    const baseResults = [
      {
        id: "1",
        title: "What is Quantum Computing? | IBM Research",
        description: "Quantum computing is a rapidly-emerging technology that harnesses the laws of quantum mechanics to solve problems too complex for classical computers.",
        url: "https://www.ibm.com/topics/quantum-computing",
        domain: "ibm.com",
        path: "topics › quantum-computing",
        score: 0.98,
        lastModified: new Date(Date.now() - 86400000 * 7),
        fileType: "html",
        sitelinks: [
          { title: "Quantum Advantages", url: "https://www.ibm.com/quantum/advantages" },
          { title: "Quantum Network", url: "https://www.ibm.com/quantum/network" },
        ]
      },
      {
        id: "2",
        title: "Quantum Computing Explained - Microsoft Azure",
        description: "Learn about quantum computing concepts, quantum algorithms, and how quantum computers could revolutionize computing.",
        url: "https://azure.microsoft.com/en-us/solutions/quantum-computing/",
        domain: "azure.microsoft.com",
        path: "solutions › quantum-computing",
        score: 0.96,
        lastModified: new Date(Date.now() - 86400000 * 3),
        fileType: "html",
      },
      {
        id: "3", 
        title: "Introduction to Quantum Computing | Google Research",
        description: "Google's approach to quantum computing and the development of quantum processors for solving complex problems.",
        url: "https://research.google/quantum/",
        domain: "research.google",
        path: "quantum",
        score: 0.94,
        lastModified: new Date(Date.now() - 86400000 * 5),
        fileType: "html",
        sitelinks: [
          { title: "Sycamore Processor", url: "https://research.google/quantum/sycamore" },
          { title: "Quantum Supremacy", url: "https://research.google/quantum/supremacy" },
        ]
      },
      {
        id: "4",
        title: "Quantum Computing: Current State and Future Prospects [PDF]",
        description: "A comprehensive review of quantum computing technologies, current achievements, and future applications in various industries.",
        url: "https://arxiv.org/pdf/2301.00001.pdf",
        domain: "arxiv.org",
        path: "pdf › 2301.00001",
        score: 0.91,
        lastModified: new Date(Date.now() - 86400000 * 30),
        fileType: "pdf",
      },
      {
        id: "5",
        title: "Quantum Computing Tutorial - GeeksforGeeks",
        description: "Step-by-step tutorial on quantum computing basics, quantum gates, algorithms, and programming with examples.",
        url: "https://www.geeksforgeeks.org/quantum-computing/",
        domain: "geeksforgeeks.org",
        path: "quantum-computing",
        score: 0.89,
        lastModified: new Date(Date.now() - 86400000 * 14),
        fileType: "html",
      },
      {
        id: "6",
        title: "Quantum Computing News & Updates - IEEE Spectrum",
        description: "Latest news, breakthroughs, and developments in quantum computing technology from IEEE Spectrum.",
        url: "https://spectrum.ieee.org/topic/quantum-computing/",
        domain: "spectrum.ieee.org",
        path: "topic › quantum-computing",
        score: 0.87,
        lastModified: new Date(Date.now() - 86400000 * 2),
        fileType: "html",
      },
      {
        id: "7",
        title: "Quantum Computing Applications in Machine Learning",
        description: "Explore how quantum computing can accelerate machine learning algorithms and solve optimization problems.",
        url: "https://www.nature.com/articles/s41586-021-03456-7",
        domain: "nature.com",
        path: "articles › quantum-ml",
        score: 0.85,
        lastModified: new Date(Date.now() - 86400000 * 60),
        fileType: "html",
      },
      {
        id: "8",
        title: "Quantum Search Algorithm - Wikipedia",
        description: "Grover's quantum search algorithm provides quadratic speedup for searching unsorted databases.",
        url: "https://en.wikipedia.org/wiki/Grover%27s_algorithm",
        domain: "wikipedia.org",
        path: "wiki › Grover's_algorithm",
        score: 0.83,
        lastModified: new Date(Date.now() - 86400000 * 10),
        fileType: "html",
      }
    ];

    // Customize results based on query
    return baseResults.map(result => {
      // Add query-specific modifications
      if (queryLower.includes('tutorial') || queryLower.includes('learn')) {
        if (result.domain === 'geeksforgeeks.org') result.score += 0.1;
      }
      
      if (queryLower.includes('search') || queryLower.includes('algorithm')) {
        if (result.title.toLowerCase().includes('search') || result.title.toLowerCase().includes('algorithm')) {
          result.score += 0.05;
        }
      }
      
      if (queryLower.includes('google') || queryLower.includes('research')) {
        if (result.domain.includes('google')) result.score += 0.1;
      }

      // Add AI re-ranking indicator for some results
      if (Math.random() > 0.5) {
        result.isAiReranked = true;
      }

      return result;
    }).sort((a, b) => b.score - a.score);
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
