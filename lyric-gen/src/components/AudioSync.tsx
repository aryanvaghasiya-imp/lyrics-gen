import React, { useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, Music } from 'lucide-react';

interface AudioSyncProps {
  audioFile: File | null;
  onAudioUpload: (file: File) => void;
  waveform: number[];
  currentTime: number;
  lyrics: any[];
  onTimeUpdate: (time: number) => void;
}

export const AudioSync: React.FC<AudioSyncProps> = ({
  audioFile,
  onAudioUpload,
  waveform,
  currentTime,
  lyrics,
  onTimeUpdate
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      onAudioUpload(file);
    }
  };

  const generateMockWaveform = () => {
    return Array.from({ length: 100 }, () => Math.random() * 0.8 + 0.2);
  };

  const displayWaveform = waveform.length > 0 ? waveform : generateMockWaveform();

  return (
    <Card className="p-6 bg-card/50 border-border">
      <Label className="text-lg font-semibold">Audio Synchronization</Label>
      
      <div className="space-y-4 mt-4">
        {!audioFile ? (
          <div 
            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg font-medium">Upload Audio File</p>
            <p className="text-sm text-muted-foreground">MP3, WAV, or M4A files supported</p>
            <Button variant="outline" className="mt-4">
              <Music className="w-4 h-4 mr-2" />
              Choose File
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{audioFile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(audioFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
              <Button variant="outline" onClick={() => onAudioUpload(null)}>
                Change File
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Waveform Preview</Label>
              <div className="h-20 bg-muted/30 rounded-lg p-4 flex items-end gap-1">
                {displayWaveform.map((amplitude, index) => {
                  const isActive = index / displayWaveform.length <= currentTime / 30; // Assuming 30s audio
                  return (
                    <div
                      key={index}
                      className={`flex-1 rounded-t transition-all duration-300 ${
                        isActive ? 'bg-primary' : 'bg-muted-foreground/30'
                      }`}
                      style={{ height: `${amplitude * 80}%` }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-muted/30 rounded">
                <p className="text-2xl font-bold">{lyrics.length}</p>
                <p className="text-sm text-muted-foreground">Lyric Lines</p>
              </div>
              <div className="p-3 bg-muted/30 rounded">
                <p className="text-2xl font-bold">
                  {lyrics.reduce((acc, line) => acc + line.timing, 0).toFixed(1)}s
                </p>
                <p className="text-sm text-muted-foreground">Total Duration</p>
              </div>
              <div className="p-3 bg-muted/30 rounded">
                <p className="text-2xl font-bold">
                  {(lyrics.reduce((acc, line) => acc + line.timing, 0) / lyrics.length).toFixed(1)}s
                </p>
                <p className="text-sm text-muted-foreground">Avg per Line</p>
              </div>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    </Card>
  );
};