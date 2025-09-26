import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FontPreview } from './FontPreview';
import { VideoCanvas } from './VideoCanvas';
import { ColorPalette } from './ColorPalette';
import { AnimationControls } from './AnimationControls';
import { ExportOptions } from './ExportOptions';
import { TimelineEditor } from './TimelineEditor';
import { BackgroundSelector } from './BackgroundSelector';
import { AudioSync } from './AudioSync';
import { TemplateGallery } from './TemplateGallery';
import { CollaborationPanel } from './CollaborationPanel';
import { AISuggestions } from './AISuggestions';
import { PerformanceMonitor } from './PerformanceMonitor';
import { Play, Pause, RotateCcw, Settings, Download, Upload, Users, Zap, Palette } from 'lucide-react';
import { toast } from 'sonner';

// Types
interface AnimationConfig {
  type: string;
  intensity: number;
  speed: number;
  direction: 'left' | 'right' | 'up' | 'down';
  easing: 'linear' | 'ease' | 'bounce' | 'elastic';
}

interface BackgroundConfig {
  type: 'color' | 'image' | 'video' | 'gradient';
  value: string;
  opacity: number;
  blur: number;
  url?: string;
}

interface LyricLine {
  text: string;
  timing: number;
  fontVariant?: string;
  colorVariant?: string;
}

interface Template {
  id: string;
  name: string;
  background: BackgroundConfig;
  fontCategory: string;
  palette: string;
  animation: AnimationConfig;
  thumbnail: string;
}

export const LyricVideoGenerator = () => {
  // State management
  const [lyrics, setLyrics] = useState<LyricLine[]>([{ text: '', timing: 2 }]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [totalDuration, setTotalDuration] = useState(10);
  const [comboMode, setComboMode] = useState(false);
  const [selectedPalette, setSelectedPalette] = useState('neon');
  const [animationConfig, setAnimationConfig] = useState<AnimationConfig>({
    type: 'fade-slide',
    intensity: 0.5,
    speed: 1.0,
    direction: 'up',
    easing: 'ease'
  });
  const [glowEffect, setGlowEffect] = useState(true);
  const [fontCategory, setFontCategory] = useState('auto');
  const [exportQuality, setExportQuality] = useState('1080p');
  const [background, setBackground] = useState<BackgroundConfig>({
    type: 'gradient',
    value: 'linear-gradient(135deg, #000428 0%, #004e92 100%)',
    opacity: 1,
    blur: 0
  });
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [waveform, setWaveform] = useState<number[]>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState('editor');
  const [performanceMode, setPerformanceMode] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Templates
  const templates: Template[] = [
    {
      id: 'cinematic',
      name: 'Cinematic Drama',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #000428 0%, #004e92 100%)',
        opacity: 1,
        blur: 0
      },
      fontCategory: 'cinematic',
      palette: 'cinematic',
      animation: {
        type: 'fade-slide',
        intensity: 0.7,
        speed: 0.8,
        direction: 'up',
        easing: 'ease'
      },
      thumbnail: '🎬'
    },
    {
      id: 'energetic',
      name: 'Energetic Pop',
      background: {
        type: 'gradient',
        value: 'linear-gradient(45deg, #ff6b6b 0%, #ffd93d 100%)',
        opacity: 1,
        blur: 0
      },
      fontCategory: 'futuristic',
      palette: 'neon',
      animation: {
        type: 'bounce',
        intensity: 0.9,
        speed: 1.2,
        direction: 'up',
        easing: 'bounce'
      },
      thumbnail: '⚡'
    }
  ];

  // Enhanced lyric lines with individual timing
  const lyricLines = lyrics.filter(line => line.text.trim().length > 0);

  // Handlers
  const handlePlay = useCallback(() => {
    if (lyricLines.length === 0) {
      toast.error('Please enter some lyrics first!');
      return;
    }
    
    setIsPlaying(!isPlaying);
    
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
    }
    
    if (!isPlaying) {
      toast.success('Playing lyric video preview!');
    }
  }, [isPlaying, lyricLines.length]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentLine(0);
    setCurrentTime(0);
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.pause();
    }
    
    toast.info('Video reset to beginning');
  }, []);

  const handleExport = useCallback(async () => {
    if (lyricLines.length === 0) {
      toast.error('Please enter lyrics before exporting!');
      return;
    }
    
    toast.success(`Exporting video in ${exportQuality} quality...`);
    
    // Simulate export process
    try {
      const exportData = {
        lyrics: lyricLines,
        settings: {
          animationConfig,
          background,
          fontCategory,
          selectedPalette,
          exportQuality
        }
      };
      
      // Here you would integrate with a video rendering service
      console.log('Exporting:', exportData);
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Video exported successfully!');
    } catch (error) {
      toast.error('Export failed. Please try again.');
    }
  }, [lyricLines, exportQuality, animationConfig, background, fontCategory, selectedPalette]);

  const applyTemplate = useCallback((template: Template) => {
    setBackground(template.background);
    setFontCategory(template.fontCategory);
    setSelectedPalette(template.palette);
    setAnimationConfig(template.animation);
    toast.success(`Applied ${template.name} template`);
  }, []);

  const updateLyricLine = useCallback((index: number, text: string) => {
    setLyrics(prev => prev.map((line, i) => 
      i === index ? { ...line, text } : line
    ));
  }, []);

  const updateLyricTiming = useCallback((index: number, timing: number) => {
    setLyrics(prev => prev.map((line, i) => 
      i === index ? { ...line, timing } : line
    ));
  }, []);

  const addLyricLine = useCallback(() => {
    setLyrics(prev => [...prev, { text: '', timing: 2 }]);
  }, []);

  const removeLyricLine = useCallback((index: number) => {
    setLyrics(prev => prev.filter((_, i) => i !== index));
  }, []);

  // Audio synchronization
  useEffect(() => {
    if (!audioFile || !audioRef.current) return;

    const audio = audioRef.current;
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      
      // Sync lyrics with audio
      let accumulatedTime = 0;
      for (let i = 0; i < lyricLines.length; i++) {
        accumulatedTime += lyricLines[i].timing;
        if (audio.currentTime <= accumulatedTime) {
          setCurrentLine(i);
          break;
        }
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    return () => audio.removeEventListener('timeupdate', handleTimeUpdate);
  }, [audioFile, lyricLines]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      if (e.code === 'Space') {
        e.preventDefault();
        handlePlay();
      } else if (e.code === 'KeyR' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleReset();
      } else if (e.code === 'KeyE' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleExport();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handlePlay, handleReset, handleExport]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Enhanced Header */}
      <div className="border-b border-border bg-card/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-anton text-gradient-cinematic bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                LYRIC VIDEO GENERATOR PRO
              </h1>
              <p className="text-muted-foreground font-inter flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Create professional animated lyric videos with advanced effects
              </p>
            </div>
            <div className="flex items-center gap-3">
              <PerformanceMonitor 
                performanceMode={performanceMode}
                onPerformanceModeChange={setPerformanceMode}
              />
              <Button 
                onClick={handlePlay}
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-lg"
              >
                {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isPlaying ? 'Pause' : 'Play Preview'}
                <kbd className="ml-2 px-1.5 py-0.5 text-xs bg-black/20 rounded">Space</kbd>
              </Button>
              <Button onClick={handleReset} variant="outline" size="lg">
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
                <kbd className="ml-2 px-1.5 py-0.5 text-xs bg-muted rounded">Ctrl+R</kbd>
              </Button>
              <Button onClick={handleExport} variant="secondary" size="lg" className="shadow-lg">
                <Download className="w-5 h-5 mr-2" />
                Export
                <kbd className="ml-2 px-1.5 py-0.5 text-xs bg-muted rounded">Ctrl+E</kbd>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl mx-auto">
            <TabsTrigger value="editor" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Editor
            </TabsTrigger>
            <TabsTrigger value="templates" className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Templates
            </TabsTrigger>
            <TabsTrigger value="audio" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Audio Sync
            </TabsTrigger>
            <TabsTrigger value="collaborate" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Collaborate
            </TabsTrigger>
          </TabsList>

          {/* Editor Tab */}
          <TabsContent value="editor" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left Panel - Enhanced Controls */}
              <div className="xl:col-span-1 space-y-6">
                <TemplateGallery 
                  templates={templates}
                  onTemplateSelect={applyTemplate}
                />

                <Card className="p-6 bg-card/50 border-border backdrop-blur-sm">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-lg font-semibold">Lyrics Editor</Label>
                      <Button variant="outline" size="sm" onClick={addLyricLine}>
                        Add Line
                      </Button>
                    </div>
                    
                    <TimelineEditor
                      lyrics={lyrics}
                      onUpdateText={updateLyricLine}
                      onUpdateTiming={updateLyricTiming}
                      onRemoveLine={removeLyricLine}
                    />
                    
                    <AISuggestions 
                      currentLyrics={lyrics}
                      onSuggestionApply={(suggestion) => {
                        // AI suggestion implementation
                        console.log('Applying AI suggestion:', suggestion);
                      }}
                    />
                  </div>
                </Card>

                <BackgroundSelector
                  background={background}
                  onBackgroundChange={setBackground}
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

              {/* Center Panel - Enhanced Video Canvas */}
              <div className="xl:col-span-2 space-y-6">
                <Card className="p-6 bg-card/50 border-border backdrop-blur-sm">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-lg font-semibold">Video Preview</Label>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                          {isPlaying ? 'Playing' : 'Paused'}
                        </div>
                        <div className="font-mono">
                          {Math.floor(currentTime / 60)}:{(currentTime % 60).toFixed(1).padStart(4, '0')}
                        </div>
                      </div>
                    </div>
                    
                    <VideoCanvas
                      ref={canvasRef}
                      lyrics={lyricLines}
                      currentLine={currentLine}
                      isPlaying={isPlaying}
                      background={background}
                      settings={{
                        comboMode,
                        selectedPalette,
                        animationConfig,
                        glowEffect,
                        fontCategory,
                        performanceMode
                      }}
                    />

                    {lyricLines.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Progress</span>
                          <span className="text-sm font-mono">
                            {currentLine + 1} / {lyricLines.length}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((currentLine + 1) / lyricLines.length) * 100}%` }}
                          />
                        </div>
                        <div className="text-center p-4 bg-gradient-to-r from-muted/50 to-muted/30 rounded-lg border">
                          <p className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                            {lyricLines[currentLine]?.text || 'Ready to play...'}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Duration: {lyricLines[currentLine]?.timing}s
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>

                <div className="grid grid-cols-2 gap-6">
                  <FontPreview 
                    fontCategory={fontCategory}
                    currentText={lyricLines[currentLine]?.text || 'Sample Text'}
                    comboMode={comboMode}
                  />
                  
                  <ColorPalette 
                    selectedPalette={selectedPalette}
                    onPaletteChange={setSelectedPalette}
                    comboMode={comboMode}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates">
            <TemplateGallery 
              templates={templates}
              onTemplateSelect={applyTemplate}
              expanded={true}
            />
          </TabsContent>

          {/* Audio Sync Tab */}
          <TabsContent value="audio">
            <AudioSync
              audioFile={audioFile}
              onAudioUpload={setAudioFile}
              waveform={waveform}
              currentTime={currentTime}
              lyrics={lyricLines}
              onTimeUpdate={setCurrentTime}
            />
            <audio ref={audioRef} className="hidden" />
          </TabsContent>

          {/* Collaborate Tab */}
          <TabsContent value="collaborate">
            <CollaborationPanel 
              lyrics={lyrics}
              onLyricsUpdate={setLyrics}
            />
          </TabsContent>
        </Tabs>

        {/* Enhanced Export Options */}
        <div className="mt-8">
          <ExportOptions
            exportQuality={exportQuality}
            onQualityChange={setExportQuality}
            onExport={handleExport}
            videoDuration={totalDuration}
          />
        </div>
      </div>
    </div>
  );
};