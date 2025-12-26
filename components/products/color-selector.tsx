'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface ColorOption {
  name: string;
  code: string;
}

interface ColorSelectorProps {
  colors: ColorOption[];
  selectedColor: string;
  onColorChange: (color: string) => void;
  className?: string;
}

export function ColorSelector({ colors, selectedColor, onColorChange, className }: ColorSelectorProps) {
  return (
    <div className={cn('space-y-3', className)}>
      <label className="block text-sm font-medium text-gray-300">
        Couleur
      </label>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name;
          const isWhite = color.code === '#FFFFFF' || color.code.toLowerCase() === '#fff';

          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onColorChange(color.name)}
              className={cn(
                'relative w-10 h-10 rounded-full transition-all duration-200',
                'hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white',
                isSelected && 'ring-2 ring-offset-2 ring-white scale-110'
              )}
              style={{ backgroundColor: color.code }}
              aria-label={`Sélectionner la couleur ${color.name}`}
              title={color.name}
            >
              {isWhite && (
                <span className="absolute inset-0 rounded-full border-2 border-gray-300" />
              )}
              {isSelected && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <Check
                    className={cn(
                      'w-5 h-5',
                      isWhite ? 'text-gray-800' : 'text-white'
                    )}
                    strokeWidth={3}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="text-sm text-gray-400">
        Couleur sélectionnée : <span className="font-medium text-white">{selectedColor}</span>
      </p>
    </div>
  );
}
