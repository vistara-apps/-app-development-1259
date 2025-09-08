import { useState, useCallback } from 'react';
import OpenAI from 'openai';

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  const generateBio = useCallback(async (prompt) => {
    setIsLoading(true);
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert dating profile writer who creates engaging, authentic, and conversation-starting bios for dating apps. Focus on highlighting personality, interests, and what makes someone unique.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.8,
      });

      return response.choices[0]?.message?.content || 'Unable to generate bio at this time.';
    } catch (error) {
      console.error('AI generation error:', error);
      throw new Error('Failed to generate bio. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [openai]);

  const generateDateIdeas = useCallback(async (prompt) => {
    setIsLoading(true);
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a creative date planning expert who suggests unique, memorable, and feasible date ideas that help people connect meaningfully. Focus on experiences that encourage conversation and shared enjoyment.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1200,
        temperature: 0.8,
      });

      return response.choices[0]?.message?.content || 'Unable to generate date ideas at this time.';
    } catch (error) {
      console.error('AI generation error:', error);
      throw new Error('Failed to generate date ideas. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [openai]);

  return {
    generateBio,
    generateDateIdeas,
    isLoading,
  };
}