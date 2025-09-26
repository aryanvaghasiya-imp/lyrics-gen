import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Sparkles, Star, Clock } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  background: any;
  fontCategory: string;
  palette: string;
  animation: any;
  thumbnail: string;
  category?: string;
  duration?: number;
}

interface TemplateGalleryProps {
  templates: Template[];
  onTemplateSelect: (template: Template) => void;
  expanded?: boolean;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
  templates,
  onTemplateSelect,
  expanded = false
}) => {
  const categories = [
    { id: 'all', name: 'All Templates', icon: Sparkles },
    { id: 'popular', name: 'Most Popular', icon: Star },
    { id: 'cinematic', name: 'Cinematic', icon: Clock },
    { id: 'energetic', name: 'Energetic', icon: Sparkles },
    { id: 'minimal', name: 'Minimal', icon: Star }
  ];

  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  const TemplateCard = ({ template }: { template: Template }) => (
    <Card 
      className="cursor-pointer group overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:scale-105"
      onClick={() => onTemplateSelect(template)}
    >
      <div 
        className="aspect-video relative flex items-center justify-center text-6xl"
        style={{ 
          background: template.background.value,
          opacity: template.background.opacity
        }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <span className="relative z-10 drop-shadow-lg">{template.thumbnail}</span>
        
        {/* Overlay info */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
          <h3 className="font-bold text-lg">{template.name}</h3>
          <div className="flex items-center justify-between text-xs opacity-75">
            <span>{template.fontCategory}</span>
            <span>{template.animation.type}</span>
          </div>
        </div>
        
        {/* Hover effect */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
            Apply Template
          </div>
        </div>
      </div>
    </Card>
  );

  if (!expanded) {
    return (
      <Card className="p-6 bg-card/50 border-border">
        <Label className="text-lg font-semibold">Quick Templates</Label>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {templates.slice(0, 4).map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
        <Button 
          variant="ghost" 
          className="w-full mt-3"
          onClick={() => {/* Navigate to templates tab */}}
        >
          View All Templates
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Professional Templates
        </h2>
        <p className="text-muted-foreground mt-2">Choose from expertly designed templates</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(category => {
          const Icon = category.icon;
          return (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center gap-2"
            >
              <Icon className="w-4 h-4" />
              {category.name}
            </Button>
          );
        })}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map(template => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">No templates found in this category</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => setSelectedCategory('all')}
          >
            View All Templates
          </Button>
        </div>
      )}
    </div>
  );
};