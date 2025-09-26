import React, { useState, useMemo } from 'react';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Star, Palette, Grid3X3, List, Copy, Check, Heart } from 'lucide-react';

interface ColorPaletteProps {
  selectedPalette: string;
  onPaletteChange: (palette: string) => void;
}

// Extended color palettes with more variations and video-specific colors
const colorPalettes = {
  // Enhanced Neon variations
  'neon-electric': {
    name: 'Electric Neon',
    description: 'Vibrant electric colors that pop (no green)',
    category: 'vibrant',
    popularity: 5,
    intensity: 'high',
    colors: [
      { name: 'Neon Cyan', value: 'hsl(var(--neon-cyan))', class: 'bg-[hsl(var(--neon-cyan))]' },
      { name: 'Neon Magenta', value: 'hsl(var(--neon-magenta))', class: 'bg-[hsl(var(--neon-magenta))]' },
      { name: 'Neon Orange', value: 'hsl(var(--neon-orange))', class: 'bg-[hsl(var(--neon-orange))]' },
      { name: 'Neon Pink', value: 'hsl(var(--neon-pink))', class: 'bg-[hsl(var(--neon-pink))]' },
      { name: 'Neon Blue', value: 'hsl(var(--neon-blue))', class: 'bg-[hsl(var(--neon-blue))]' },
      { name: 'Neon Purple', value: 'hsl(var(--neon-purple))', class: 'bg-[hsl(var(--neon-purple))]' },
      { name: 'Neon Yellow', value: 'hsl(var(--neon-yellow))', class: 'bg-[hsl(var(--neon-yellow))]' },
      { name: 'Neon Red', value: 'hsl(var(--neon-red))', class: 'bg-[hsl(var(--neon-red))]' }
    ]
  },
  'neon-pastel': {
    name: 'Pastel Neon',
    description: 'Softer neon tones for subtle elegance',
    category: 'soft',
    popularity: 4,
    intensity: 'medium',
    colors: [
      { name: 'Pastel Cyan', value: 'hsl(var(--pastel-cyan))', class: 'bg-[hsl(var(--pastel-cyan))]' },
      { name: 'Pastel Pink', value: 'hsl(var(--pastel-pink))', class: 'bg-[hsl(var(--pastel-pink))]' },
      { name: 'Pastel Purple', value: 'hsl(var(--pastel-purple))', class: 'bg-[hsl(var(--pastel-purple))]' },
      { name: 'Pastel Blue', value: 'hsl(var(--pastel-blue))', class: 'bg-[hsl(var(--pastel-blue))]' },
      { name: 'Pastel Orange', value: 'hsl(var(--pastel-orange))', class: 'bg-[hsl(var(--pastel-orange))]' },
      { name: 'Pastel Green', value: 'hsl(var(--pastel-green))', class: 'bg-[hsl(var(--pastel-green))]' },
      { name: 'Pastel Yellow', value: 'hsl(var(--pastel-yellow))', class: 'bg-[hsl(var(--pastel-yellow))]' },
      { name: 'Pastel Coral', value: 'hsl(var(--pastel-coral))', class: 'bg-[hsl(var(--pastel-coral))]' }
    ]
  },

  // Fire variations
  'fire-intense': {
    name: 'Intense Fire',
    description: 'Passionate reds, oranges, and yellows',
    category: 'warm',
    popularity: 4,
    intensity: 'high',
    colors: [
      { name: 'Fire Red', value: 'hsl(var(--fire-red))', class: 'bg-[hsl(var(--fire-red))]' },
      { name: 'Fire Orange', value: 'hsl(var(--fire-orange))', class: 'bg-[hsl(var(--fire-orange))]' },
      { name: 'Fire Yellow', value: 'hsl(var(--fire-yellow))', class: 'bg-[hsl(var(--fire-yellow))]' },
      { name: 'Fire Coral', value: 'hsl(var(--fire-coral))', class: 'bg-[hsl(var(--fire-coral))]' },
      { name: 'Fire Crimson', value: 'hsl(var(--fire-crimson))', class: 'bg-[hsl(var(--fire-crimson))]' },
      { name: 'Fire Amber', value: 'hsl(var(--fire-amber))', class: 'bg-[hsl(var(--fire-amber))]' },
      { name: 'Fire Scarlet', value: 'hsl(var(--fire-scarlet))', class: 'bg-[hsl(var(--fire-scarlet))]' },
      { name: 'Fire Vermilion', value: 'hsl(var(--fire-vermillion))', class: 'bg-[hsl(var(--fire-vermillion))]' }
    ]
  },
  'fire-warm': {
    name: 'Warm Glow',
    description: 'Softer fire tones for cozy vibes',
    category: 'warm',
    popularity: 3,
    intensity: 'medium',
    colors: [
      { name: 'Warm Red', value: 'hsl(var(--warm-red))', class: 'bg-[hsl(var(--warm-red))]' },
      { name: 'Warm Orange', value: 'hsl(var(--warm-orange))', class: 'bg-[hsl(var(--warm-orange))]' },
      { name: 'Warm Yellow', value: 'hsl(var(--warm-yellow))', class: 'bg-[hsl(var(--warm-yellow))]' },
      { name: 'Peach', value: 'hsl(var(--peach))', class: 'bg-[hsl(var(--peach))]' },
      { name: 'Apricot', value: 'hsl(var(--apricot))', class: 'bg-[hsl(var(--apricot))]' },
      { name: 'Terracotta', value: 'hsl(var(--terracotta))', class: 'bg-[hsl(var(--terracotta))]' },
      { name: 'Cinnamon', value: 'hsl(var(--cinnamon))', class: 'bg-[hsl(var(--cinnamon))]' },
      { name: 'Copper', value: 'hsl(var(--copper))', class: 'bg-[hsl(var(--copper))]' }
    ]
  },

  // Ice variations
  'ice-cold': {
    name: 'Frost Ice',
    description: 'Cool blues, cyans, and silvers',
    category: 'cool',
    popularity: 4,
    intensity: 'medium',
    colors: [
      { name: 'Ice Blue', value: 'hsl(var(--ice-blue))', class: 'bg-[hsl(var(--ice-blue))]' },
      { name: 'Ice Cyan', value: 'hsl(var(--ice-cyan))', class: 'bg-[hsl(var(--ice-cyan))]' },
      { name: 'Ice White', value: 'hsl(var(--ice-white))', class: 'bg-[hsl(var(--ice-white))]' },
      { name: 'Ice Silver', value: 'hsl(var(--ice-silver))', class: 'bg-[hsl(var(--ice-silver))]' },
      { name: 'Ice Mint', value: 'hsl(var(--ice-mint))', class: 'bg-[hsl(var(--ice-mint))]' },
      { name: 'Arctic Blue', value: 'hsl(var(--arctic-blue))', class: 'bg-[hsl(var(--arctic-blue))]' },
      { name: 'Frost Purple', value: 'hsl(var(--frost-purple))', class: 'bg-[hsl(var(--frost-purple))]' },
      { name: 'Polar White', value: 'hsl(var(--polar-white))', class: 'bg-[hsl(var(--polar-white))]' }
    ]
  },
  'ice-crystal': {
    name: 'Crystal Clear',
    description: 'Transparent icy tones with sparkle',
    category: 'cool',
    popularity: 3,
    intensity: 'subtle',
    colors: [
      { name: 'Crystal Blue', value: 'hsl(var(--crystal-blue))', class: 'bg-[hsl(var(--crystal-blue))]' },
      { name: 'Crystal Cyan', value: 'hsl(var(--crystal-cyan))', class: 'bg-[hsl(var(--crystal-cyan))]' },
      { name: 'Crystal Mint', value: 'hsl(var(--crystal-mint))', class: 'bg-[hsl(var(--crystal-mint))]' },
      { name: 'Crystal Lavender', value: 'hsl(var(--crystal-lavender))', class: 'bg-[hsl(var(--crystal-lavender))]' },
      { name: 'Crystal Silver', value: 'hsl(var(--crystal-silver))', class: 'bg-[hsl(var(--crystal-silver))]' },
      { name: 'Crystal Pearl', value: 'hsl(var(--crystal-pearl))', class: 'bg-[hsl(var(--crystal-pearl))]' },
      { name: 'Crystal Ice', value: 'hsl(var(--crystal-ice))', class: 'bg-[hsl(var(--crystal-ice))]' },
      { name: 'Crystal Frost', value: 'hsl(var(--crystal-frost))', class: 'bg-[hsl(var(--crystal-frost))]' }
    ]
  },

  // Pastel variations
  'pastel-soft': {
    name: 'Soft Pastel',
    description: 'Gentle, dreamy colors for elegant videos',
    category: 'soft',
    popularity: 5,
    intensity: 'subtle',
    colors: [
      { name: 'Pastel Peach', value: 'hsl(var(--pastel-peach))', class: 'bg-[hsl(var(--pastel-peach))]' },
      { name: 'Pastel Lavender', value: 'hsl(var(--pastel-lavender))', class: 'bg-[hsl(var(--pastel-lavender))]' },
      { name: 'Pastel Mint', value: 'hsl(var(--pastel-mint))', class: 'bg-[hsl(var(--pastel-mint))]' },
      { name: 'Pastel Blue', value: 'hsl(var(--pastel-blue))', class: 'bg-[hsl(var(--pastel-blue))]' },
      { name: 'Pastel Pink', value: 'hsl(var(--pastel-pink))', class: 'bg-[hsl(var(--pastel-pink))]' },
      { name: 'Pastel Yellow', value: 'hsl(var(--pastel-yellow))', class: 'bg-[hsl(var(--pastel-yellow))]' },
      { name: 'Pastel Coral', value: 'hsl(var(--pastel-coral))', class: 'bg-[hsl(var(--pastel-coral))]' },
      { name: 'Pastel Lilac', value: 'hsl(var(--pastel-lilac))', class: 'bg-[hsl(var(--pastel-lilac))]' }
    ]
  },
  'pastel-vintage': {
    name: 'Vintage Pastel',
    description: 'Retro-inspired muted pastel tones',
    category: 'soft',
    popularity: 4,
    intensity: 'subtle',
    colors: [
      { name: 'Vintage Rose', value: 'hsl(var(--vintage-rose))', class: 'bg-[hsl(var(--vintage-rose))]' },
      { name: 'Vintage Blue', value: 'hsl(var(--vintage-blue))', class: 'bg-[hsl(var(--vintage-blue))]' },
      { name: 'Vintage Green', value: 'hsl(var(--vintage-green))', class: 'bg-[hsl(var(--vintage-green))]' },
      { name: 'Vintage Yellow', value: 'hsl(var(--vintage-yellow))', class: 'bg-[hsl(var(--vintage-yellow))]' },
      { name: 'Vintage Peach', value: 'hsl(var(--vintage-peach))', class: 'bg-[hsl(var(--vintage-peach))]' },
      { name: 'Vintage Lavender', value: 'hsl(var(--vintage-lavender))', class: 'bg-[hsl(var(--vintage-lavender))]' },
      { name: 'Vintage Mint', value: 'hsl(var(--vintage-mint))', class: 'bg-[hsl(var(--vintage-mint))]' },
      { name: 'Vintage Coral', value: 'hsl(var(--vintage-coral))', class: 'bg-[hsl(var(--vintage-coral))]' }
    ]
  },

  // Metallic variations
  'metallic-luxury': {
    name: 'Luxury Metal',
    description: 'Rich metallic gradients and finishes',
    category: 'metallic',
    popularity: 4,
    intensity: 'medium',
    colors: [
      { name: 'Gold', value: 'hsl(var(--metallic-gold))', class: 'bg-[hsl(var(--metallic-gold))]' },
      { name: 'Silver', value: 'hsl(var(--metallic-silver))', class: 'bg-[hsl(var(--metallic-silver))]' },
      { name: 'Copper', value: 'hsl(var(--metallic-copper))', class: 'bg-[hsl(var(--metallic-copper))]' },
      { name: 'Bronze', value: 'hsl(var(--metallic-bronze))', class: 'bg-[hsl(var(--metallic-bronze))]' },
      { name: 'Platinum', value: 'hsl(var(--metallic-platinum))', class: 'bg-[hsl(var(--metallic-platinum))]' },
      { name: 'Rose Gold', value: 'hsl(var(--metallic-rose-gold))', class: 'bg-[hsl(var(--metallic-rose-gold))]' },
      { name: 'Brass', value: 'hsl(var(--metallic-brass))', class: 'bg-[hsl(var(--metallic-brass))]' },
      { name: 'Chrome', value: 'hsl(var(--metallic-chrome))', class: 'bg-[hsl(var(--metallic-chrome))]' }
    ]
  },

  // Cinematic variations
  'cinematic-classic': {
    name: 'Movie Magic',
    description: 'Classic film-inspired colors',
    category: 'cinematic',
    popularity: 5,
    intensity: 'medium',
    colors: [
      { name: 'Cinematic White', value: 'hsl(var(--cinematic-white))', class: 'bg-[hsl(var(--cinematic-white))]' },
      { name: 'Cinematic Black', value: 'hsl(var(--cinematic-black))', class: 'bg-[hsl(var(--cinematic-black))]' },
      { name: 'Cinematic Gold', value: 'hsl(var(--cinematic-gold))', class: 'bg-[hsl(var(--cinematic-gold))]' },
      { name: 'Cinematic Silver', value: 'hsl(var(--cinematic-silver))', class: 'bg-[hsl(var(--cinematic-silver))]' },
      { name: 'Cinematic Red', value: 'hsl(var(--cinematic-red))', class: 'bg-[hsl(var(--cinematic-red))]' },
      { name: 'Cinematic Blue', value: 'hsl(var(--cinematic-blue))', class: 'bg-[hsl(var(--cinematic-blue))]' },
      { name: 'Cinematic Green', value: 'hsl(var(--cinematic-green))', class: 'bg-[hsl(var(--cinematic-green))]' },
      { name: 'Cinematic Purple', value: 'hsl(var(--cinematic-purple))', class: 'bg-[hsl(var(--cinematic-purple))]' }
    ]
  },

  // Gradient variations
  'gradient-vibrant': {
    name: 'Vibrant Gradients',
    description: 'Bold color transitions for impact',
    category: 'gradient',
    popularity: 5,
    intensity: 'high',
    colors: [
      { name: 'Neon Gradient', value: 'linear-gradient(45deg, hsl(var(--neon-cyan)), hsl(var(--neon-magenta)))', class: 'bg-gradient-to-r from-[hsl(var(--neon-cyan))] to-[hsl(var(--neon-magenta))]' },
      { name: 'Fire Gradient', value: 'linear-gradient(45deg, hsl(var(--fire-red)), hsl(var(--fire-orange)))', class: 'bg-gradient-to-r from-[hsl(var(--fire-red))] to-[hsl(var(--fire-orange))]' },
      { name: 'Ice Gradient', value: 'linear-gradient(45deg, hsl(var(--ice-blue)), hsl(var(--ice-cyan)))', class: 'bg-gradient-to-r from-[hsl(var(--ice-blue))] to-[hsl(var(--ice-cyan))]' },
      { name: 'Sunset Gradient', value: 'linear-gradient(45deg, hsl(var(--sunset-orange)), hsl(var(--sunset-purple)))', class: 'bg-gradient-to-r from-[hsl(var(--sunset-orange))] to-[hsl(var(--sunset-purple))]' },
      { name: 'Ocean Gradient', value: 'linear-gradient(45deg, hsl(var(--ocean-blue)), hsl(var(--ocean-green)))', class: 'bg-gradient-to-r from-[hsl(var(--ocean-blue))] to-[hsl(var(--ocean-green))]' },
      { name: 'Forest Gradient', value: 'linear-gradient(45deg, hsl(var(--forest-green)), hsl(var(--forest-teal)))', class: 'bg-gradient-to-r from-[hsl(var(--forest-green))] to-[hsl(var(--forest-teal))]' },
      { name: 'Royal Gradient', value: 'linear-gradient(45deg, hsl(var(--royal-purple)), hsl(var(--royal-blue)))', class: 'bg-gradient-to-r from-[hsl(var(--royal-purple))] to-[hsl(var(--royal-blue))]' },
      { name: 'Candy Gradient', value: 'linear-gradient(45deg, hsl(var(--candy-pink)), hsl(var(--candy-blue)))', class: 'bg-gradient-to-r from-[hsl(var(--candy-pink))] to-[hsl(var(--candy-blue))]' }
    ]
  },

  // New: Monochrome variations for lyrics readability
  'monochrome-clean': {
    name: 'Clean Monochrome',
    description: 'High-contrast colors for maximum readability',
    category: 'readable',
    popularity: 5,
    intensity: 'medium',
    colors: [
      { name: 'Pure White', value: 'hsl(var(--pure-white))', class: 'bg-[hsl(var(--pure-white))]' },
      { name: 'Pure Black', value: 'hsl(var(--pure-black))', class: 'bg-[hsl(var(--pure-black))]' },
      { name: 'Light Gray', value: 'hsl(var(--light-gray))', class: 'bg-[hsl(var(--light-gray))]' },
      { name: 'Dark Gray', value: 'hsl(var(--dark-gray))', class: 'bg-[hsl(var(--dark-gray))]' },
      { name: 'Off White', value: 'hsl(var(--off-white))', class: 'bg-[hsl(var(--off-white))]' },
      { name: 'Charcoal', value: 'hsl(var(--charcoal))', class: 'bg-[hsl(var(--charcoal))]' },
      { name: 'Silver Gray', value: 'hsl(var(--silver-gray))', class: 'bg-[hsl(var(--silver-gray))]' },
      { name: 'Graphite', value: 'hsl(var(--graphite))', class: 'bg-[hsl(var(--graphite))]' }
    ]
  },

  // New: Seasonal variations
  'seasonal-spring': {
    name: 'Spring Fresh',
    description: 'Fresh spring colors for upbeat lyrics',
    category: 'seasonal',
    popularity: 4,
    intensity: 'medium',
    colors: [
      { name: 'Spring Green', value: 'hsl(var(--spring-green))', class: 'bg-[hsl(var(--spring-green))]' },
      { name: 'Spring Pink', value: 'hsl(var(--spring-pink))', class: 'bg-[hsl(var(--spring-pink))]' },
      { name: 'Spring Yellow', value: 'hsl(var(--spring-yellow))', class: 'bg-[hsl(var(--spring-yellow))]' },
      { name: 'Spring Blue', value: 'hsl(var(--spring-blue))', class: 'bg-[hsl(var(--spring-blue))]' },
      { name: 'Spring Lilac', value: 'hsl(var(--spring-lilac))', class: 'bg-[hsl(var(--spring-lilac))]' },
      { name: 'Spring Mint', value: 'hsl(var(--spring-mint))', class: 'bg-[hsl(var(--spring-mint))]' },
      { name: 'Spring Coral', value: 'hsl(var(--spring-coral))', class: 'bg-[hsl(var(--spring-coral))]' },
      { name: 'Spring Peach', value: 'hsl(var(--spring-peach))', class: 'bg-[hsl(var(--spring-peach))]' }
    ]
  },

  // New: Holiday variations
  'holiday-festive': {
    name: 'Festive Holidays',
    description: 'Celebratory colors for special occasions',
    category: 'holiday',
    popularity: 4,
    intensity: 'high',
    colors: [
      { name: 'Festive Red', value: 'hsl(var(--festive-red))', class: 'bg-[hsl(var(--festive-red))]' },
      { name: 'Festive Green', value: 'hsl(var(--festive-green))', class: 'bg-[hsl(var(--festive-green))]' },
      { name: 'Festive Gold', value: 'hsl(var(--festive-gold))', class: 'bg-[hsl(var(--festive-gold))]' },
      { name: 'Festive Silver', value: 'hsl(var(--festive-silver))', class: 'bg-[hsl(var(--festive-silver))]' },
      { name: 'Festive Blue', value: 'hsl(var(--festive-blue))', class: 'bg-[hsl(var(--festive-blue))]' },
      { name: 'Festive Purple', value: 'hsl(var(--festive-purple))', class: 'bg-[hsl(var(--festive-purple))]' },
      { name: 'Festive Pink', value: 'hsl(var(--festive-pink))', class: 'bg-[hsl(var(--festive-pink))]' },
      { name: 'Festive Orange', value: 'hsl(var(--festive-orange))', class: 'bg-[hsl(var(--festive-orange))]' }
    ]
  }
};

// Category configuration
const categoryConfig = {
  vibrant: { label: 'Vibrant', color: 'bg-pink-500/20 text-pink-300 border-pink-500/30' },
  warm: { label: 'Warm', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
  cool: { label: 'Cool', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  soft: { label: 'Soft', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  metallic: { label: 'Metallic', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
  cinematic: { label: 'Cinematic', color: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  gradient: { label: 'Gradient', color: 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-purple-300 border-purple-500/30' },
  readable: { label: 'Readable', color: 'bg-green-500/20 text-green-300 border-green-500/30' },
  seasonal: { label: 'Seasonal', color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
  holiday: { label: 'Holiday', color: 'bg-red-500/20 text-red-300 border-red-500/30' }
};

// Intensity configuration
const intensityConfig = {
  subtle: { label: 'Subtle', color: 'bg-green-500/20 text-green-300', level: 1 },
  medium: { label: 'Medium', color: 'bg-yellow-500/20 text-yellow-300', level: 2 },
  high: { label: 'High', color: 'bg-red-500/20 text-red-300', level: 3 }
};

export const ColorPalette: React.FC<ColorPaletteProps> = ({ 
  selectedPalette, 
  onPaletteChange 
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'popularity'>('popularity');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  // Filter and sort palettes
  const filteredPalettes = useMemo(() => {
    let filtered = Object.entries(colorPalettes).filter(
      ([key, palette]) =>
        palette.name.toLowerCase().includes(search.toLowerCase()) ||
        palette.description.toLowerCase().includes(search.toLowerCase()) ||
        palette.category.includes(search.toLowerCase())
    );

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(([key, palette]) => palette.category === selectedCategory);
    }

    // Sort palettes
    filtered.sort(([keyA, paletteA], [keyB, paletteB]) => {
      if (sortBy === 'popularity') {
        return paletteB.popularity - paletteA.popularity;
      }
      return paletteA.name.localeCompare(paletteB.name);
    });

    // Bring favorites to top
    filtered.sort(([keyA], [keyB]) => {
      const aFav = favorites.includes(keyA);
      const bFav = favorites.includes(keyB);
      if (aFav && !bFav) return -1;
      if (!aFav && bFav) return 1;
      return 0;
    });

    return filtered;
  }, [search, selectedCategory, sortBy, favorites]);

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      Object.values(colorPalettes).map(palette => palette.category)
    );
    return Array.from(uniqueCategories);
  }, []);

  const toggleFavorite = (paletteKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(paletteKey) 
        ? prev.filter(fav => fav !== paletteKey)
        : [...prev, paletteKey]
    );
  };

  const copyColorValue = (colorValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(colorValue);
    setCopiedColor(colorValue);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Color Palettes</Label>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'grid' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'list' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <div className="text-sm text-muted-foreground">
            {filteredPalettes.length} palettes
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search palettes by name, description, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 pr-4 py-2 bg-background/50 border-border/50 focus:border-primary transition-all duration-200"
        />
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            className="cursor-pointer transition-all duration-200 hover:bg-primary/20"
            onClick={() => setSelectedCategory('all')}
          >
            All
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className={`cursor-pointer transition-all duration-200 hover:bg-primary/20 ${categoryConfig[category].color}`}
              onClick={() => setSelectedCategory(category)}
            >
              {categoryConfig[category].label}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => setSortBy('popularity')}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all duration-200 ${
              sortBy === 'popularity'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Star className="w-3 h-3" />
            Popular
          </button>
          <button
            onClick={() => setSortBy('name')}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all duration-200 ${
              sortBy === 'name'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            A-Z
          </button>
        </div>
      </div>

      {/* Color Palettes Grid */}
      <div className={`gap-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar ${
        viewMode === 'grid' ? 'grid grid-cols-1' : 'space-y-2'
      }`}>
        {filteredPalettes.map(([key, palette]) => {
          const isSelected = selectedPalette === key;
          const isFavorite = favorites.includes(key);

          return (
            <Card
              key={key}
              className={`cursor-pointer transition-all duration-300 border-2 group hover:scale-[1.02] hover:shadow-lg ${
                viewMode === 'grid' ? 'p-4' : 'p-3'
              } ${
                isSelected
                  ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                  : 'border-border/50 hover:border-primary/30 bg-card/50 hover:bg-card/80'
              }`}
              onClick={() => onPaletteChange(key)}
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className={`font-semibold text-sm ${
                      isSelected ? 'text-primary' : 'text-foreground'
                    }`}>
                      {palette.name}
                    </h4>
                    
                    {/* Indicators */}
                    <div className="flex items-center gap-1">
                      {isFavorite && (
                        <Heart className="w-3 h-3 fill-red-400 text-red-400" />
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
                          ? 'text-red-400 hover:text-red-300'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Heart className={`w-3 h-3 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Description and Metadata */}
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {palette.description}
                  </p>

                  {/* Category and Intensity badges */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      variant="outline"
                      className={`text-xs py-0 px-1.5 ${
                        categoryConfig[palette.category].color
                      }`}
                    >
                      {categoryConfig[palette.category].label}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs py-0 px-1.5 ${
                        intensityConfig[palette.intensity].color
                      }`}
                    >
                      {intensityConfig[palette.intensity].label}
                    </Badge>

                    {/* Popularity stars */}
                    <div className="flex items-center gap-0.5 ml-auto">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < palette.popularity
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Color Grid */}
                <div className="grid grid-cols-8 gap-1">
                  {palette.colors.map((color, index) => (
                    <div
                      key={index}
                      className="relative group/color"
                      title={color.name}
                    >
                      <div
                        className={`w-full aspect-square rounded-sm border border-border/50 ${color.class} transition-all duration-200 group-hover/color:scale-110 group-hover/color:shadow-lg`}
                      />
                      
                      {/* Copy button on hover */}
                      <button
                        onClick={(e) => copyColorValue(color.value, e)}
                        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover/color:opacity-100 transition-all duration-200 rounded-sm"
                      >
                        {copiedColor === color.value ? (
                          <Check className="w-3 h-3 text-white" />
                        ) : (
                          <Copy className="w-3 h-3 text-white" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* No results state */}
      {filteredPalettes.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Palette className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No color palettes found matching your search.</p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('all');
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