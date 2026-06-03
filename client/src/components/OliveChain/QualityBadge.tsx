import { ReactNode } from 'react';

interface QualityBadgeProps {
  quality: 'extra-virgin' | 'virgin' | 'lampante';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const qualityConfig = {
  'extra-virgin': {
    label: 'Extra Vierge',
    color: 'bg-gradient-to-r from-green-400 to-emerald-500',
    textColor: 'text-white',
    icon: '🏆',
    description: 'Acidité ≤ 0.8%',
  },
  virgin: {
    label: 'Vierge',
    color: 'bg-gradient-to-r from-blue-400 to-cyan-500',
    textColor: 'text-white',
    icon: '⭐',
    description: 'Acidité ≤ 2%',
  },
  lampante: {
    label: 'Lampante',
    color: 'bg-gradient-to-r from-orange-400 to-yellow-500',
    textColor: 'text-white',
    icon: '📦',
    description: 'Acidité > 2%',
  },
};

const sizeStyles = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
};

export default function QualityBadge({
  quality,
  size = 'md',
  showLabel = true,
}: QualityBadgeProps) {
  const config = qualityConfig[quality];

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`${config.color} ${config.textColor} ${sizeStyles[size]} rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow inline-flex items-center gap-2`}
      >
        <span>{config.icon}</span>
        {showLabel && config.label}
      </div>
      {size !== 'sm' && (
        <p className="text-xs text-gray-600 text-center">{config.description}</p>
      )}
    </div>
  );
}
