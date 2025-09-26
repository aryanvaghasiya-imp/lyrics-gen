import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { FontPreview } from './FontPreview';
import { VideoCanvas } from './VideoCanvas';
import { ColorPalette } from './ColorPalette';
import { AnimationControls } from './AnimationControls';
import { ExportOptions } from './ExportOptions';
import { Play, Pause, RotateCcw, Download } from 'lucide-react';
import { toast } from 'sonner';

export const LyricVideoGenerator = () => {
  const [lyrics, setLyrics] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [duration, setDuration] = useState([10]);
  const [comboMode, setComboMode] = useState(false);
  const [selectedPalette, setSelectedPalette] = useState('neon');
  const [glowEffect, setGlowEffect] = useState(true);
  const [fontCategory, setFontCategory] = useState('auto');
  const [exportQuality, setExportQuality] = useState('1080p');
  const [animationConfig, setAnimationConfig] = useState({
    type: 'fade-slide',
    intensity: 1,
    speed: 1,
    direction: 'up',
    easing: 'ease',
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const lyricLines = lyrics.split(',').map(line => line.trim()).filter(line => line.length > 0);

  const fontCategories = {
    auto: 'Auto Mix',
    cinematic: 'Modern Cinematic',
    handwritten: 'Handwritten/Cursive',
    retro: 'Retro/Aesthetic',
    futuristic: 'Futuristic/Tech',
    minimal: 'Minimal & Clean',
    graffiti: 'Graffiti/Bold',
    gaming: 'Gaming/Pixel'
  };

  const handlePlay = () => {
    if (lyricLines.length === 0) {
      toast.error('Please enter some lyrics first!');
      return;
    }

    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      toast.success('Playing lyric video preview!');
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentLine(0);
    toast.info('Video reset to beginning');
  };

  const handleExport = () => {
    if (lyricLines.length === 0) {
      toast.error('Please enter lyrics before exporting!');
      return;
    }

    toast.success(`Exporting video in ${exportQuality} quality...`);
    // Export functionality would be implemented here
  };

  useEffect(() => {
    if (isPlaying && lyricLines.length > 0) {
      const interval = setInterval(() => {
        setCurrentLine(prev => {
          if (prev >= lyricLines.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, (duration[0] * 1000) / lyricLines.length);

      return () => clearInterval(interval);
    }
  }, [isPlaying, lyricLines.length, duration]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-anton text-gradient-cinematic">
                LYRIC VIDEO GENERATOR
              </h1>
              <p className="text-muted-foreground font-inter">
                Create cinematic, animated lyric videos with professional effects
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={handlePlay}
                variant="default"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isPlaying ? 'Pause' : 'Play Preview'}
              </Button>
              <Button onClick={handleReset} variant="outline" size="lg">
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
              <Button onClick={handleExport} variant="secondary" size="lg">
                <Download className="w-5 h-5 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Panel - Controls */}
          <div className="xl:col-span-1 space-y-6">
            {/* Lyrics Input */}
            <Card className="p-6 bg-card border-border">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="lyrics" className="text-lg font-semibold">
                    Lyrics Input
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    {lyricLines.length} lines
                  </span>
                </div>
                <Textarea
                  id="lyrics"
                  placeholder="Enter your lyrics separated by commas...&#10;Example: You are the light, In my darkest night, Guiding me home"
                  value={lyrics}
                  onChange={(e) => setLyrics(e.target.value)}
                  className="min-h-[120px] bg-input border-border"
                  rows={6}
                />
                <p className="text-sm text-muted-foreground">
                  Separate each line with a comma. Each line will be animated individually.
                </p>
              </div>
            </Card>

            {/* Timing Controls */}
            <Card className="p-6 bg-card border-border">
              <div className="space-y-4">
                <Label className="text-lg font-semibold">Timing & Duration</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="duration">Total Duration</Label>
                    <span className="text-sm font-mono">{duration[0]}s</span>
                  </div>
                  <Slider
                    id="duration"
                    value={duration}
                    onValueChange={setDuration}
                    max={30}
                    min={3}
                    step={1}
                    className="w-full"
                  />
                  {lyricLines.length > 0 && (
                    <p className="text-sm text-muted-foreground">
                      ~{(duration[0] / lyricLines.length).toFixed(1)}s per line
                    </p>
                  )}
                </div>
              </div>
            </Card>

            {/* Style Settings */}
            <Card className="p-6 bg-card border-border">
              <div className="space-y-4">
                <Label className="text-lg font-semibold">Style Settings</Label>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="combo-mode">Combo Mode</Label>
                    <Switch
                      id="combo-mode"
                      checked={comboMode}
                      onCheckedChange={setComboMode}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Mix fonts and colors within each line
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="glow-effect">Glow Effects</Label>
                    <Switch
                      id="glow-effect"
                      checked={glowEffect}
                      onCheckedChange={setGlowEffect}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Font Category</Label>
                  <Select value={fontCategory} onValueChange={setFontCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(fontCategories).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <ColorPalette
                  selectedPalette={selectedPalette}
                  onPaletteChange={setSelectedPalette}
                />

                <AnimationControls
                  animationConfig={animationConfig}
                  onAnimationChange={setAnimationConfig}
                  glowEffect={glowEffect}
                  onGlowEffectChange={setGlowEffect}
                  comboMode={comboMode}
                  onComboModeChange={setComboMode}
                />
              </div>
            </Card>

            {/* Export Settings */}
            <ExportOptions
              exportQuality={exportQuality}
              onQualityChange={setExportQuality}
            />
          </div>

          {/* Center Panel - Video Canvas */}
          <div className="xl:col-span-2">
            <Card className="p-6 bg-card border-border">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg font-semibold">Video Preview</Label>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-3 h-3 bg-[#00FF00] rounded-sm"></div>
                    Chroma Green Background
                  </div>
                </div>

                <VideoCanvas
                  ref={canvasRef}
                  lyrics={lyricLines}
                  currentLine={currentLine}
                  isPlaying={isPlaying}
                  settings={{
                    comboMode,
                    selectedPalette,
                    animationConfig,
                    glowEffect,
                    fontCategory
                  }}
                />

                {lyricLines.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Current Line:</span>
                      <span className="font-mono">
                        {currentLine + 1} / {lyricLines.length}
                      </span>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <p className="text-lg font-medium">
                        {lyricLines[currentLine] || 'Ready to play...'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Font Preview */}
            <div className="mt-6">
              <FontPreview
                fontCategory={fontCategory}
                currentText={lyricLines[currentLine] || 'Sample Text'}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};