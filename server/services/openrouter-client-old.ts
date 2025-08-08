import OpenAI from 'openai';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

// OpenRouter client configuration
export class OpenRouterClient {
  private client: OpenAI;
  private siteUrl: string;
  private siteName: string;

  constructor() {
    this.siteUrl = process.env.SITE_URL || 'https://supaengine.replit.app';
    this.siteName = process.env.SITE_NAME || 'SupaEngine - Quantum-Powered Search';
    
    this.client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENAI_API_KEY,
      defaultHeaders: {
        "HTTP-Referer": this.siteUrl,
        "X-Title": this.siteName,
      }
    });
  }

  // Enhanced search query processing with Claude 3.5 Sonnet
  async enhanceSearchQuery(query: string, context?: any): Promise<{
    enhanced_query: string;
    suggestions: string[];
    intent: string;
    filters: any;
    confidence: number;
  }> {
    try {
      const completion = await this.client.chat.completions.create({
        extra_headers: {
          "HTTP-Referer": this.siteUrl,
          "X-Title": this.siteName,
        },
        model: "anthropic/claude-3.5-sonnet",
        messages: [
          {
            role: "system",
            content: `You are SupaEngine's AI query enhancement system. Analyze search queries and provide enhanced versions with context.

Your tasks:
1. Improve search queries for better results
2. Generate relevant search suggestions
3. Classify search intent
4. Suggest useful filters
5. Provide confidence scores

Always respond with valid JSON matching this structure:
{
  "enhanced_query": "improved search terms",
  "suggestions": ["suggestion1", "suggestion2", "suggestion3", "suggestion4", "suggestion5"],
  "intent": "informational|navigational|transactional|academic|news",
  "filters": {"domain": "", "time": "", "type": ""},
  "confidence": 0.95
}`
          },
          {
            role: "user",
            content: `Original query: "${query}"${context ? `\nContext: ${JSON.stringify(context)}` : ''}`
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      });

      const result = JSON.parse(completion.choices[0].message.content || '{}');
      return {
        enhanced_query: result.enhanced_query || query,
        suggestions: result.suggestions || [],
        intent: result.intent || 'general',
        filters: result.filters || {},
        confidence: result.confidence || 0.8
      };

    } catch (error) {
      console.error('OpenRouter query enhancement error:', error);
      return {
        enhanced_query: query,
        suggestions: [
          `${query} tutorial`,
          `${query} guide`,
          `what is ${query}`,
          `${query} examples`,
          `${query} documentation`,
        ],
        intent: 'general',
        filters: {},
        confidence: 0.5
      };
    }
  }

  // Fast search suggestions using lighter model
  async generateQuickSuggestions(partialQuery: string): Promise<string[]> {
    try {
      const completion = await this.client.chat.completions.create({
        extra_headers: {
          "HTTP-Referer": this.siteUrl,
          "X-Title": this.siteName,
        },
        model: "cognitivecomputations/dolphin-mistral-24b-venice-edition:free", // Free model for suggestions
        messages: [
          {
            role: "system",
            content: `Generate 6 search suggestions for the partial query. Focus on common, useful completions. Return only a JSON array of strings.`
          },
          {
            role: "user",
            content: `Partial query: "${partialQuery}"`
          }
        ],
        temperature: 0.4,
        max_tokens: 200
      });

      const content = completion.choices[0].message.content || '[]';
      try {
        const suggestions = JSON.parse(content);
        return Array.isArray(suggestions) ? suggestions.slice(0, 6) : [];
      } catch {
        // Fallback parsing if not JSON
        return content.split('\n')
          .map(s => s.replace(/^\d+\.\s*/, '').replace(/^[-*]\s*/, '').trim())
          .filter(s => s.length > 0)
          .slice(0, 6);
      }

    } catch (error) {
      console.error('OpenRouter suggestions error:', error);
      return [];
    }
  }

  // Multimodal image analysis
  async analyzeImage(imageData: string, query?: string): Promise<{
    description: string;
    objects: string[];
    scene: string;
    searchable_terms: string[];
    confidence: number;
  }> {
    try {
      // Convert base64 to proper format if needed
      const imageUrl = imageData.startsWith('data:') ? imageData : `data:image/jpeg;base64,${imageData}`;

      const completion = await this.client.chat.completions.create({
        extra_headers: {
          "HTTP-Referer": this.siteUrl,
          "X-Title": this.siteName,
        },
        model: "anthropic/claude-3.5-sonnet", // Claude supports vision
        messages: [
          {
            role: "system",
            content: `You are SupaEngine's image analysis AI. Analyze images for search purposes.

Provide detailed analysis including:
- Description of what you see
- Identifiable objects and people
- Scene/setting information
- Searchable terms for finding similar content

Always respond with valid JSON:
{
  "description": "detailed description",
  "objects": ["object1", "object2"],
  "scene": "scene description", 
  "searchable_terms": ["term1", "term2", "term3"],
  "confidence": 0.95
}`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: query ? `Analyze this image in context of search query: "${query}"` : "Analyze this image for search purposes"
              },
              {
                type: "image_url",
                image_url: { url: imageUrl }
              }
            ]
          }
        ],
        temperature: 0.2,
        max_tokens: 400
      });

      const result = JSON.parse(completion.choices[0].message.content || '{}');
      return {
        description: result.description || 'Image analysis not available',
        objects: result.objects || [],
        scene: result.scene || '',
        searchable_terms: result.searchable_terms || [],
        confidence: result.confidence || 0.7
      };

    } catch (error) {
      console.error('OpenRouter image analysis error:', error);
      return {
        description: 'Unable to analyze image',
        objects: [],
        scene: '',
        searchable_terms: [],
        confidence: 0.0
      };
    }
  }

  // Quantum concept explanations
  async explainQuantumConcept(concept: string): Promise<{
    explanation: string;
    applications: string[];
    difficulty_level: string;
    related_concepts: string[];
  }> {
    try {
      const completion = await this.client.chat.completions.create({
        extra_headers: {
          "HTTP-Referer": this.siteUrl,
          "X-Title": this.siteName,
        },
        model: "anthropic/claude-3.5-sonnet",
        messages: [
          {
            role: "system",
            content: `You are SupaEngine's quantum computing expert. Explain quantum concepts clearly and accessibly.

Focus on:
- Clear, jargon-free explanations
- Real-world applications in search/computing
- Connection to SupaEngine's quantum-enhanced search
- Related concepts for further learning

Respond with valid JSON:
{
  "explanation": "clear explanation under 200 words",
  "applications": ["app1", "app2", "app3"],
  "difficulty_level": "beginner|intermediate|advanced",
  "related_concepts": ["concept1", "concept2", "concept3"]
}`
          },
          {
            role: "user",
            content: `Explain the quantum computing concept: "${concept}"`
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      });

      const result = JSON.parse(completion.choices[0].message.content || '{}');
      return {
        explanation: result.explanation || `Quantum ${concept} is an advanced computational principle.`,
        applications: result.applications || [],
        difficulty_level: result.difficulty_level || 'intermediate',
        related_concepts: result.related_concepts || []
      };

    } catch (error) {
      console.error('OpenRouter quantum explanation error:', error);
      return {
        explanation: `Quantum ${concept} is an advanced computational principle that enables faster processing in search algorithms.`,
        applications: ['Search optimization', 'Data processing', 'Pattern recognition'],
        difficulty_level: 'intermediate',
        related_concepts: []
      };
    }
  }

  // General AI assistant for search help
  async chatAssistant(message: string, searchContext?: any): Promise<string> {
    try {
      const completion = await this.client.chat.completions.create({
        extra_headers: {
          "HTTP-Referer": this.siteUrl,
          "X-Title": this.siteName,
        },
        model: "anthropic/claude-3.5-sonnet",
        messages: [
          {
            role: "system",
            content: `You are SupaEngine's helpful search assistant. Help users with:
- Search strategies and tips
- Understanding search results
- Quantum computing concepts
- Technical questions about search engines
- General information requests

Be concise, helpful, and friendly. Keep responses under 150 words.`
          },
          {
            role: "user",
            content: message + (searchContext ? `\n\nSearch context: ${JSON.stringify(searchContext)}` : '')
          }
        ],
        temperature: 0.7,
        max_tokens: 300
      });

      return completion.choices[0].message.content || 'I apologize, but I cannot provide a response at the moment.';

    } catch (error) {
      console.error('OpenRouter chat error:', error);
      return 'I apologize, but I cannot provide a response at the moment. Please try again later.';
    }
  }
}

export const openRouterClient = new OpenRouterClient();