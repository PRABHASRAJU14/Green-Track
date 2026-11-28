import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';

export default function HealthBadge({ status, showIcon = true }) {
  const getBadgeConfig = () => {
    switch (status) {
      case 'Healthy':
        return {
          className: 'badge-healthy',
          icon: <CheckCircle2 size={13} />,
          label: 'Healthy'
        };
      case 'Needs Care':
        return {
          className: 'badge-care',
          icon: <AlertTriangle size={13} />,
          label: 'Needs Care'
        };
      case 'Diseased':
        return {
          className: 'badge-diseased',
          icon: <AlertCircle size={13} />,
          label: 'Diseased'
        };
      case 'Harvest Ready':
        return {
          className: 'badge-harvest',
          icon: <Sparkles size={13} />,
          label: 'Harvest Ready'
        };
      default:
        return {
          className: 'badge-healthy',
          icon: <CheckCircle2 size={13} />,
          label: status || 'Unknown'
        };
    }
  };

  const config = getBadgeConfig();

  return (
    <span className={`badge-status ${config.className}`}>
      {showIcon && config.icon}
      <span>{config.label}</span>
    </span>
  );
}
