import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Zap, Sparkles, Wand2, Clock, ThumbsUp, ThumbsDown } from 'lucide-react';

interface AISuggestion {
  id: string;
  type: 'rhyme' | 'metaphor' | 'improvement' | 'alternative';
  text: string;
  originalLine: string;
  confidence: number;
  reasoning: string;
}

interface AISuggestionsProps {
  currentLyrics: any[];
  onSuggestionApply: (suggestion: AISuggestion) => void;
}

export const AISuggestions: React.FC<AISuggestionsProps> = ({
  currentLyrics,
  onSuggestionApply
}) => {
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | AISuggestion['type']>('all');

  const generateSuggestions = async (type?: AISuggestion['type']) => {
    if (currentLyrics.length === 0) return;
    
    setIsLoading(true);
    
    // Simulate AI API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockSuggestions: AISuggestion[] = [
      {
        id: '1',
        type: 'rhyme',
        text: "You are the light, shining so bright",
        originalLine: currentLyrics[0]?.text || '',
        confidence: 0.89,
        reasoning: "Improved rhyme scheme while maintaining meaning"
      },
      {
        id: '2',
        type: 'metaphor',
        text: "You are the lighthouse in my stormy night",
        originalLine: currentLyrics[0]?.text || '',
        confidence: 0.92,
        reasoning: "Added nautical metaphor for stronger imagery"
      },
      {
        id: '3',
        type: 'improvement',
        text: "You are the light that guides me through the night",
        originalLine: currentLyrics[0]?.text || '',
        confidence: 0.85,
        reasoning: "Enhanced flow and syllable count"
      }
    ];

    setSuggestions(mockSuggestions.filter(s => !type || s.type === type));
    setIsLoading(false);
  };

  const handleFeedback = (suggestionId: string, helpful: boolean) => {
    // In a real app, send feedback to your AI service
    console.log(`Feedback for ${suggestionId}: ${helpful ? 'helpful' : 'not helpful'}`);
  };

  const filteredSuggestions = selectedType === 'all' 
    ? suggestions 
    : suggestions.filter(s => s.type === selectedType);

  const getTypeIcon = (type: AISuggestion['type']) => {
    switch (type) {
      case 'rhyme': return <Sparkles className="w-4 h-4" />;
      case 'metaphor': return <Wand2 className="w-4 h-4" />;
      case 'improvement': return <Zap className="w-4 h-4" />;
      case 'alternative': return <Clock className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: AISuggestion['type']) => {
    switch (type) {
      case 'rhyme': return 'bg-blue-100 text-blue-800';
      case 'metaphor': return 'bg-purple-100 text-purple-800';
      case 'improvement': return 'bg-green-100 text-green-800';
      case 'alternative': return 'bg-orange-100 text-orange-800';
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50/50 to-purple-50/50 border-blue-200">
      <Label className="text-lg font-semibold flex items-center gap-2">
        <Zap className="w-5 h-5 text-yellow-500" />
        AI Suggestions
      </Label>
      
      <div className="space-y-4 mt-4">
        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => generateSuggestions('rhyme')}
            disabled={isLoading}
          >
            <Sparkles className="w-4 h-4 mr-1" />
            Improve Rhymes
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => generateSuggestions('metaphor')}
            disabled={isLoading}
          >
            <Wand2 className="w-4 h-4 mr-1" />
            Add Metaphors
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => generateSuggestions('improvement')}
            disabled={isLoading}
          >
            <Zap className="w-4 h-4 mr-1" />
            Enhance Flow
          </Button>
          <Button 
            variant="default" 
            size="sm"
            onClick={() => generateSuggestions()}
            disabled={isLoading}
          >
            {isLoading ? 'Generating...' : 'Generate All'}
          </Button>
        </div>

        {/* Custom Prompt */}
        <div className="space-y-2">
          <Label>Custom Request</Label>
          <div className="flex gap-2">
            <Textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="E.g., 'Make it more romantic', 'Use beach imagery'..."
              className="flex-1 text-sm"
              rows={2}
            />
            <Button variant="outline" disabled={isLoading || !customPrompt.trim()}>
              <Zap className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Filter */}
        {suggestions.length > 0 && (
          <div className="flex flex-wrap gap-1">
            <Badge 
              variant={selectedType === 'all' ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedType('all')}
            >
              All
            </Badge>
            {['rhyme', 'metaphor', 'improvement', 'alternative'].map(type => (
              <Badge
                key={type}
                variant={selectedType === type ? 'default' : 'outline'}
                className={`cursor-pointer ${getTypeColor(type as AISuggestion['type'])}`}
                onClick={() => setSelectedType(type as AISuggestion['type'])}
              >
                {getTypeIcon(type as AISuggestion['type'])}
                {type}
              </Badge>
            ))}
          </div>
        )}

        {/* Suggestions List */}
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {isLoading ? (
            <div className="text-center py-4 text-muted-foreground">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2">AI is generating suggestions...</p>
            </div>
          ) : filteredSuggestions.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              <Zap className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No suggestions yet. Generate some to see AI improvements.</p>
            </div>
          ) : (
            filteredSuggestions.map(suggestion => (
              <div key={suggestion.id} className="p-3 bg-white/50 rounded-lg border">
                <div className="flex items-start justify-between mb-2">
                  <Badge className={getTypeColor(suggestion.type)}>
                    {getTypeIcon(suggestion.type)}
                    {suggestion.type}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: suggestion.confidence > 0.8 ? '#10B981' : 
                                       suggestion.confidence > 0.6 ? '#F59E0B' : '#EF4444'
                      }}
                    />
                    {Math.round(suggestion.confidence * 100)}% confidence
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-muted-foreground line-through mr-2">
                      {suggestion.originalLine}
                    </span>
                    <span className="font-medium">→</span>
                    <span className="font-semibold ml-2">{suggestion.text}</span>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">{suggestion.reasoning}</p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onSuggestionApply(suggestion)}
                    >
                      Apply
                    </Button>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleFeedback(suggestion.id, true)}
                      >
                        <ThumbsUp className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleFeedback(suggestion.id, false)}
                      >
                        <ThumbsDown className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Card>
  );
};