import React from 'react';
import { Link } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import HealthBadge from '../components/HealthBadge';
import PlantationBadge from '../components/PlantationBadge';
import { 
  TreePine, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle,
  Clock, 
  Layers, 
  PlusCircle, 
  ArrowRight,
  Filter,
  Calendar,
  Activity,
  ChevronRight,
  ClipboardList
} from 'lucide-react';

export default function DashboardPage() {
  const { 
    filteredTrees, 
    filteredPlantations, 
    selectedPlantationTypes, 
    plantationTypes,
    user 
  } = usePlantation();

  // Dynamic calculations from mock frontend tree data
  const totalPlantations = filteredPlantations.length;
  const totalTrees = filteredTrees.length;
  
  const healthyTrees = filteredTrees.filter(t => t.healthStatus === 'Healthy').length;
  const attentionTrees = filteredTrees.filter(t => t.healthStatus === 'Needs Care').length;
  const criticalTrees = filteredTrees.filter(t => t.healthStatus === 'Diseased').length;

  // Inspections Due (trees inspected > 5 days ago or needing routine check)
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
  const inspectionsDue = filteredTrees.filter(t => {
    if (!t.lastInspected) return true;
    const inspDate = new Date(t.lastInspected);
    return inspDate < fiveDaysAgo || t.healthStatus === 'Needs Care' || t.healthStatus === 'Diseased';
  }).length;

  // Plantation-specific breakdown cards calculation
  const plantationCropCounts = selectedPlantationTypes.map(typeName => {
    const matchedType = plantationTypes.find(t => t.name === typeName);
    const count = filteredTrees.filter(t => t.plantationType === typeName).length;
    const plotsCount = filteredPlantations.filter(p => p.type === typeName).length;
    
    // Scale count visually if needed, but primary number comes from actual mock tree array length
    return {
      name: typeName,
      icon: matchedType?.icon || '🌳',
      count,
      plotsCount
    };
  });

  // Recent logs aggregated from trees
  const recentLogs = filteredTrees.flatMap(t => 
    (t.healthLogs || []).map(hl => ({
      ...hl,
      treeTagId: t.tagId,
      treeId: t.id,
      plantationName: t.plantationName,
      plantationType: t.plantationType
    }))
  ).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="page-body animate-fade-in">
      {/* Welcome Banner */}
      <div className="dashboard-welcome-banner">
        <div className="banner-left">
          <span className="banner-badge">👨‍🌾 GreenTrack Executive Dashboard</span>
          <h1 className="banner-title">Plantation Operations Overview</h1>
          <p className="banner-subtitle">
            Managing <strong>{selectedPlantationTypes.length} Crop Types</strong> across <strong>{totalPlantations} Active Plots</strong>.
          </p>
        </div>

        <div className="banner-right">
          <Link to="/welcome" className="btn btn-secondary btn-sm">
            <Filter size={15} />
            <span>Manage Selections</span>
          </Link>
          <Link to="/add-tree" className="btn btn-primary btn-sm">
            <PlusCircle size={15} />
            <span>Add New Tree</span>
          </Link>
        </div>
      </div>

      {/* Quick Navigation Shortcuts */}
      <div className="dashboard-nav-shortcuts">
        <span className="nav-shortcuts-label">Quick Navigation:</span>
        <div className="shortcuts-btn-group">
          <Link to="/plantations" className="shortcut-btn">
            <Layers size={16} className="shortcut-icon" />
            <span>Plantations ({totalPlantations})</span>
          </Link>

          <Link to="/trees" className="shortcut-btn">
            <TreePine size={16} className="shortcut-icon" />
            <span>Trees ({totalTrees})</span>
          </Link>

          <Link to="/add-tree" className="shortcut-btn primary-shortcut">
            <PlusCircle size={16} />
            <span>Add Tree</span>
          </Link>
        </div>
      </div>

      {/* High-Level Overview Metrics Grid */}
      <div className="metrics-grid">
        {/* Total Plantations */}
        <div className="card metric-card">
          <div className="metric-icon-box primary">
            <Layers size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Total Plantations</span>
            <div className="metric-val-row">
              <span className="metric-value">{totalPlantations}</span>
              <span className="metric-sub">Active plots</span>
            </div>
          </div>
        </div>

        {/* Total Trees */}
        <div className="card metric-card">
          <div className="metric-icon-box info">
            <TreePine size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Total Trees</span>
            <div className="metric-val-row">
              <span className="metric-value">{totalTrees}</span>
              <span className="metric-sub">Registered</span>
            </div>
          </div>
        </div>

        {/* Healthy Trees */}
        <div className="card metric-card">
          <div className="metric-icon-box success">
            <CheckCircle2 size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Healthy Trees</span>
            <div className="metric-val-row">
              <span className="metric-value">{healthyTrees}</span>
              <span className="metric-badge-pct">
                {totalTrees > 0 ? Math.round((healthyTrees / totalTrees) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Attention Trees */}
        <div className="card metric-card">
          <div className="metric-icon-box warning">
            <AlertTriangle size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Attention Trees</span>
            <div className="metric-val-row">
              <span className="metric-value">{attentionTrees}</span>
              <span className="metric-sub">Needs Care</span>
            </div>
          </div>
        </div>

        {/* Critical Trees */}
        <div className="card metric-card">
          <div className="metric-icon-box danger">
            <AlertCircle size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Critical Trees</span>
            <div className="metric-val-row">
              <span className="metric-value">{criticalTrees}</span>
              <span className="metric-sub">Diseased</span>
            </div>
          </div>
        </div>

        {/* Inspections Due */}
        <div className="card metric-card">
          <div className="metric-icon-box purple">
            <Clock size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Inspections Due</span>
            <div className="metric-val-row">
              <span className="metric-value">{inspectionsDue}</span>
              <span className="metric-sub">Action required</span>
            </div>
          </div>
        </div>
      </div>

      {/* Plantation-Specific Cards Section */}
      <div className="dashboard-section">
        <div className="section-title-row">
          <h2 className="section-title">Plantation Breakdown by Crop</h2>
          <Link to="/plantations" className="link-arrow">
            <span>View All Plantations</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        <div className="plantation-cards-grid">
          {plantationCropCounts.map((crop) => (
            <div key={crop.name} className="card plantation-crop-card">
              <div className="crop-card-top-row">
                <span className="crop-icon-bubble">{crop.icon}</span>
                <span className="plots-count-chip">{crop.plotsCount} Plots</span>
              </div>
              <h3 className="crop-card-name">{crop.name}</h3>
              <div className="crop-trees-counter">
                <span className="counter-number">{crop.count}</span>
                <span className="counter-label">Trees</span>
              </div>
              <div className="crop-card-footer">
                <Link to={`/trees?search=${encodeURIComponent(crop.name)}`} className="crop-view-btn">
                  <span>View Trees</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Field Inspection Logs */}
      <div className="card recent-activity-card">
        <div className="card-header-clean">
          <div className="header-title-box">
            <Activity size={20} className="icon-emerald" />
            <h3>Recent Health Inspections & Activity</h3>
          </div>
          <Link to="/trees" className="btn btn-secondary btn-sm">
            <span>Go to Tree Registry</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="activity-list">
          {recentLogs.length === 0 ? (
            <div className="empty-state-sm">No recent inspection logs recorded.</div>
          ) : (
            recentLogs.map((log) => (
              <div key={log.id} className="activity-item">
                <div className="activity-date">
                  <Calendar size={14} />
                  <span>{log.date}</span>
                </div>

                <div className="activity-body">
                  <div className="activity-top">
                    <Link to={`/trees/${log.treeId}`} className="tree-tag-link">
                      Tree #{log.treeTagId}
                    </Link>
                    <PlantationBadge type={log.plantationType} />
                    <HealthBadge status={log.status} />
                  </div>
                  <p className="activity-obs">"{log.observation}"</p>
                  <span className="activity-meta">Inspector: {log.inspector} • Action: {log.action}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <style>{`
        .dashboard-welcome-banner {
          background: linear-gradient(135deg, #064e3b 0%, #047857 100%);
          border-radius: var(--radius-lg);
          padding: 24px 28px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 20px;
          box-shadow: var(--shadow-emerald);
        }

        .banner-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(4px);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: 0.775rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .banner-title {
          font-size: 1.65rem;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .banner-subtitle {
          font-size: 0.9rem;
          color: var(--primary-100);
          margin-top: 4px;
        }

        .banner-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .dashboard-nav-shortcuts {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #ffffff;
          border: 1px solid var(--border-color);
          padding: 12px 18px;
          border-radius: var(--radius-md);
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .nav-shortcuts-label {
          font-size: 0.825rem;
          font-weight: 800;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .shortcuts-btn-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .shortcut-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: var(--radius-md);
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text-main);
          transition: var(--transition-fast);
        }

        .shortcut-btn:hover {
          background: var(--primary-50);
          border-color: var(--primary-200);
          color: var(--primary-800);
        }

        .primary-shortcut {
          background: var(--primary-600);
          color: #ffffff;
          border-color: var(--primary-600);
        }

        .primary-shortcut:hover {
          background: var(--primary-700);
          color: #ffffff;
        }

        .shortcut-icon {
          color: var(--primary-600);
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .metric-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 18px;
        }

        .metric-icon-box {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .metric-icon-box.primary { background: var(--primary-50); color: var(--primary-700); }
        .metric-icon-box.info { background: #e0f2fe; color: #0284c7; }
        .metric-icon-box.success { background: #dcfce7; color: #15803d; }
        .metric-icon-box.warning { background: #fef3c7; color: #b45309; }
        .metric-icon-box.danger { background: #fee2e2; color: #b91c1c; }
        .metric-icon-box.purple { background: #f3e8ff; color: #6d28d9; }

        .metric-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          display: block;
        }

        .metric-val-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin-top: 2px;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }

        .metric-sub {
          font-size: 0.725rem;
          color: var(--text-light);
        }

        .metric-badge-pct {
          font-size: 0.725rem;
          font-weight: 700;
          color: #15803d;
          background: #dcfce7;
          padding: 2px 7px;
          border-radius: var(--radius-full);
        }

        .dashboard-section {
          margin-bottom: 28px;
        }

        .section-title-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .section-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .plantation-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }

        .plantation-crop-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1.5px solid var(--border-color);
          transition: all 0.2s ease;
        }

        .plantation-crop-card:hover {
          border-color: var(--primary-500);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .crop-card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .crop-icon-bubble {
          font-size: 1.8rem;
          width: 44px;
          height: 44px;
          background: var(--bg-main);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .plots-count-chip {
          font-size: 0.725rem;
          font-weight: 700;
          background: var(--primary-50);
          color: var(--primary-800);
          padding: 3px 8px;
          border-radius: var(--radius-sm);
        }

        .crop-card-name {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .crop-trees-counter {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-bottom: 16px;
        }

        .counter-number {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--primary-900);
          letter-spacing: -0.02em;
        }

        .counter-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .crop-card-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 10px;
        }

        .crop-view-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.825rem;
          font-weight: 700;
          color: var(--primary-700);
        }

        .crop-view-btn:hover {
          color: var(--primary-900);
        }

        .card-header-clean {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 16px;
        }

        .header-title-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .header-title-box h3 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .icon-emerald {
          color: var(--primary-600);
        }

        .link-arrow {
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--primary-600);
          font-size: 0.85rem;
          font-weight: 600;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .activity-item {
          display: flex;
          gap: 16px;
          padding: 12px;
          background: var(--bg-main);
          border-radius: var(--radius-md);
        }

        .activity-date {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.775rem;
          font-weight: 700;
          color: var(--text-muted);
          width: 100px;
          flex-shrink: 0;
        }

        .activity-body {
          flex: 1;
        }

        .activity-top {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 4px;
        }

        .tree-tag-link {
          font-weight: 800;
          color: var(--primary-700);
          font-size: 0.875rem;
        }

        .tree-tag-link:hover {
          text-decoration: underline;
        }

        .activity-obs {
          font-size: 0.85rem;
          color: var(--text-main);
          margin-bottom: 4px;
        }

        .activity-meta {
          font-size: 0.725rem;
          color: var(--text-light);
        }

        .empty-state-sm {
          padding: 20px;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.875rem;
        }
      `}</style>
    </div>
  );
}
