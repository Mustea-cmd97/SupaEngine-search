import { spawn } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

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
      const result = await this.callPythonService('enhance_query', query);
      return result;
    } catch (error) {
      console.error('AI query enhancement error:', error);
      return {
        enhanced_query: query,
        suggestions: [],
        filters: {},
        intent: 'general',
        original_query: query,
      };
    }
  }

  async generateSearchSuggestions(partialQuery: string): Promise<string[]> {
    try {
      const result = await this.callPythonService('suggestions', partialQuery);
      return Array.isArray(result) ? result : result.suggestions || [];
    } catch (error) {
      console.error('AI suggestions error:', error);
      return [];
    }
  }

  async explainQuantumConcept(concept: string): Promise<string> {
    try {
      const result = await this.callPythonService('explain_quantum', concept);
      return result.result || result.explanation || 'Quantum computing concept explanation not available.';
    } catch (error) {
      console.error('Quantum explanation error:', error);
      return `Quantum ${concept} is an advanced computational principle that enables faster and more efficient processing in search algorithms.`;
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