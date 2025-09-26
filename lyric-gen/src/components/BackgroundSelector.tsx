import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Image, Video, Palette, Sparkles } from 'lucide-react'; // Replaced Gradient with Sparkles

interface BackgroundSelectorProps {
  background: any;
  onBackgroundChange: (background: any) => void;
}

export const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({
  background,
  onBackgroundChange
}) => {
  const [activeTab, setActiveTab] = useState<'color' | 'gradient' | 'image' | 'video'>('gradient');

  const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #000000 0%, #434343 100%)',
  ];

  return (
    <Card className="p-6 bg-card/50 border-border">
      <Label className="text-lg font-semibold">Background</Label>
      
      <div className="grid grid-cols-4 gap-2 mt-4 mb-4">
        <Button 
          variant={activeTab === 'color' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setActiveTab('color')}
        >
          <Palette className="w-4 h-4" />
        </Button>
        <Button 
          variant={activeTab === 'gradient' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setActiveTab('gradient')}
        >
          <Sparkles className="w-4 h-4" /> {/* Replaced Gradient with Sparkles */}
        </Button>
        <Button 
          variant={activeTab === 'image' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setActiveTab('image')}
        >
          <Image className="w-4 h-4" />
        </Button>
        <Button 
          variant={activeTab === 'video' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setActiveTab('video')}
        >
          <Video className="w-4 h-4" />
        </Button>
      </div>

      {activeTab === 'gradient' && (
        <div className="grid grid-cols-3 gap-2">
          {gradients.map((gradient, index) => (
            <div
              key={index}
              className="aspect-video rounded-md cursor-pointer border-2 hover:border-primary transition-all"
              style={{ background: gradient }}
              onClick={() => onBackgroundChange({
                ...background,
                type: 'gradient',
                value: gradient
              })}
            />
          ))}
        </div>
      )}

      <div className="space-y-3 mt-4">
        <div className="space-y-2">
          <Label>Opacity</Label>
          <Slider
            value={[background.opacity * 100]}
            onValueChange={([value]) => onBackgroundChange({
              ...background,
              opacity: value / 100
            })}
            max={100}
            min={0}
            step={1}
          />
        </div>
        
        <div className="space-y-2">
          <Label>Blur</Label>
          <Slider
            value={[background.blur]}
            onValueChange={([value]) => onBackgroundChange({
              ...background,
              blur: value
            })}
            max={10}
            min={0}
            step={0.1}
          />
        </div>
      </div>
    </Card>
  );
};