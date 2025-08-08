#!/usr/bin/env python3
"""
PydanticAI Service for SupaEngine
Provides AI-powered search enhancement using Claude 3.5 Sonnet via OpenRouter
"""

import asyncio
import os
import sys
from typing import Dict, Any, Optional
from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIModel

class SupaEngineAI:
    def __init__(self):
        # Get API key from environment or use placeholder
        api_key = os.getenv('OPENAI_API_KEY', 'SUPAAIBOT...')
        
        # Initialize the model with OpenRouter endpoint
        self.model = OpenAIModel(
            "anthropic/claude-3.5-sonnet",
            base_url="https://openrouter.ai/api/v1",
            api_key=api_key,
        )
        
        # Create specialized agents for different tasks
        self.search_agent = Agent(
            model=self.model,
            system_prompt="""You are a search assistant for SupaEngine, a quantum-powered search engine.
            
            Your tasks:
            1. Enhance search queries to be more effective
            2. Provide intelligent search suggestions
            3. Analyze search intent and recommend filters
            4. Summarize search results when requested
            
            Always provide concise, helpful responses that improve the search experience.
            Focus on being practical and actionable."""
        )
        
        self.quantum_agent = Agent(
            model=self.model,
            system_prompt="""You are a quantum computing expert for SupaEngine.
            
            Your tasks:
            1. Explain quantum computing concepts in simple terms
            2. Provide insights about quantum-enhanced search algorithms
            3. Help users understand quantum advantage in search
            4. Generate educational content about quantum computing
            
            Keep explanations accessible and engaging for non-experts."""
        )

    async def enhance_search_query(self, query: str, context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Enhance a search query using AI"""
        try:
            context_info = ""
            if context:
                context_info = f"\nContext: {context}"
            
            prompt = f"""Enhance this search query for better results: "{query}"{context_info}
            
            Provide:
            1. Enhanced query (improved keywords, synonyms)
            2. Suggested filters (domain, content type, language)
            3. Related search terms
            4. Search intent classification
            
            Respond in JSON format."""
            
            result = await self.search_agent.run(prompt)
            
            return {
                "enhanced_query": result.data.get("enhanced_query", query),
                "suggestions": result.data.get("suggestions", []),
                "filters": result.data.get("filters", {}),
                "intent": result.data.get("intent", "general"),
                "original_query": query
            }
            
        except Exception as e:
            print(f"Error enhancing query: {e}")
            return {
                "enhanced_query": query,
                "suggestions": [],
                "filters": {},
                "intent": "general",
                "original_query": query,
                "error": str(e)
            }

    async def generate_search_suggestions(self, partial_query: str) -> list:
        """Generate search suggestions based on partial input"""
        try:
            prompt = f"""Generate 5-8 search suggestions for the partial query: "{partial_query}"
            
            Focus on:
            1. Common search completions
            2. Related topics and concepts
            3. Different search angles
            4. Popular variations
            
            Return as a simple list of suggestions."""
            
            result = await self.search_agent.run(prompt)
            
            # Parse suggestions from the result
            suggestions = []
            if hasattr(result, 'data') and isinstance(result.data, list):
                suggestions = result.data[:8]  # Limit to 8 suggestions
            else:
                # Fallback parsing if result format is different
                suggestions = str(result).split('\n')[:8]
                suggestions = [s.strip('- ').strip() for s in suggestions if s.strip()]
            
            return suggestions
            
        except Exception as e:
            print(f"Error generating suggestions: {e}")
            return []

    async def analyze_search_results(self, query: str, results: list) -> Dict[str, Any]:
        """Analyze and summarize search results"""
        try:
            results_summary = []
            for result in results[:5]:  # Analyze top 5 results
                results_summary.append({
                    "title": result.get("title", ""),
                    "description": result.get("description", "")[:200],
                    "domain": result.get("domain", "")
                })
            
            prompt = f"""Analyze these search results for query: "{query}"
            
            Results:
            {results_summary}
            
            Provide:
            1. Brief summary of what the results cover
            2. Key themes and topics found
            3. Quality assessment of results
            4. Suggestions for refining the search
            
            Respond in JSON format."""
            
            result = await self.search_agent.run(prompt)
            
            return {
                "summary": result.data.get("summary", ""),
                "themes": result.data.get("themes", []),
                "quality_score": result.data.get("quality_score", 0.8),
                "refinement_suggestions": result.data.get("refinement_suggestions", [])
            }
            
        except Exception as e:
            print(f"Error analyzing results: {e}")
            return {
                "summary": f"Found {len(results)} results for your search.",
                "themes": [],
                "quality_score": 0.7,
                "refinement_suggestions": []
            }

    async def explain_quantum_concept(self, concept: str) -> str:
        """Explain quantum computing concepts"""
        try:
            prompt = f"""Explain the quantum computing concept: "{concept}"
            
            Provide a clear, accessible explanation that:
            1. Defines the concept simply
            2. Explains how it applies to search engines
            3. Gives a real-world analogy if helpful
            4. Keeps it under 150 words
            
            Make it engaging and easy to understand."""
            
            result = await self.quantum_agent.run(prompt)
            return str(result)
            
        except Exception as e:
            print(f"Error explaining quantum concept: {e}")
            return f"Quantum {concept} is an advanced computational principle that enables faster and more efficient processing in search algorithms."

# Global instance
ai_service = SupaEngineAI()

async def main():
    """CLI interface for testing"""
    if len(sys.argv) < 3:
        print("Usage: python pydantic-ai-service.py <command> <input>")
        print("Commands: enhance_query, suggestions, explain_quantum")
        return
    
    command = sys.argv[1]
    input_text = sys.argv[2]
    
    try:
        if command == "enhance_query":
            result = await ai_service.enhance_search_query(input_text)
            print(f"Enhanced Query: {result['enhanced_query']}")
            print(f"Suggestions: {result['suggestions']}")
            print(f"Intent: {result['intent']}")
            
        elif command == "suggestions":
            suggestions = await ai_service.generate_search_suggestions(input_text)
            print("Suggestions:")
            for i, suggestion in enumerate(suggestions, 1):
                print(f"{i}. {suggestion}")
                
        elif command == "explain_quantum":
            explanation = await ai_service.explain_quantum_concept(input_text)
            print("Explanation:")
            print(explanation)
            
        else:
            print(f"Unknown command: {command}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(main())