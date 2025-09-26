import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Download, Video, Image, FileText, Smartphone, Monitor, Tv, Cloud, Zap } from 'lucide-react';

interface ExportOptionsProps {
  exportQuality: string;
  onQualityChange: (quality: string) => void;
  onExport: () => void;
  videoDuration: number;
}

export const ExportOptions: React.FC<ExportOptionsProps> = ({
  exportQuality,
  onQualityChange,
  onExport,
  videoDuration
}) => {
  const [exportFormat, setExportFormat] = useState('mp4');
  const [includeWatermark, setIncludeWatermark] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const qualityOptions = [
    { value: '720p', label: '720p HD', icon: Smartphone, size: '~15-30MB' },
    { value: '1080p', label: '1080p Full HD', icon: Monitor, size: '~30-60MB' },
    { value: '1440p', label: '1440p 2K', icon: Tv, size: '~60-120MB' },
    { value: '2160p', label: '4K Ultra HD', icon: Tv, size: '~120-250MB' }
  ];

  const formatOptions = [
    { value: 'mp4', label: 'MP4 Video', icon: Video, description: 'Best quality, widely compatible' },
    { value: 'gif', label: 'Animated GIF', icon: Image, description: 'Small file size, no audio' },
    { value: 'webm', label: 'WebM Video', icon: Video, description: 'Modern web format, smaller size' },
    { value: 'png', label: 'PNG Sequence', icon: FileText, description: 'Individual frames, professional use' }
  ];

  const simulateExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setExportProgress(i);
    }
    
    setIsExporting(false);
    onExport();
  };

  const getEstimatedSize = () => {
    const baseSizes = { '720p': 20, '1080p': 50, '1440p': 100, '2160p': 200 };
    const durationMultiplier = videoDuration / 10;
    return Math.round(baseSizes[exportQuality as keyof typeof baseSizes] * durationMultiplier);
  };

  const selectedQuality = qualityOptions.find(q => q.value === exportQuality);
  const selectedFormat = formatOptions.find(f => f.value === exportFormat);

  return (
    <Card className="p-6 bg-card/50 border-border">
      <Label className="text-lg font-semibold flex items-center gap-2">
        <Download className="w-5 h-5" />
        Export Settings
      </Label>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        {/* Left Column - Settings */}
        <div className="space-y-6">
          {/* Format Selection */}
          <div className="space-y-3">
            <Label>Export Format</Label>
            <div className="grid grid-cols-2 gap-2">
              {formatOptions.map(format => (
                <Card 
                  key={format.value}
                  className={`p-3 cursor-pointer border-2 transition-all ${
                    exportFormat === format.value 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setExportFormat(format.value)}
                >
                  <div className="flex items-center gap-2">
                    <format.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{format.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{format.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Quality Settings */}
          <div className="space-y-3">
            <Label>Video Quality</Label>
            <Select value={exportQuality} onValueChange={onQualityChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {qualityOptions.map(quality => (
                  <SelectItem key={quality.value} value={quality.value}>
                    <div className="flex items-center gap-2">
                      <quality.icon className="w-4 h-4" />
                      {quality.label}
                      <Badge variant="outline" className="ml-auto">{quality.size}</Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <Label>Additional Options</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="watermark" className="text-sm font-medium">Include Watermark</Label>
                  <p className="text-xs text-muted-foreground">Add your logo or brand</p>
                </div>
                <Switch
                  id="watermark"
                  checked={includeWatermark}
                  onCheckedChange={setIncludeWatermark}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="optimize" className="text-sm font-medium">Optimize for Web</Label>
                  <p className="text-xs text-muted-foreground">Smaller file size, faster loading</p>
                </div>
                <Switch id="optimize" defaultChecked />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Preview & Export */}
        <div className="space-y-6">
          {/* Export Preview */}
          <Card className="p-4 bg-muted/30">
            <Label className="text-sm font-medium">Export Summary</Label>
            <div className="space-y-2 mt-2 text-sm">
              <div className="flex justify-between">
                <span>Format:</span>
                <span className="font-medium">{selectedFormat?.label}</span>
              </div>
              <div className="flex justify-between">
                <span>Quality:</span>
                <span className="font-medium">{selectedQuality?.label}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-medium">{videoDuration}s</span>
              </div>
              <div className="flex justify-between">
                <span>Watermark:</span>
                <span className="font-medium">{includeWatermark ? 'Yes' : 'No'}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Size:</span>
                <span className="font-medium">~{getEstimatedSize()}MB</span>
              </div>
            </div>
          </Card>

          {/* Progress Bar */}
          {isExporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Exporting...</span>
                <span>{exportProgress}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Export Button */}
          <Button 
            onClick={simulateExport}
            disabled={isExporting}
            className="w-full"
            size="lg"
          >
            {isExporting ? (
              <>
                <Zap className="w-4 h-4 mr-2 animate-pulse" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export Video
              </>
            )}
          </Button>

          {/* Quick Actions */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Quick Export</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" disabled={isExporting}>
                <Cloud className="w-3 h-3 mr-1" />
                Cloud Save
              </Button>
              <Button variant="outline" size="sm" disabled={isExporting}>
                <Smartphone className="w-3 h-3 mr-1" />
                Mobile Version
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};