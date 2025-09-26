import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Trash2, Clock, Edit3 } from 'lucide-react';

interface TimelineEditorProps {
  lyrics: Array<{ text: string; timing: number }>;
  onUpdateText: (index: number, text: string) => void;
  onUpdateTiming: (index: number, timing: number) => void;
  onRemoveLine: (index: number) => void;
}

export const TimelineEditor: React.FC<TimelineEditorProps> = ({
  lyrics,
  onUpdateText,
  onUpdateTiming,
  onRemoveLine
}) => {
  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {lyrics.map((line, index) => (
        <div key={index} className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg border">
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary/10 text-primary rounded-full text-sm font-bold">
            {index + 1}
          </div>
          
          <div className="flex-1 space-y-2">
            <Input
              value={line.text}
              onChange={(e) => onUpdateText(index, e.target.value)}
              placeholder={`Line ${index + 1}...`}
              className="bg-background"
            />
            
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <Slider
                value={[line.timing]}
                onValueChange={([value]) => onUpdateTiming(index, value)}
                max={10}
                min={0.5}
                step={0.1}
                className="flex-1"
              />
              <span className="text-sm font-mono w-12">{line.timing}s</span>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemoveLine(index)}
            className="text-destructive hover:text-destructive/80"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ))}
      
      {lyrics.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Edit3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No lyrics yet. Add your first line to get started!</p>
        </div>
      )}
    </div>
  );
};