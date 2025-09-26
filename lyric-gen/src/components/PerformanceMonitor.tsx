import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Gauge, Zap, Battery } from 'lucide-react';

interface PerformanceMonitorProps {
  performanceMode: boolean;
  onPerformanceModeChange: (enabled: boolean) => void;
}

export const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({
  performanceMode,
  onPerformanceModeChange
}) => {
  const [fps, setFps] = React.useState(60);
  const [memoryUsage, setMemoryUsage] = React.useState(45);

  // Simulate performance metrics
  React.useEffect(() => {
    const interval = setInterval(() => {
      setFps(prev => {
        const variation = performanceMode ? 2 : 10;
        return Math.max(30, Math.min(60, prev + (Math.random() - 0.5) * variation));
      });
      setMemoryUsage(prev => {
        const variation = performanceMode ? 5 : 15;
        return Math.max(20, Math.min(80, prev + (Math.random() - 0.5) * variation));
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [performanceMode]);

  const getPerformanceColor = (value: number, reverse = false) => {
    if (reverse) {
      return value > 70 ? 'text-red-500' : value > 50 ? 'text-yellow-500' : 'text-green-500';
    }
    return value > 70 ? 'text-green-500' : value > 50 ? 'text-yellow-500' : 'text-red-500';
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={performanceMode ? "default" : "outline"}
            size="sm"
            onClick={() => onPerformanceModeChange(!performanceMode)}
            className="flex items-center gap-2"
          >
            <Zap className={`w-4 h-4 ${performanceMode ? 'text-yellow-300' : ''}`} />
            {performanceMode ? 'Performance Mode' : 'Normal Mode'}
          </Button>
        </TooltipTrigger>
        <TooltipContent className="w-80 p-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Performance Mode</span>
              <Badge variant={performanceMode ? "default" : "outline"}>
                {performanceMode ? 'Enabled' : 'Disabled'}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  <Gauge className="w-3 h-3" />
                  <span>FPS:</span>
                </div>
                <span className={`font-mono ${getPerformanceColor(fps)}`}>
                  {Math.round(fps)} fps
                </span>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  <Battery className="w-3 h-3" />
                  <span>Memory:</span>
                </div>
                <span className={`font-mono ${getPerformanceColor(memoryUsage, true)}`}>
                  {memoryUsage}% used
                </span>
              </div>
            </div>
            
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">
                {performanceMode 
                  ? 'Optimized for smoother playback on older devices' 
                  : 'Full visual effects enabled. May impact performance.'
                }
              </p>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// Simple Badge component for the tooltip
const Badge: React.FC<{ variant: 'default' | 'outline'; children: React.ReactNode }> = ({ variant, children }) => (
  <span className={`px-2 py-1 rounded-full text-xs ${
    variant === 'default' ? 'bg-primary text-primary-foreground' : 'border border-border'
  }`}>
    {children}
  </span>
);