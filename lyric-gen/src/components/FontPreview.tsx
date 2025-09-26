import React from 'react';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

interface FontPreviewProps {
  fontCategory: string;
  currentText: string;
}

const fontFamilies = {
  cinematic: [
    { name: 'Montserrat', class: 'font-montserrat', weight: 'font-bold' },
    { name: 'Bebas Neue', class: 'font-bebas', weight: 'font-normal' },
    { name: 'Oswald', class: 'font-oswald', weight: 'font-semibold' },
    { name: 'Anton', class: 'font-anton', weight: 'font-normal' }
  ],
  handwritten: [
    { name: 'Pacifico', class: 'font-pacifico', weight: 'font-normal' },
    { name: 'Dancing Script', class: 'font-dancing', weight: 'font-medium' },
    { name: 'Great Vibes', class: 'font-great-vibes', weight: 'font-normal' },
    { name: 'Sacramento', class: 'font-sacramento', weight: 'font-normal' },
    { name: 'Amatic SC', class: 'font-amatic', weight: 'font-bold' }
  ],
  retro: [
    { name: 'Lobster', class: 'font-lobster', weight: 'font-normal' },
    { name: 'Fredoka One', class: 'font-fredoka', weight: 'font-normal' },
    { name: 'Archivo Black', class: 'font-archivo', weight: 'font-normal' }
  ],
  futuristic: [
    { name: 'Orbitron', class: 'font-orbitron', weight: 'font-bold' },
    { name: 'Audiowide', class: 'font-audiowide', weight: 'font-normal' },
    { name: 'VT323', class: 'font-vt323', weight: 'font-normal' },
    { name: 'Exo 2', class: 'font-exo', weight: 'font-semibold' }
  ],
  minimal: [
    { name: 'Roboto', class: 'font-roboto', weight: 'font-medium' },
    { name: 'Inter', class: 'font-inter', weight: 'font-semibold' }
  ],
  graffiti: [
    { name: 'Permanent Marker', class: 'font-permanent', weight: 'font-normal' },
    { name: 'Rock Salt', class: 'font-rock-salt', weight: 'font-normal' },
    { name: 'Black Ops One', class: 'font-black-ops', weight: 'font-normal' },
    { name: 'Bangers', class: 'font-bangers', weight: 'font-normal' }
  ],
  auto: [
    { name: 'Mixed Fonts', class: 'font-inter', weight: 'font-medium' }
  ]
};

export const FontPreview: React.FC<FontPreviewProps> = ({ fontCategory, currentText }) => {
  const fonts = fontFamilies[fontCategory as keyof typeof fontFamilies] || fontFamilies.auto;
  const previewText = currentText.length > 30 ? currentText.substring(0, 30) + '...' : currentText;

  if (fontCategory === 'auto') {
    return (
      <Card className="p-6 bg-card border-border">
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Font Preview - Auto Mix Mode</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(fontFamilies).slice(0, -1).flat().slice(0, 9).map((font, index) => (
              <div 
                key={index}
                className="p-4 bg-muted/50 rounded-lg border border-border/50 hover:bg-muted/70 transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground font-mono">
                    {font.name}
                  </div>
                  <div className={`${font.class} ${font.weight} text-lg text-foreground truncate`}>
                    {previewText}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center">
            In auto mode, fonts rotate automatically for each line to create maximum variation
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="space-y-4">
        <Label className="text-lg font-semibold">
          Font Preview - {fontCategory.charAt(0).toUpperCase() + fontCategory.slice(1)} Category
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fonts.map((font, index) => (
            <div 
              key={index}
              className="p-4 bg-muted/50 rounded-lg border border-border/50 hover:bg-muted/70 transition-colors"
            >
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground font-mono">
                  {font.name}
                </div>
                <div className={`${font.class} ${font.weight} text-xl text-foreground`}>
                  {previewText}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};