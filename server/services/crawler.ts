import { storage } from "../storage";
import { searchService } from "./search";

class CrawlerService {
  private isRunning = false;
  private crawlQueue: string[] = [];

  constructor() {
    // Initialize with some seed URLs
    this.crawlQueue = [
      "https://en.wikipedia.org/wiki/Quantum_computing",
      "https://en.wikipedia.org/wiki/Artificial_intelligence",
      "https://en.wikipedia.org/wiki/Machine_learning",
      "https://www.youtube.com/watch?v=JhHMJCUmq28",
    ];
  }

  async startCrawling(): Promise<void> {
    if (this.isRunning) {
      throw new Error("Crawler is already running");
    }

    this.isRunning = true;
    
    await storage.updateCrawlerStatus({
      isActive: true,
    });

    // Start background crawling process
    this.processCrawlQueue();
  }

  async stopCrawling(): Promise<void> {
    this.isRunning = false;
    
    await storage.updateCrawlerStatus({
      isActive: false,
    });
  }

  async updateCrawlerMetrics() {
    try {
      const currentStatus = await storage.getCrawlerStatus();
      if (!currentStatus) {
        throw new Error("Crawler status not found");
      }

      // Simulate crawler activity
      if (this.isRunning) {
        const newPagesCrawled = currentStatus.pagesCrawled + Math.floor(Math.random() * 10);
        const newQueueSize = Math.max(0, currentStatus.queueSize - Math.floor(Math.random() * 5));
        const newProgress = Math.min(1, currentStatus.indexingProgress + Math.random() * 0.05);

        return await storage.updateCrawlerStatus({
          pagesCrawled: newPagesCrawled,
          queueSize: newQueueSize,
          indexingProgress: newProgress,
        });
      }

      return currentStatus;
    } catch (error) {
      console.error("Crawler metrics update error:", error);
      throw new Error("Failed to update crawler metrics");
    }
  }

  private async processCrawlQueue(): Promise<void> {
    while (this.isRunning && this.crawlQueue.length > 0) {
      const url = this.crawlQueue.shift();
      if (!url) continue;

      try {
        await this.crawlPage(url);
        await this.sleep(2000); // Wait 2 seconds between requests
      } catch (error) {
        console.error(`Failed to crawl ${url}:`, error);
      }
    }

    if (this.isRunning) {
      // Refill queue with new URLs
      this.refillQueue();
      setTimeout(() => this.processCrawlQueue(), 5000); // Wait 5 seconds before next batch
    }
  }

  private async crawlPage(url: string): Promise<void> {
    try {
      // Check if URL is already indexed
      const existing = await storage.getDocumentByUrl(url);
      if (existing) {
        return;
      }

      // Simulate web crawling
      // In a real implementation, this would use libraries like:
      // - axios/fetch for HTTP requests
      // - cheerio for HTML parsing
      // - robots.txt parsing
      // - rate limiting
      
      const simulatedContent = this.generateSimulatedContent(url);
      
      // Index the document
      await searchService.indexDocument(url, simulatedContent);
      
      // Update crawler metrics
      await this.updateCrawlerMetrics();
      
      console.log(`Successfully crawled and indexed: ${url}`);
    } catch (error) {
      console.error(`Crawling error for ${url}:`, error);
      throw error;
    }
  }

  private generateSimulatedContent(url: string): string {
    // Generate simulated content based on URL
    if (url.includes("quantum")) {
      return `<title>Quantum Computing Guide</title>
        <h1>Understanding Quantum Computing</h1>
        <p>Quantum computing represents a revolutionary approach to computation that leverages quantum mechanical phenomena.</p>
        <p>Key concepts include superposition, entanglement, and quantum gates.</p>`;
    } else if (url.includes("ai") || url.includes("machine-learning")) {
      return `<title>Artificial Intelligence Overview</title>
        <h1>Introduction to AI and Machine Learning</h1>
        <p>Artificial Intelligence is transforming how we interact with technology.</p>
        <p>Machine learning algorithms enable computers to learn from data without explicit programming.</p>`;
    } else {
      return `<title>General Content</title>
        <h1>Web Content</h1>
        <p>This is general web content that has been crawled and indexed.</p>`;
    }
  }

  private refillQueue(): void {
    // Add more URLs to crawl queue
    const additionalUrls = [
      "https://en.wikipedia.org/wiki/Deep_learning",
      "https://en.wikipedia.org/wiki/Neural_network",
      "https://en.wikipedia.org/wiki/Computer_science",
      "https://en.wikipedia.org/wiki/Algorithm",
    ];

    additionalUrls.forEach(url => {
      if (!this.crawlQueue.includes(url)) {
        this.crawlQueue.push(url);
      }
    });
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  getCrawlQueue(): string[] {
    return [...this.crawlQueue];
  }

  getQueueSize(): number {
    return this.crawlQueue.length;
  }
}

export const crawlerService = new CrawlerService();
