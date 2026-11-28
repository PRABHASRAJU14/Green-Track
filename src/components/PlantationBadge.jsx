import React from 'react';
import { usePlantation } from '../context/PlantationContext';

export default function PlantationBadge({ type }) {
  const { plantationTypes } = usePlantation();
  const matched = plantationTypes.find(t => t.name.toLowerCase() === (type || '').toLowerCase());
  const icon = matched ? matched.icon : '🌿';

  return (
    <span className="plantation-pill">
      <span>{icon}</span>
      <span>{type}</span>
    </span>
  );
}
