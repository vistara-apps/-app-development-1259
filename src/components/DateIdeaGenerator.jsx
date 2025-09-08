import { useState } from 'react';
import { MapPin, Heart, RefreshCw } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import TextInput from './TextInput';
import LoadingSpinner from './LoadingSpinner';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAI } from '../hooks/useAI';

function DateIdeaGenerator() {
  const [formData, setFormData] = useState({
    interests: '',
    location: '',
    vibe: '',
    budget: '',
  });
  const [generatedIdeas, setGeneratedIdeas] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);

  const { createSession } = usePaymentContext();
  const { generateDateIdeas } = useAI();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setHasAccess(true);
      await generateIdeas();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const generateIdeas = async () => {
    setIsGenerating(true);
    try {
      const prompt = `Generate 5 unique, creative date ideas based on these preferences:

Shared interests: ${formData.interests}
Location/Area: ${formData.location}
Desired vibe: ${formData.vibe}
Budget preference: ${formData.budget}

For each date idea, provide:
1. A catchy title
2. A brief description (2-3 sentences)
3. Why it's perfect for these preferences

Make them creative, feasible, and designed to create meaningful connections.`;

      const response = await generateDateIdeas(prompt);
      
      // Parse the response to extract individual date ideas
      const ideas = response.split('\n\n').filter(idea => idea.trim().length > 0);
      setGeneratedIdeas(ideas.slice(0, 5));
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Date idea generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const isFormValid = formData.interests && formData.vibe;

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <Card>
        <h3 className="text-xl font-semibold text-text mb-6">Design your perfect date</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextInput
            label="Shared Interests"
            placeholder="e.g., art, music, outdoor activities, food..."
            value={formData.interests}
            onChange={(e) => handleInputChange('interests', e.target.value)}
          />
          <TextInput
            label="Location/City"
            placeholder="e.g., New York, San Francisco, or 'outdoor locations'..."
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
          />
          <TextInput
            label="Desired Vibe"
            placeholder="e.g., romantic, adventurous, cozy, exciting..."
            value={formData.vibe}
            onChange={(e) => handleInputChange('vibe', e.target.value)}
          />
          <TextInput
            label="Budget (optional)"
            placeholder="e.g., free, under $50, moderate, high-end..."
            value={formData.budget}
            onChange={(e) => handleInputChange('budget', e.target.value)}
          />
        </div>
        
        <div className="mt-6 flex justify-center">
          <Button
            onClick={hasAccess ? generateIdeas : handlePayment}
            disabled={!isFormValid || isGenerating}
            className="px-8 py-3"
          >
            {isGenerating ? (
              <>
                <LoadingSpinner className="mr-2" />
                Generating...
              </>
            ) : hasAccess ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate New Ideas
              </>
            ) : (
              `Generate Date Ideas ($0.001)`
            )}
          </Button>
        </div>
      </Card>

      {/* Generated Date Ideas */}
      {generatedIdeas.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white text-center">Your Personalized Date Ideas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedIdeas.map((idea, index) => (
              <Card key={index}>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-text">Date Idea {index + 1}</h4>
                      <p className="text-gray-700 text-sm leading-relaxed mt-2">{idea}</p>
                    </div>
                  </div>
                  {formData.location && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      <span>{formData.location}</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default DateIdeaGenerator;