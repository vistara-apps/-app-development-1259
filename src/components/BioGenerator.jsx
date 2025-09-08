import { useState } from 'react';
import { Copy, RefreshCw } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import TextInput from './TextInput';
import LoadingSpinner from './LoadingSpinner';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAI } from '../hooks/useAI';

function BioGenerator() {
  const [formData, setFormData] = useState({
    interests: '',
    personality: '',
    lookingFor: '',
    ageRange: '',
  });
  const [generatedBios, setGeneratedBios] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);

  const { createSession } = usePaymentContext();
  const { generateBio } = useAI();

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
      await generateBios();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const generateBios = async () => {
    setIsGenerating(true);
    try {
      const prompt = `Generate 3 unique, engaging dating app bios for someone with these traits:
      
Interests: ${formData.interests}
Personality: ${formData.personality}
Looking for: ${formData.lookingFor}
Age range: ${formData.ageRange}

Make each bio distinctive, authentic, and designed to spark conversation. Keep them between 50-150 words each.`;

      const response = await generateBio(prompt);
      
      // Parse the response to extract individual bios
      const bios = response.split('\n\n').filter(bio => bio.trim().length > 0);
      setGeneratedBios(bios.slice(0, 3));
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Bio generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Bio copied to clipboard!');
  };

  const isFormValid = formData.interests && formData.personality && formData.lookingFor;

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <Card>
        <h3 className="text-xl font-semibold text-text mb-6">Tell us about yourself</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextInput
            label="Your Interests & Hobbies"
            placeholder="e.g., hiking, cooking, photography, reading..."
            value={formData.interests}
            onChange={(e) => handleInputChange('interests', e.target.value)}
          />
          <TextInput
            label="Your Personality"
            placeholder="e.g., outgoing, creative, adventurous, thoughtful..."
            value={formData.personality}
            onChange={(e) => handleInputChange('personality', e.target.value)}
          />
          <TextInput
            label="What you're looking for"
            placeholder="e.g., serious relationship, casual dating, adventure partner..."
            value={formData.lookingFor}
            onChange={(e) => handleInputChange('lookingFor', e.target.value)}
          />
          <TextInput
            label="Age Range (optional)"
            placeholder="e.g., 25-35"
            value={formData.ageRange}
            onChange={(e) => handleInputChange('ageRange', e.target.value)}
          />
        </div>
        
        <div className="mt-6 flex justify-center">
          <Button
            onClick={hasAccess ? generateBios : handlePayment}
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
                Generate New Bios
              </>
            ) : (
              `Generate Bios ($0.001)`
            )}
          </Button>
        </div>
      </Card>

      {/* Generated Bios */}
      {generatedBios.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white text-center">Your AI-Generated Bios</h3>
          {generatedBios.map((bio, index) => (
            <Card key={index}>
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h4 className="font-medium text-text mb-2">Bio Option {index + 1}</h4>
                  <p className="text-gray-700 leading-relaxed">{bio}</p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => copyToClipboard(bio)}
                  className="flex-shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default BioGenerator;