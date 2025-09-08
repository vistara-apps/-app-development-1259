import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Heart, Sparkles, Calendar, User } from 'lucide-react';
import BioGenerator from './components/BioGenerator';
import DateIdeaGenerator from './components/DateIdeaGenerator';
import Card from './components/Card';
import Button from './components/Button';

function App() {
  const [activeTab, setActiveTab] = useState('bio');

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="w-full max-w-4xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">SoulConnect</h1>
              <p className="text-white/80 text-sm">Craft your perfect dating profile</p>
            </div>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-4xl mx-auto px-4 pb-8">
        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Button
            variant={activeTab === 'bio' ? 'primary' : 'secondary'}
            onClick={() => setActiveTab('bio')}
            className="flex-1 flex items-center justify-center gap-2"
          >
            <User className="w-4 h-4" />
            AI Bio Generator
          </Button>
          <Button
            variant={activeTab === 'date' ? 'primary' : 'secondary'}
            onClick={() => setActiveTab('date')}
            className="flex-1 flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Date Ideas
          </Button>
        </div>

        {/* Welcome Card */}
        <Card className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-text mb-2">
            {activeTab === 'bio' ? 'Generate Your Perfect Bio' : 'Discover Amazing Date Ideas'}
          </h2>
          <p className="text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
            {activeTab === 'bio' 
              ? 'Tell us about yourself and let our AI craft compelling dating app bios that showcase your personality and attract meaningful connections.'
              : 'Share your interests and preferred vibe, and we\'ll suggest personalized date activities that create memorable experiences.'
            }
          </p>
        </Card>

        {/* Content */}
        {activeTab === 'bio' ? <BioGenerator /> : <DateIdeaGenerator />}
      </main>
    </div>
  );
}

export default App;