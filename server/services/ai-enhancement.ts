import { spawn } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { openRouterClient } from './openrouter-client.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class AIEnhancementService {
  private pythonServicePath: string;

  constructor() {
    this.pythonServicePath = path.join(__dirname, 'pydantic-ai-service.py');
  }

  private async callPythonService(command: string, input: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const python = spawn('python3', [this.pythonServicePath, command, input], {
        stdio: ['pipe', 'pipe', 'pipe'],
        env: { ...process.env, OPENAI_API_KEY: process.env.OPENAI_API_KEY || 'SUPAAIBOT...' }
      });

      let stdout = '';
      let stderr = '';

      python.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      python.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      python.on('close', (code) => {
        if (code === 0) {
          try {
            // Try to parse JSON response, fallback to plain text
            const result = JSON.parse(stdout.trim());
            resolve(result);
          } catch {
            resolve({ result: stdout.trim() });
          }
        } else {
          reject(new Error(`Python service error: ${stderr}`));
        }
      });

      python.on('error', (error) => {
        reject(new Error(`Failed to start Python service: ${error.message}`));
      });
    });
  }

  async enhanceSearchQuery(query: string, context?: any): Promise<{
    enhanced_query: string;
    suggestions: string[];
    filters: any;
    intent: string;
    original_query: string;
  }> {
    try {
      // Try OpenRouter first for better performance
      const result = await openRouterClient.enhanceSearchQuery(query, context);
      return {
        enhanced_query: result.enhanced_query,
        suggestions: result.suggestions,
        filters: result.filters,
        intent: result.intent,
        original_query: query,
      };
    } catch (error) {
      console.error('OpenRouter enhancement failed, trying PydanticAI fallback:', error);
      
      // Fallback to PydanticAI service
      try {
        const result = await this.callPythonService('enhance_query', query);
        return result;
      } catch (fallbackError) {
        console.error('PydanticAI fallback failed:', fallbackError);
        return {
          enhanced_query: query,
          suggestions: this.getFallbackSuggestions(query),
          filters: {},
          intent: 'general',
          original_query: query,
        };
      }
    }
  }

  async generateSearchSuggestions(partialQuery: string): Promise<string[]> {
    try {
      // Try OpenRouter first for faster suggestions
      const suggestions = await openRouterClient.generateQuickSuggestions(partialQuery);
      if (suggestions.length > 0) {
        return suggestions;
      }
      
      // Fallback to PydanticAI
      const result = await this.callPythonService('suggestions', partialQuery);
      return Array.isArray(result) ? result : result.suggestions || [];
    } catch (error) {
      console.error('AI suggestions error:', error);
      return this.getFallbackSuggestions(partialQuery);
    }
  }

  async explainQuantumConcept(concept: string): Promise<string> {
    try {
      // Use OpenRouter for better quantum explanations
      const result = await openRouterClient.explainQuantumConcept(concept);
      return result.explanation;
    } catch (error) {
      console.error('OpenRouter quantum explanation failed, trying PydanticAI:', error);
      
      // Fallback to PydanticAI
      try {
        const result = await this.callPythonService('explain_quantum', concept);
        return result.result || result.explanation || `Quantum ${concept} is an advanced computational principle.`;
      } catch (fallbackError) {
        console.error('PydanticAI quantum explanation failed:', fallbackError);
        return `Quantum ${concept} is an advanced computational principle that enables faster and more efficient processing in search algorithms.`;
      }
    }
  }

  // New method for image analysis
  async analyzeImage(imageData: string, query?: string): Promise<{
    description: string;
    searchTerms: string[];
    confidence: number;
  }> {
    try {
      const result = await openRouterClient.analyzeImage(imageData, query);
      return {
        description: result.description,
        searchTerms: result.searchable_terms,
        confidence: result.confidence
      };
    } catch (error) {
      console.error('Image analysis error:', error);
      return {
        description: 'Unable to analyze image',
        searchTerms: [],
        confidence: 0.0
      };
    }
  }

  // New method for chat assistance
  async chatAssistant(message: string, context?: any): Promise<string> {
    try {
      return await openRouterClient.chatAssistant(message, context);
    } catch (error) {
      console.error('Chat assistant error:', error);
      return 'I apologize, but I cannot provide a response at the moment. Please try again later.';
    }
  }

  // Fallback suggestions when AI is not available
  getFallbackSuggestions(query: string): string[] {
    const suggestions = [
      `${query} tutorial`,
      `${query} guide`,
      `${query} examples`,
      `${query} documentation`,
      `what is ${query}`,
      `${query} best practices`,
      `${query} vs alternatives`,
      `${query} implementation`
    ];
    
    return suggestions.slice(0, 6);
  }
}

export const aiEnhancementService = new AIEnhancementService();