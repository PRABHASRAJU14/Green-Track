import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import { 
  Sprout, 
  Check, 
  ArrowRight, 
  CheckCheck,
  Sparkles,
  TreePine,
  ShieldCheck
} from 'lucide-react';

export default function WelcomePage() {
  const { plantationTypes, selectedPlantationTypes, setSelectedPlantationTypes } = usePlantation();
  const navigate = useNavigate();

  // Local state initialized with current selections or defaults
  const [selected, setSelected] = useState(() => 
    selectedPlantationTypes.length > 0 ? selectedPlantationTypes : ['Palm Oil', 'Coconut']
  );

  const toggleSelect = (typeName) => {
    if (selected.includes(typeName)) {
      if (selected.length === 1) return; // Maintain at least 1 selection
      setSelected(selected.filter(t => t !== typeName));
    } else {
      setSelected([...selected, typeName]);
    }
  };

  const selectAll = () => {
    setSelected(plantationTypes.map(t => t.name));
  };

  const handleContinue = () => {
    setSelectedPlantationTypes(selected);
    navigate('/dashboard');
  };

  return (
    <div className="welcome-page-container animate-fade-in">
      <div className="welcome-content-card">
        {/* Header */}
        <div className="welcome-hero">
          <div className="hero-icon">
            <Sprout size={36} />
          </div>
          <span className="hero-pill">🌱 GreenTrack Setup</span>
          <h1 className="welcome-title">Select Your Plantation</h1>
          <p className="welcome-subtitle">
            Choose one or multiple plantation types to customize your crop dashboard, tree registry, and metrics.
          </p>
        </div>

        {/* Selection Toolbar */}
        <div className="selection-toolbar">
          <div className="selection-count">
            <Sparkles size={16} className="sparkle-icon" />
            <span><strong>{selected.length}</strong> {selected.length === 1 ? 'plantation' : 'plantations'} selected</span>
          </div>
          <button type="button" onClick={selectAll} className="btn-text">
            <CheckCheck size={16} />
            <span>Select All</span>
          </button>
        </div>

        {/* Plantation Grid Options */}
        <div className="plantations-grid">
          {plantationTypes.map((type) => {
            const isSelected = selected.includes(type.name);

            return (
              <div
                key={type.id}
                onClick={() => toggleSelect(type.name)}
                className={`type-select-card ${isSelected ? 'selected' : ''}`}
              >
                <div className="card-image-preview">
                  <img src={type.image || '/images/palm-oil.jpg'} alt={type.name} className="type-real-img" loading="lazy" />
                  <div className={`checkbox-circle ${isSelected ? 'checked' : ''}`}>
                    {isSelected && <Check size={14} strokeWidth={3} />}
                  </div>
                </div>

                <div className="card-info">
                  <h3 className="type-title">{type.name}</h3>
                  <p className="type-desc">{type.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Summary Panel */}
        <div className="selected-summary-panel">
          <div className="summary-title">Selected:</div>
          {selected.length === 0 ? (
            <p className="no-selection-msg">No plantation selected. Please select at least one.</p>
          ) : (
            <div className="selected-list">
              {selected.map((typeName) => {
                const matched = plantationTypes.find(t => t.name === typeName);
                return (
                  <div key={typeName} className="selected-item-chip">
                    <span className="check-mark">✓</span>
                    <span className="item-icon">{matched?.icon || '🌳'}</span>
                    <span className="item-name">{typeName}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Continue Action Button */}
        <div className="welcome-actions">
          <button 
            type="button" 
            onClick={handleContinue}
            className="btn btn-primary btn-lg continue-btn"
          >
            <span>Continue</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <style>{`
        .welcome-page-container {
          min-height: 100vh;
          background: radial-gradient(circle at 50% 0%, #d1fae5 0%, #f8fafc 70%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .welcome-content-card {
          max-width: 860px;
          width: 100%;
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          padding: 40px;
          box-shadow: var(--shadow-lg);
        }

        .welcome-hero {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-icon {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-emerald);
          margin-bottom: 16px;
        }

        .hero-pill {
          display: inline-block;
          background: var(--primary-50);
          color: var(--primary-800);
          border: 1px solid var(--primary-200);
          padding: 4px 14px;
          border-radius: var(--radius-full);
          font-size: 0.825rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .welcome-title {
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.03em;
          line-height: 1.2;
          margin-bottom: 10px;
        }

        .welcome-subtitle {
          font-size: 0.975rem;
          color: var(--text-muted);
          line-height: 1.55;
        }

        .selection-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 24px;
        }

        .selection-count {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: var(--text-main);
        }

        .sparkle-icon {
          color: var(--accent-gold);
        }

        .btn-text {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-700);
          font-size: 0.875rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          transition: var(--transition-fast);
        }

        .btn-text:hover {
          background: var(--primary-50);
        }

        .plantations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .type-select-card {
          background: var(--bg-surface);
          border: 2px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 0;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.25s ease;
          display: flex;
          flex-direction: column;
        }

        .type-select-card:hover {
          border-color: var(--primary-500);
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }

        .type-select-card.selected {
          border-color: var(--primary-600);
          background: #ffffff;
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.18);
        }

        .card-image-preview {
          position: relative;
          height: 120px;
          overflow: hidden;
          background: #0f2316;
        }

        .type-real-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .type-select-card:hover .type-real-img {
          transform: scale(1.06);
        }

        .card-image-preview .checkbox-circle {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 2;
        }

        .card-info {
          padding: 16px;
        }

        .checkbox-circle {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid var(--border-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition: var(--transition-fast);
        }

        .checkbox-circle.checked {
          background: var(--primary-600);
          border-color: var(--primary-600);
        }

        .card-info {
          display: flex;
          flex-direction: column;
        }

        .type-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 4px;
        }

        .type-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        /* Selected Summary Panel */
        .selected-summary-panel {
          background: var(--primary-50);
          border: 1.5px solid var(--primary-200);
          border-radius: var(--radius-md);
          padding: 18px 20px;
          margin-bottom: 28px;
        }

        .summary-title {
          font-size: 0.95rem;
          font-weight: 800;
          color: var(--primary-900);
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .selected-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .selected-item-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid var(--primary-300);
          padding: 6px 14px;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--primary-900);
          box-shadow: var(--shadow-sm);
        }

        .check-mark {
          color: #16a34a;
          font-weight: 900;
        }

        .no-selection-msg {
          font-size: 0.875rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .welcome-actions {
          display: flex;
          justify-content: center;
        }

        .continue-btn {
          width: 100%;
          max-width: 320px;
        }

        @media (max-width: 640px) {
          .welcome-content-card {
            padding: 24px 16px;
          }
          .welcome-title {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </div>
  );
}
