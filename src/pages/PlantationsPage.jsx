import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import PlantationBadge from '../components/PlantationBadge';
import { 
  Layers, 
  PlusCircle, 
  MapPin, 
  TreePine, 
  User, 
  Maximize2, 
  X,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Clock,
  ArrowRight,
  Filter,
  Sparkles
} from 'lucide-react';

export default function PlantationsPage() {
  const { 
    filteredPlantations, 
    selectedPlantationTypes, 
    plantationTypes, 
    addPlantation, 
    deletePlantation,
    trees 
  } = usePlantation();

  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  // Modal Form state
  const [name, setName] = useState('');
  const [type, setType] = useState(selectedPlantationTypes[0] || 'Palm Oil');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [soilType, setSoilType] = useState('Loam');
  const [manager, setManager] = useState('Joe Miller');
  const [notes, setNotes] = useState('');

  // Five days threshold for inspections due calculation
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

  // Group trees & stats by Selected Plantation Type
  const cropSummaries = selectedPlantationTypes.map(typeName => {
    const matchedType = plantationTypes.find(t => t.name === typeName);
    const cropTrees = trees.filter(t => t.plantationType === typeName);
    const plots = filteredPlantations.filter(p => p.type === typeName);

    const totalTrees = cropTrees.length;
    const healthyTrees = cropTrees.filter(t => t.healthStatus === 'Healthy').length;
    const attentionTrees = cropTrees.filter(t => t.healthStatus === 'Needs Care').length;
    const criticalTrees = cropTrees.filter(t => t.healthStatus === 'Diseased').length;

    const inspectionsDue = cropTrees.filter(t => {
      if (!t.lastInspected) return true;
      const inspDate = new Date(t.lastInspected);
      return inspDate < fiveDaysAgo || t.healthStatus === 'Needs Care' || t.healthStatus === 'Diseased';
    }).length;

    return {
      type: typeName,
      icon: matchedType?.icon || '🌳',
      plots,
      totalTrees,
      healthyTrees,
      attentionTrees,
      criticalTrees,
      inspectionsDue
    };
  });

  // Filter plantation plots if user tabs
  const displayPlots = filteredPlantations.filter(p => 
    activeFilter === 'ALL' || p.type === activeFilter
  );

  const handleCreatePlantation = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const matchedType = plantationTypes.find(t => t.name === type);

    addPlantation({
      name: name.trim(),
      type,
      icon: matchedType ? matchedType.icon : '🌳',
      location: location.trim() || 'Sector General',
      area: area.trim() ? `${area} Acres` : '15 Acres',
      soilType,
      manager,
      notes
    });

    setName('');
    setLocation('');
    setArea('');
    setNotes('');
    setShowAddModal(false);
  };

  return (
    <div className="page-body animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Selected Plantations</h1>
          <p className="page-subtitle">Detailed tree breakdown and metrics for all your managed crop plantations.</p>
        </div>

        <button 
          type="button"
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary"
        >
          <PlusCircle size={18} />
          <span>Add Plantation Plot</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="plantation-filter-tabs">
        <button
          type="button"
          onClick={() => setActiveFilter('ALL')}
          className={`tab-btn ${activeFilter === 'ALL' ? 'active' : ''}`}
        >
          All Selected Crops ({selectedPlantationTypes.length})
        </button>

        {selectedPlantationTypes.map(tName => {
          const matched = plantationTypes.find(t => t.name === tName);
          return (
            <button
              key={tName}
              type="button"
              onClick={() => setActiveFilter(tName)}
              className={`tab-btn ${activeFilter === tName ? 'active' : ''}`}
            >
              <span>{matched?.icon || '🌳'}</span>
              <span>{tName}</span>
            </button>
          );
        })}
      </div>

      {/* Section 1: Overview Summary Cards per Plantation Crop Type */}
      <div className="section-title-row">
        <h2 className="section-title">Plantation Type Summary Cards</h2>
        <span className="section-sub">Showing exact tree breakdown per crop</span>
      </div>

      <div className="plantation-type-cards-grid">
        {cropSummaries
          .filter(c => activeFilter === 'ALL' || c.type === activeFilter)
          .map((crop) => (
            <div key={crop.type} className="card plantation-summary-card">
              <div className="summary-card-header">
                <div className="crop-title-group">
                  <span className="crop-icon-bubble">{crop.icon}</span>
                  <div>
                    <h3 className="crop-heading-title">{crop.type}</h3>
                    <span className="plots-count-lbl">{crop.plots.length} Active Plots</span>
                  </div>
                </div>
                <PlantationBadge type={crop.type} />
              </div>

              {/* Exact Requested Metrics List */}
              <div className="crop-metrics-list">
                <div className="metric-row total-trees-row">
                  <span className="m-lbl"><TreePine size={16} /> Number of Trees</span>
                  <span className="m-val highlight">{crop.totalTrees} Trees</span>
                </div>

                <div className="metric-row healthy-row">
                  <span className="m-lbl"><CheckCircle2 size={16} className="text-healthy" /> Healthy Trees</span>
                  <span className="m-val text-healthy">{crop.healthyTrees} Healthy</span>
                </div>

                <div className="metric-row attention-row">
                  <span className="m-lbl"><AlertTriangle size={16} className="text-attention" /> Attention Trees</span>
                  <span className="m-val text-attention">{crop.attentionTrees} Attention</span>
                </div>

                <div className="metric-row critical-row">
                  <span className="m-lbl"><AlertCircle size={16} className="text-critical" /> Critical Trees</span>
                  <span className="m-val text-critical">{crop.criticalTrees} Critical</span>
                </div>

                <div className="metric-row due-row">
                  <span className="m-lbl"><Clock size={16} className="text-due" /> Inspections Due</span>
                  <span className="m-val text-due">{crop.inspectionsDue} Due</span>
                </div>
              </div>

              {/* View Trees Action Button */}
              <div className="summary-card-footer">
                <button
                  type="button"
                  onClick={() => navigate(`/trees?search=${encodeURIComponent(crop.type)}`)}
                  className="btn btn-primary full-width-btn"
                >
                  <span>View Trees</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Section 2: Detailed Registered Plantation Plots Grid */}
      <div className="section-title-row section-margin-top">
        <h2 className="section-title">Registered Plot Details</h2>
        <span className="section-sub">{displayPlots.length} Plots Registered</span>
      </div>

      <div className="plantations-grid-container">
        {displayPlots.length === 0 ? (
          <div className="empty-state-card card">
            <Layers size={48} className="empty-icon" />
            <h3>No Plots Found</h3>
            <p>No individual plantation plots match your current selection.</p>
            <button onClick={() => setShowAddModal(true)} className="btn btn-primary btn-sm">
              Add New Plantation Plot
            </button>
          </div>
        ) : (
          displayPlots.map((plantation) => {
            const plotTrees = trees.filter(t => t.plantationId === plantation.id);
            const healthyCount = plotTrees.filter(t => t.healthStatus === 'Healthy').length;
            const attentionCount = plotTrees.filter(t => t.healthStatus === 'Needs Care').length;
            const criticalCount = plotTrees.filter(t => t.healthStatus === 'Diseased').length;

            return (
              <div key={plantation.id} className="card plantation-card">
                <div className="card-top-header">
                  <div className="plantation-title-row">
                    <span className="p-icon">{plantation.icon || '🌳'}</span>
                    <div>
                      <h3 className="p-name">{plantation.name}</h3>
                      <span className="p-id">ID: {plantation.id}</span>
                    </div>
                  </div>
                  <PlantationBadge type={plantation.type} />
                </div>

                <p className="p-notes">{plantation.notes || 'Registered plantation plot.'}</p>

                <div className="p-stats-grid">
                  <div className="p-stat-item">
                    <MapPin size={15} className="stat-icon" />
                    <div>
                      <span className="stat-lbl">Location</span>
                      <span className="stat-val">{plantation.location}</span>
                    </div>
                  </div>

                  <div className="p-stat-item">
                    <Maximize2 size={15} className="stat-icon" />
                    <div>
                      <span className="stat-lbl">Area Size</span>
                      <span className="stat-val">{plantation.area}</span>
                    </div>
                  </div>

                  <div className="p-stat-item">
                    <TreePine size={15} className="stat-icon" />
                    <div>
                      <span className="stat-lbl">Total Trees</span>
                      <span className="stat-val highlight">{plotTrees.length} Trees</span>
                    </div>
                  </div>

                  <div className="p-stat-item">
                    <User size={15} className="stat-icon" />
                    <div>
                      <span className="stat-lbl">Manager</span>
                      <span className="stat-val">{plantation.manager}</span>
                    </div>
                  </div>
                </div>

                {/* Plot Tree Health Summary Bar */}
                <div className="plot-health-summary-row">
                  <span className="badge-status badge-healthy">{healthyCount} Healthy</span>
                  <span className="badge-status badge-care">{attentionCount} Attention</span>
                  <span className="badge-status badge-diseased">{criticalCount} Critical</span>
                </div>

                {/* Footer Actions */}
                <div className="card-footer-actions">
                  <button 
                    type="button"
                    onClick={() => navigate(`/trees?plantation=${plantation.id}`)}
                    className="btn btn-outline-primary btn-sm flex-1"
                  >
                    <span>View Trees ({plotTrees.length})</span>
                    <ArrowRight size={14} />
                  </button>

                  <button 
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete plot "${plantation.name}"?`)) {
                        deletePlantation(plantation.id);
                      }
                    }}
                    className="btn btn-secondary btn-sm delete-btn"
                    title="Delete Plot"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Add New Plantation */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Add New Plantation Plot</h2>
              <button 
                type="button" 
                onClick={() => setShowAddModal(false)} 
                className="btn-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreatePlantation}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Plantation Name <span className="required">*</span></label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Sunny Hill Mango Orchard"
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Plantation Crop Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="form-select"
                    >
                      {selectedPlantationTypes.map(tName => (
                        <option key={tName} value={tName}>{tName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Area (Acres)</label>
                    <input
                      type="number"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 25"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Location / Sector</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Sector 3, Block B"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Soil Type</label>
                    <select
                      value={soilType}
                      onChange={(e) => setSoilType(e.target.value)}
                      className="form-select"
                    >
                      <option value="Clay Loam">Clay Loam</option>
                      <option value="Sandy Loam">Sandy Loam</option>
                      <option value="Silty Loam">Silty Loam</option>
                      <option value="Red Alluvial">Red Alluvial</option>
                      <option value="Organic Loam">Organic Loam</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Manager Name</label>
                  <input
                    type="text"
                    value={manager}
                    onChange={(e) => setManager(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Notes & Description</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Provide details about soil, irrigation, or crop variety..."
                    className="form-textarea"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Plantation Plot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .plantation-filter-tabs {
          display: flex;
          align-items: center;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 8px;
          margin-bottom: 24px;
        }

        .tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: var(--radius-full);
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-muted);
          transition: var(--transition-fast);
          white-space: nowrap;
        }

        .tab-btn:hover {
          background: var(--bg-surface-hover);
        }

        .tab-btn.active {
          background: var(--primary-600);
          color: #ffffff;
          border-color: var(--primary-600);
          box-shadow: var(--shadow-emerald);
        }

        .section-title-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .section-margin-top {
          margin-top: 36px;
        }

        .section-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .section-sub {
          font-size: 0.825rem;
          color: var(--text-muted);
        }

        .plantation-type-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .plantation-summary-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1.5px solid var(--border-color);
          transition: all 0.2s ease;
        }

        .plantation-summary-card:hover {
          border-color: var(--primary-500);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .summary-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border-color);
        }

        .crop-title-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .crop-icon-bubble {
          font-size: 1.8rem;
          width: 48px;
          height: 48px;
          background: var(--bg-main);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .crop-heading-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .plots-count-lbl {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .crop-metrics-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--bg-main);
          padding: 14px;
          border-radius: var(--radius-md);
          margin-bottom: 18px;
        }

        .metric-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.875rem;
          padding-bottom: 6px;
          border-bottom: 1px dashed var(--border-color);
        }

        .metric-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .total-trees-row {
          font-weight: 800;
          font-size: 0.95rem;
        }

        .m-lbl {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
        }

        .m-val {
          font-weight: 800;
        }

        .text-healthy { color: #15803d; }
        .text-attention { color: #b45309; }
        .text-critical { color: #b91c1c; }
        .text-due { color: #6d28d9; }

        .summary-card-footer {
          display: flex;
        }

        .full-width-btn {
          width: 100%;
        }

        .plantations-grid-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 20px;
        }

        .plantation-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .card-top-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
        }

        .plantation-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .p-icon {
          font-size: 1.8rem;
        }

        .p-name {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.2;
        }

        .p-id {
          font-size: 0.725rem;
          color: var(--text-light);
          font-weight: 600;
        }

        .p-notes {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 14px;
          line-height: 1.4;
        }

        .p-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          background: var(--bg-main);
          padding: 12px;
          border-radius: var(--radius-md);
          margin-bottom: 14px;
        }

        .p-stat-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .stat-icon {
          color: var(--primary-600);
          flex-shrink: 0;
        }

        .stat-lbl {
          font-size: 0.7rem;
          color: var(--text-muted);
          display: block;
          line-height: 1.1;
        }

        .stat-val {
          font-size: 0.825rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .plot-health-summary-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .card-footer-actions {
          display: flex;
          gap: 10px;
        }

        .flex-1 { flex: 1; }

        .delete-btn {
          color: #ef4444;
        }

        .delete-btn:hover {
          background: #fee2e2;
          border-color: #fca5a5;
        }

        .empty-state-card {
          grid-column: 1 / -1;
          text-align: center;
          padding: 48px 24px;
        }

        .empty-icon {
          color: var(--text-light);
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  );
}
