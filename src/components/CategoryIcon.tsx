import React from 'react';
import { 
  Armchair, 
  Wind, 
  Cable, 
  Wifi, 
  WifiOff, 
  Droplets, 
  Sparkles, 
  Utensils, 
  Printer, 
  Video, 
  HelpCircle, 
  Wrench, 
  Building2,
  Monitor
} from 'lucide-react';
import { IssueCategory } from '../types';

interface CategoryIconProps {
  category?: IssueCategory | string;
  iconName?: string;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ 
  category, 
  iconName, 
  className = "w-4 h-4 text-[#727785]" 
}) => {
  // Check specific icon names first if provided
  if (iconName) {
    switch (iconName.toLowerCase()) {
      case 'water_drop':
      case 'droplets':
        return <Droplets className={className} />;
      case 'wifi_off':
        return <WifiOff className={className} />;
      case 'wifi':
        return <Wifi className={className} />;
      case 'cleaning_services':
      case 'cleaning':
        return <Sparkles className={className} />;
      case 'chair':
        return <Armchair className={className} />;
      case 'ac_unit':
        return <Wind className={className} />;
      case 'cable':
        return <Cable className={className} />;
      case 'videocam':
        return <Video className={className} />;
      case 'restaurant':
        return <Utensils className={className} />;
      case 'print':
        return <Printer className={className} />;
      default:
        break;
    }
  }

  // Fallback to category
  switch (category) {
    case 'furniture':
      return <Armchair className={className} />;
    case 'maintenance':
      return <Wrench className={className} />;
    case 'it':
      return <Cable className={className} />;
    case 'classroom':
      return <Monitor className={className} />;
    case 'student_services':
      return <Utensils className={className} />;
    case 'other':
    default:
      return <Building2 className={className} />;
  }
};
