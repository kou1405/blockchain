import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  variant?: 'default' | 'success' | 'warning' | 'info';
}

const variantStyles = {
  default: 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200',
  success: 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200',
  warning: 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200',
  info: 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200',
};

const iconStyles = {
  default: 'text-amber-700',
  success: 'text-green-700',
  warning: 'text-yellow-700',
  info: 'text-blue-700',
};

export default function StatsCard({
  title,
  value,
  icon,
  description,
  variant = 'default',
}: StatsCardProps) {
  return (
    <Card className={`border ${variantStyles[variant]} shadow-md hover:shadow-lg transition-shadow`}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-amber-900">{value}</p>
            {description && <p className="text-xs text-gray-500">{description}</p>}
          </div>
          <div className={`p-3 rounded-lg ${variantStyles[variant]} ${iconStyles[variant]}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
