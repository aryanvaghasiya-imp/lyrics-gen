import React, { useState, useMemo, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ArrowDown,
  Zap,
  Type,
  Waves,
  Move3D,
  Sparkles,
  Search,
  Star,
  TrendingUp,
  Heart,
  Clock,
  Copy,
  Check,
  Grid3X3,
  List,
  Play,
  Square,
} from "lucide-react";

interface AnimationControlsProps {
  selectedAnimation: string;
  onAnimationChange: (animation: string) => void;
}

// Enhanced animation styles mapped to your CSS classes
const animationStyles = {
  "fade-slide": {
    name: "Fade + Slide",
    description: "Smooth fade-in with upward slide motion",
    icon: ArrowDown,
    preview: "Elegant entrance",
    category: "entrance",
    popularity: 4,
    intensity: "subtle",
    cssClass: "animate-slide-in-smooth",
    demoText: "Welcome",
  },
  "zoom-bounce": {
    name: "Zoom + Bounce",
    description: "Dynamic zoom-in with bounce effect",
    icon: Zap,
    preview: "Energetic impact",
    category: "entrance",
    popularity: 5,
    intensity: "medium",
    cssClass: "animate-scale-glow",
    demoText: "Impact!",
  },
  typewriter: {
    name: "Typewriter",
    description: "Characters appear one by one with cursor",
    icon: Type,
    preview: "Classic typing effect",
    category: "sequential",
    popularity: 5,
    intensity: "medium",
    cssClass: "animate-typewriter",
    demoText: "Hello World",
  },
  "word-reveal": {
    name: "Word by Word",
    description: "Words appear sequentially with emphasis",
    icon: Type,
    preview: "Instagram trending",
    category: "sequential",
    popularity: 4,
    intensity: "medium",
    cssClass: "animate-word-stagger",
    demoText: "Amazing Text Reveal",
  },
  glitch: {
    name: "Glitch Style",
    description: "Digital distortion and shake effects",
    icon: Waves,
    preview: "Cyberpunk aesthetic",
    category: "special",
    popularity: 4,
    intensity: "high",
    cssClass: "animate-float-shake",
    demoText: "GLITCH",
  },
  float: {
    name: "Floating Motion",
    description: "Gentle up and down movement",
    icon: Move3D,
    preview: "Dreamy suspension",
    category: "motion",
    popularity: 3,
    intensity: "subtle",
    cssClass: "animate-float-smooth",
    demoText: "Floating",
  },
  "neon-flicker": {
    name: "Neon Flicker",
    description: "Electric neon sign flickering",
    icon: Sparkles,
    preview: "Retro neon vibe",
    category: "special",
    popularity: 5,
    intensity: "medium",
    cssClass: "animate-neon-flicker",
    demoText: "NEON",
  },
  bounce: {
    name: "Bouncy Entry",
    description: "Playful bouncing animation",
    icon: Move3D,
    preview: "Fun and energetic",
    category: "entrance",
    popularity: 4,
    intensity: "medium",
    cssClass: "animate-zoom-glow",
    demoText: "Bounce!",
  },
  shake: {
    name: "Shake Effect",
    description: "Attention-grabbing shake motion",
    icon: Waves,
    preview: "High impact",
    category: "special",
    popularity: 3,
    intensity: "high",
    cssClass: "animate-float-shake",
    demoText: "SHAKE",
  },
  "slide-left": {
    name: "Slide from Left",
    description: "Smooth slide in from left side",
    icon: ArrowDown,
    preview: "Cinematic sweep",
    category: "entrance",
    popularity: 3,
    intensity: "subtle",
    cssClass: "animate-slide-in-smooth",
    demoText: "Slide In",
  },
  "slide-right": {
    name: "Slide from Right",
    description: "Smooth slide in from right side",
    icon: ArrowDown,
    preview: "Dynamic entrance",
    category: "entrance",
    popularity: 3,
    intensity: "subtle",
    cssClass: "animate-slide-in-smooth",
    demoText: "Welcome",
  },
  flip: {
    name: "3D Flip",
    description: "3D rotation flip effect",
    icon: Move3D,
    preview: "Modern transition",
    category: "special",
    popularity: 4,
    intensity: "medium",
    cssClass: "animate-scale-glow",
    demoText: "FLIP",
  },
  rainbow: {
    name: "Rainbow Cycle",
    description: "Colors cycle through rainbow spectrum",
    icon: Sparkles,
    preview: "Colorful magic",
    category: "color",
    popularity: 4,
    intensity: "medium",
    cssClass: "animate-color-shift",
    demoText: "Rainbow",
  },
  "camera-shake": {
    name: "Camera Shake",
    description: "Subtle cinematic handheld shake",
    icon: Move3D,
    preview: "Realistic jitter",
    category: "motion",
    popularity: 3,
    intensity: "medium",
    cssClass: "animate-float-shake",
    demoText: "Camera",
  },
  "vhs-glitch": {
    name: "VHS Glitch",
    description: "Retro analog distortion flicker",
    icon: Waves,
    preview: "Old-school VHS",
    category: "special",
    popularity: 4,
    intensity: "high",
    cssClass: "animate-neon-flicker",
    demoText: "VHS",
  },
  parallax: {
    name: "Parallax Depth",
    description: "Layers move with depth illusion",
    icon: Move3D,
    preview: "3D cinematic feel",
    category: "motion",
    popularity: 3,
    intensity: "subtle",
    cssClass: "animate-float-smooth",
    demoText: "Depth",
  },
  "cinematic-pan": {
    name: "Cinematic Pan",
    description: "Smooth pan across the screen",
    icon: ArrowDown,
    preview: "Movie-like motion",
    category: "motion",
    popularity: 4,
    intensity: "subtle",
    cssClass: "animate-slide-in-smooth",
    demoText: "Cinematic",
  },
  "sparkle-reveal": {
    name: "Sparkle Reveal",
    description: "Text revealed with sparkles & glow",
    icon: Sparkles,
    preview: "Magical shine",
    category: "special",
    popularity: 5,
    intensity: "medium",
    cssClass: "animate-glow-spread",
    demoText: "Sparkle",
  },
  "glow-pulse": {
    name: "Glow Pulse",
    description: "Pulsating glow effect",
    icon: Sparkles,
    preview: "Rhythmic glowing",
    category: "special",
    popularity: 5,
    intensity: "medium",
    cssClass: "animate-glow-pulse",
    demoText: "Glow",
  },
  "soft-glow": {
    name: "Soft Glow",
    description: "Subtle breathing glow effect",
    icon: Sparkles,
    preview: "Elegant illumination",
    category: "special",
    popularity: 4,
    intensity: "subtle",
    cssClass: "animate-soft-glow",
    demoText: "Soft",
  },
  "breathing-glow": {
    name: "Breathing Glow",
    description: "Gentle pulse like breathing",
    icon: Sparkles,
    preview: "Calm rhythm",
    category: "special",
    popularity: 4,
    intensity: "subtle",
    cssClass: "animate-breathing-glow",
    demoText: "Breathe",
  },
};

// Category labels and colors
const categoryConfig = {
  entrance: {
    label: "Entrance",
    color: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  sequential: {
    label: "Sequential",
    color: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  },
  special: {
    label: "Special",
    color: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  },
  motion: {
    label: "Motion",
    color: "bg-green-500/20 text-green-300 border-green-500/30",
  },
  color: {
    label: "Color",
    color: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  },
};

// Intensity indicators
const intensityConfig = {
  subtle: { label: "Subtle", color: "bg-green-500/20 text-green-300", level: 1 },
  medium: { label: "Medium", color: "bg-yellow-500/20 text-yellow-300", level: 2 },
  high: { label: "High", color: "bg-red-500/20 text-red-300", level: 3 },
};

// Animation Preview Component
const AnimationPreview: React.FC<{ 
  animationKey: string; 
  animation: typeof animationStyles[keyof typeof animationStyles];
  isPlaying: boolean;
  onTogglePlay: (key: string) => void;
}> = ({ animationKey, animation, isPlaying, onTogglePlay }) => {
  const renderDemoText = () => {
    if (animationKey === "word-reveal") {
      return (
        <div className={animation.cssClass}>
          {animation.demoText.split(" ").map((word, i) => (
            <span key={i} className="inline-block mr-1">
              {word}
            </span>
          ))}
        </div>
      );
    }
    
    return (
      <div className={animation.cssClass}>
        {animation.demoText}
      </div>
    );
  };

  return (
    <div className="relative group">
      <div className={`w-full h-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg border border-gray-700/50 flex items-center justify-center transition-all duration-300 ${
        isPlaying ? 'ring-2 ring-primary/50' : ''
      }`}>
        <div className="text-lg font-semibold text-white/90">
          {renderDemoText()}
        </div>
      </div>
      
      <button
        onClick={() => onTogglePlay(animationKey)}
        className={`absolute top-2 right-2 p-1.5 rounded-full bg-black/50 backdrop-blur-sm border transition-all duration-200 ${
          isPlaying 
            ? 'border-primary/50 text-primary' 
            : 'border-white/20 text-white/70 hover:text-primary hover:border-primary/30'
        }`}
      >
        {isPlaying ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
      </button>
    </div>
  );
};

export const AnimationControls: React.FC<AnimationControlsProps> = ({
  selectedAnimation,
  onAnimationChange,
}) => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name" | "popularity" | "recent">("popularity");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentlyUsed, setRecentlyUsed] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [playingAnimation, setPlayingAnimation] = useState<string | null>(null);
  const [copiedAnimation, setCopiedAnimation] = useState<string | null>(null);

  // Load user preferences from localStorage
  useEffect(() => {
    const savedPrefs = localStorage.getItem('animationPreferences');
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs);
      setFavorites(prefs.favorites || []);
      setRecentlyUsed(prefs.recentlyUsed || []);
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    const prefs = { favorites, recentlyUsed };
    localStorage.setItem('animationPreferences', JSON.stringify(prefs));
  }, [favorites, recentlyUsed]);

  const toggleFavorite = (animationKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(animationKey) 
        ? prev.filter(fav => fav !== animationKey)
        : [...prev, animationKey]
    );
  };

  const handleAnimationSelect = (animationKey: string) => {
    onAnimationChange(animationKey);
    
    // Add to recently used
    setRecentlyUsed(prev => {
      const filtered = prev.filter(key => key !== animationKey);
      return [animationKey, ...filtered].slice(0, 5);
    });
  };

  const copyAnimationCode = (animationKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const animation = animationStyles[animationKey as keyof typeof animationStyles];
    const code = `className="${animation.cssClass}"`;
    
    navigator.clipboard.writeText(code);
    setCopiedAnimation(animationKey);
    setTimeout(() => setCopiedAnimation(null), 2000);
  };

  const toggleAnimationPlay = (animationKey: string) => {
    setPlayingAnimation(playingAnimation === animationKey ? null : animationKey);
  };

  // Filter and sort animations
  const filteredAnimations = useMemo(() => {
    let filtered = Object.entries(animationStyles).filter(
      ([key, anim]) =>
        anim.name.toLowerCase().includes(search.toLowerCase()) ||
        anim.description.toLowerCase().includes(search.toLowerCase()) ||
        anim.category.includes(search.toLowerCase())
    );

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        ([key, anim]) => anim.category === selectedCategory
      );
    }

    // Sort animations
    filtered.sort(([keyA, animA], [keyB, animB]) => {
      if (sortBy === "popularity") {
        return animB.popularity - animA.popularity;
      } else if (sortBy === "recent") {
        const aIndex = recentlyUsed.indexOf(keyA);
        const bIndex = recentlyUsed.indexOf(keyB);
        if (aIndex === -1 && bIndex === -1) return 0;
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      }
      return animA.name.localeCompare(animB.name);
    });

    // Bring favorites to top
    if (sortBy !== "recent") {
      filtered.sort(([keyA], [keyB]) => {
        const aFav = favorites.includes(keyA);
        const bFav = favorites.includes(keyB);
        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;
        return 0;
      });
    }

    return filtered;
  }, [search, selectedCategory, sortBy, favorites, recentlyUsed]);

  // Get unique categories for filter
  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      Object.values(animationStyles).map((anim) => anim.category)
    );
    return Array.from(uniqueCategories);
  }, []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Animation Style</Label>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === "grid" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === "list" 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <div className="text-sm text-muted-foreground">
            {filteredAnimations.length} animations
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search animations by name, description, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 pr-4 py-2 bg-background/50 border-border/50 focus:border-primary transition-all duration-200"
        />
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant={selectedCategory === "all" ? "default" : "outline"}
            className="cursor-pointer transition-all duration-200 hover:bg-primary/20"
            onClick={() => setSelectedCategory("all")}
          >
            All
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className={`cursor-pointer transition-all duration-200 hover:bg-primary/20 ${categoryConfig[category].color}`}
              onClick={() => setSelectedCategory(category)}
            >
              {categoryConfig[category].label}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => setSortBy("recent")}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all duration-200 ${
              sortBy === "recent"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Clock className="w-3 h-3" />
            Recent
          </button>
          <button
            onClick={() => setSortBy("popularity")}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all duration-200 ${
              sortBy === "popularity"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            Popular
          </button>
          <button
            onClick={() => setSortBy("name")}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all duration-200 ${
              sortBy === "name"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Type className="w-3 h-3" />
            A-Z
          </button>
        </div>
      </div>

      {/* Animation Grid/List */}
      <div className={`gap-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar ${
        viewMode === "grid" ? "grid grid-cols-1" : "space-y-2"
      }`}>
        {filteredAnimations.map(([key, animation]) => {
          const IconComponent = animation.icon;
          const isSelected = selectedAnimation === key;
          const isFavorite = favorites.includes(key);
          const isRecent = recentlyUsed.includes(key);

          return (
            <Card
              key={key}
              className={`cursor-pointer transition-all duration-300 border-2 group hover:scale-[1.02] hover:shadow-lg ${
                viewMode === "grid" ? "p-4" : "p-3"
              } ${
                isSelected
                  ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                  : "border-border/50 hover:border-primary/30 bg-card/50 hover:bg-card/80"
              }`}
              onClick={() => handleAnimationSelect(key)}
            >
              <div className={`flex items-start gap-3 ${viewMode === "list" ? "flex-row" : "flex-col"}`}>
                {/* Preview Section */}
                <div className={viewMode === "list" ? "w-32 flex-shrink-0" : "w-full"}>
                  <AnimationPreview
                    animationKey={key}
                    animation={animation}
                    isPlaying={playingAnimation === key}
                    onTogglePlay={toggleAnimationPlay}
                  />
                </div>

                {/* Content Section */}
                <div className="flex-1 min-w-0 space-y-2">
                  {/* Header with title and indicators */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h4 className={`font-semibold text-sm ${
                        isSelected ? "text-primary" : "text-foreground"
                      }`}>
                        {animation.name}
                      </h4>
                      
                      {/* Indicators */}
                      <div className="flex items-center gap-1">
                        {isFavorite && (
                          <Heart className="w-3 h-3 fill-red-400 text-red-400" />
                        )}
                        {isRecent && (
                          <Clock className="w-3 h-3 text-blue-400" />
                        )}
                        {isSelected && (
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => toggleFavorite(key, e)}
                        className={`p-1.5 rounded transition-all duration-200 ${
                          isFavorite
                            ? "text-red-400 hover:text-red-300"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Heart className={`w-3 h-3 ${isFavorite ? "fill-current" : ""}`} />
                      </button>
                      
                      <button
                        onClick={(e) => copyAnimationCode(key, e)}
                        className="p-1.5 rounded text-muted-foreground hover:text-foreground transition-all duration-200"
                      >
                        {copiedAnimation === key ? (
                          <Check className="w-3 h-3 text-green-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Category and Intensity badges */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      variant="outline"
                      className={`text-xs py-0 px-1.5 ${
                        categoryConfig[animation.category].color
                      }`}
                    >
                      {categoryConfig[animation.category].label}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs py-0 px-1.5 ${
                        intensityConfig[animation.intensity].color
                      }`}
                    >
                      {intensityConfig[animation.intensity].label}
                    </Badge>
                    
                    {/* Intensity Visual Indicator */}
                    <div className="flex gap-0.5">
                      {[1, 2, 3].map(i => (
                        <div
                          key={i}
                          className={`w-1 h-3 rounded-full transition-all duration-300 ${
                            i <= intensityConfig[animation.intensity].level
                              ? animation.intensity === "subtle" 
                                ? "bg-green-400" 
                                : animation.intensity === "medium" 
                                ? "bg-yellow-400" 
                                : "bg-red-400"
                              : "bg-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {animation.description}
                  </p>

                  {/* Popularity stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < animation.popularity
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">
                      {animation.popularity}.0
                    </span>
                  </div>

                  {/* CSS Class Info */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted-foreground">Class:</span>
                    <code className="bg-black/20 px-1.5 py-0.5 rounded text-primary font-mono">
                      {animation.cssClass}
                    </code>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* No results state */}
      {filteredAnimations.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No animations found matching your search.</p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="text-primary hover:underline text-xs mt-1"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};