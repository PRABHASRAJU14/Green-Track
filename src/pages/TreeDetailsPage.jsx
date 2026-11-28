import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import HealthBadge from '../components/HealthBadge';
import PlantationBadge from '../components/PlantationBadge';
import { 
  TreePine, 
  ArrowLeft, 
  Edit, 
  Trash2, 
  PlusCircle, 
  Calendar, 
  Ruler, 
  MapPin, 
  Activity, 
  Scale, 
  User, 
  CheckCircle2, 
  AlertTriangle,
  X,
  FileText,
  Navigation,
  History,
  Camera,
  Info,
  ListFilter,
  LayoutGrid,
  Lock
} from 'lucide-react';

export default function TreeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trees, deleteTree, addInspectionRecord, addYieldLog, user } = usePlantation();

  const tree = trees.find(t => t.id === id);

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'monthly' | 'health' | 'yield'
  const [historyViewMode, setHistoryViewMode] = useState('timeline'); // 'timeline' | 'table'
  const [showNavPlaceholderModal, setShowNavPlaceholderModal] = useState(false);
  const [showMonthlyModal, setShowMonthlyModal] = useState(false);
  const [showYieldModal, setShowYieldModal] = useState(false);

  // New Monthly Inspection form state
  const [newInspDate, setNewInspDate] = useState(new Date().toISOString().split('T')[0]);
  const [newInspHeight, setNewInspHeight] = useState(tree?.heightMeters || '');
  const [newInspStatus, setNewInspStatus] = useState(tree?.healthStatus || 'Healthy');
  const [newInspNotes, setNewInspNotes] = useState('');

  // New Yield Log form state
  const [newYieldWeight, setNewYieldWeight] = useState('');
  const [newYieldQuality, setNewYieldQuality] = useState('Grade A');
  const [newYieldNotes, setNewYieldNotes] = useState('');

  if (!tree) {
    return (
      <div className="page-body animate-fade-in">
        <div className="card empty-state-card">
          <TreePine size={48} className="empty-icon" />
          <h2>Tree Not Found</h2>
          <p>The tree record with ID "{id}" could not be located in your database.</p>
          <Link to="/trees" className="btn btn-primary">Return to Tree Registry</Link>
        </div>
      </div>
    );
  }

  // Monthly inspection history list (preserves previous records, sorted newest first)
  const historyList = tree.inspectionHistory && tree.inspectionHistory.length > 0 
    ? tree.inspectionHistory 
    : (tree.healthLogs || []);

  // Current status represents latest inspection
  const latestInspection = historyList[0] || {};
  const currentHealth = latestInspection.healthStatus || tree.healthStatus || 'Healthy';
  const currentHeight = latestInspection.heightMeters || tree.heightMeters || 3.4;

  // Calculate age
  const plantedYear = new Date(tree.plantedDate).getFullYear();
  const currentYear = new Date().getFullYear();
  const ageYears = tree.ageYears ? parseInt(tree.ageYears) : (currentYear - plantedYear);
  const displayAge = ageYears > 0 ? `${ageYears} Years` : 'Planted this year';

  // Trunk size
  const trunkWidth = tree.widthTrunk ? `${tree.widthTrunk} cm` : '28.5 cm';

  // Calculate cumulative yield
  const totalYieldKg = (tree.yieldLogs || []).reduce((acc, y) => acc + (parseFloat(y.weightKg) || 0), 0);

  const handleCreateMonthlyInspection = (e) => {
    e.preventDefault();

    addInspectionRecord(tree.id, {
      date: newInspDate,
      heightMeters: parseFloat(newInspHeight) || currentHeight,
      healthStatus: newInspStatus,
      notes: newInspNotes.trim() || 'Monthly health & growth check.',
      inspector: user.name
    });

    setNewInspNotes('');
    setShowMonthlyModal(false);
  };

  const handleCreateYieldLog = (e) => {
    e.preventDefault();
    if (!newYieldWeight) return;

    addYieldLog(tree.id, {
      weightKg: newYieldWeight,
      quality: newYieldQuality,
      notes: newYieldNotes.trim(),
      harvester: user.name
    });

    setNewYieldWeight('');
    setNewYieldNotes('');
    setShowYieldModal(false);
  };

  return (
    <div className="page-body animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-with-back">
          <Link to="/trees" className="back-link">
            <ArrowLeft size={18} />
            <span>Back to Tree Registry</span>
          </Link>
          <div className="title-row">
            <h1 className="page-title">Tree #{tree.tagId}</h1>
            <HealthBadge status={currentHealth} />
          </div>
        </div>

        {/* 3 Required Buttons */}
        <div className="header-actions">
          {/* 1. Update Tree Button */}
          <Link to={`/trees/${tree.id}/edit`} className="btn btn-primary">
            <Edit size={16} />
            <span>Update Tree</span>
          </Link>

          {/* 2. Monthly History Button */}
          <button 
            type="button" 
            onClick={() => setActiveTab('monthly')} 
            className={`btn ${activeTab === 'monthly' ? 'btn-primary' : 'btn-secondary'}`}
          >
            <History size={16} />
            <span>Monthly History</span>
          </button>

          {/* 3. Navigate to Tree Button (GPS Placeholder Modal) */}
          <button 
            type="button" 
            onClick={() => setShowNavPlaceholderModal(true)} 
            className="btn btn-outline-primary"
          >
            <Navigation size={16} />
            <span>Navigate to Tree</span>
          </button>

          {/* Delete Action */}
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete Tree #${tree.tagId}?`)) {
                deleteTree(tree.id);
                navigate('/trees');
              }
            }}
            className="btn btn-danger btn-sm"
            title="Delete Tree"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Profile Header Hero Card */}
      <div className="card profile-header-card">
        <div className="profile-top-info">
          {/* Tree Photo / Image Preview */}
          <div className="tree-photo-container">
            {tree.photoUrl ? (
              <img src={tree.photoUrl} alt={`Tree ${tree.tagId}`} className="tree-photo-img" />
            ) : (
              <div className="tree-big-icon-box">
                <TreePine size={44} />
              </div>
            )}
          </div>

          <div className="tree-identity">
            <div className="badge-line">
              <span className="tree-id-chip">
                <Lock size={12} className="inline-lock" /> ID: {tree.tagId}
              </span>
              <PlantationBadge type={tree.plantationType} />
              <span className="variety-pill">{tree.variety || 'Standard Variety'}</span>
            </div>

            <h2 className="plantation-title">{tree.plantationName}</h2>

            {/* GPS Location: Not registered yet */}
            <div className="gps-status-badge">
              <MapPin size={15} className="gps-icon" />
              <span>GPS Location: <strong>Not registered yet</strong></span>
            </div>
          </div>
        </div>

        {/* Top KPI Specifications Bar */}
        <div className="tree-kpi-bar">
          <div className="kpi-box">
            <span className="kpi-lbl">Tree ID</span>
            <span className="kpi-val highlight-id">{tree.tagId}</span>
            <span className="kpi-sub">Read-Only Key</span>
          </div>

          <div className="kpi-box">
            <span className="kpi-lbl">Height (Latest)</span>
            <span className="kpi-val">{currentHeight} m</span>
            <span className="kpi-sub">Vertical growth</span>
          </div>

          <div className="kpi-box">
            <span className="kpi-lbl">Width / Trunk Size</span>
            <span className="kpi-val">{trunkWidth}</span>
            <span className="kpi-sub">Trunk diameter</span>
          </div>

          <div className="kpi-box">
            <span className="kpi-lbl">Tree Age</span>
            <span className="kpi-val">{displayAge}</span>
            <span className="kpi-sub">Planted {tree.plantedDate}</span>
          </div>

          <div className="kpi-box">
            <span className="kpi-lbl">Last Inspection</span>
            <span className="kpi-val">{tree.lastInspected || latestInspection.date || '2026-12-10'}</span>
            <span className="kpi-sub">{historyList.length} Monthly entries</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="details-tab-bar">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`tab-item ${activeTab === 'overview' ? 'active' : ''}`}
        >
          <span>Complete Information</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('monthly')}
          className={`tab-item ${activeTab === 'monthly' ? 'active' : ''}`}
        >
          <History size={15} className="inline-tab-ic" />
          <span>Monthly History ({historyList.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('yield')}
          className={`tab-item ${activeTab === 'yield' ? 'active' : ''}`}
        >
          <Scale size={15} className="inline-tab-ic" />
          <span>Harvest Output ({(tree.yieldLogs || []).length})</span>
        </button>
      </div>

      {/* Tab 1: Overview Complete Information */}
      {activeTab === 'overview' && (
        <div className="tab-content-grid">
          <div className="card detail-section">
            <h3 className="section-heading">Complete Tree Attributes</h3>
            <div className="spec-table">
              <div className="spec-row">
                <span className="spec-label">Tree ID (Unchanged):</span>
                <span className="spec-value font-bold highlight-id">
                  <Lock size={13} className="inline-lock-sm" /> {tree.tagId}
                </span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Plantation Type:</span>
                <span className="spec-value"><PlantationBadge type={tree.plantationType} /></span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Height:</span>
                <span className="spec-value">{currentHeight} meters</span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Width / Trunk Size:</span>
                <span className="spec-value">{trunkWidth}</span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Tree Age:</span>
                <span className="spec-value">{displayAge}</span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Current Health Status:</span>
                <span className="spec-value"><HealthBadge status={currentHealth} /></span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Last Inspection Date:</span>
                <span className="spec-value">{tree.lastInspected || latestInspection.date || '2026-12-10'}</span>
              </div>

              <div className="spec-row">
                <span className="spec-label">GPS Location:</span>
                <span className="spec-value muted-txt">Not registered yet</span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Block & Grid Position:</span>
                <span className="spec-value">{tree.blockNumber || 'Block A-1'}, Row {tree.rowNumber || 1}, Pos {tree.positionInRow || 1}</span>
              </div>
            </div>
          </div>

          <div className="card detail-section">
            <h3 className="section-heading">Field Observations & Photo</h3>

            {/* Photo Section */}
            <div className="photo-display-box">
              {tree.photoUrl ? (
                <img src={tree.photoUrl} alt={`Photo of tree ${tree.tagId}`} className="photo-img-full" />
              ) : (
                <div className="photo-placeholder-box">
                  <Camera size={32} className="cam-icon" />
                  <span>No photo uploaded. Showing default crop preview.</span>
                </div>
              )}
            </div>

            <h4 className="sub-heading-notes">Notes</h4>
            <div className="notes-box">
              <p>{tree.notes || latestInspection.notes || 'No custom notes recorded for this tree record.'}</p>
            </div>

            {/* Quick Action Navigation Shortcuts */}
            <div className="quick-action-card">
              <h4>Actions & Navigation</h4>
              <div className="btn-row">
                <Link to={`/trees/${tree.id}/edit`} className="btn btn-primary btn-sm">
                  <Edit size={14} />
                  <span>Update Tree</span>
                </Link>

                <button 
                  type="button" 
                  onClick={() => setActiveTab('monthly')}
                  className="btn btn-secondary btn-sm"
                >
                  <History size={14} />
                  <span>View Monthly History</span>
                </button>

                <button 
                  type="button" 
                  onClick={() => setShowNavPlaceholderModal(true)} 
                  className="btn btn-outline-primary btn-sm"
                >
                  <Navigation size={14} />
                  <span>Navigate to Tree</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Monthly History Page / Section */}
      {activeTab === 'monthly' && (
        <div className="card section-card">
          <div className="section-header-flex">
            <div>
              <div className="flex-align-gap">
                <h3>Monthly Inspection History</h3>
                <span className="tree-tag-badge">Tree ID: {tree.tagId}</span>
              </div>
              <p className="sub-txt">
                Every tree maintains a separate permanent history of its inspections. Previous records are never deleted or overwritten. Current status represents the latest inspection.
              </p>
            </div>

            <div className="right-controls-row">
              {/* View Switcher Toggle */}
              <div className="view-toggle-pill">
                <button
                  type="button"
                  onClick={() => setHistoryViewMode('timeline')}
                  className={`toggle-btn ${historyViewMode === 'timeline' ? 'active' : ''}`}
                  title="Timeline View"
                >
                  <LayoutGrid size={15} />
                  <span>Timeline</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryViewMode('table')}
                  className={`toggle-btn ${historyViewMode === 'table' ? 'active' : ''}`}
                  title="Table View"
                >
                  <ListFilter size={15} />
                  <span>Table</span>
                </button>
              </div>

              <button 
                type="button" 
                onClick={() => {
                  setNewInspHeight(currentHeight);
                  setNewInspStatus(currentHealth);
                  setShowMonthlyModal(true);
                }} 
                className="btn btn-primary btn-sm"
              >
                <PlusCircle size={15} />
                <span>Log Monthly Inspection</span>
              </button>
            </div>
          </div>

          {/* Current Status Highlight Banner */}
          <div className="current-status-banner">
            <div className="banner-left">
              <span className="banner-label">CURRENT STATUS (LATEST INSPECTION)</span>
              <div className="banner-vals">
                <HealthBadge status={currentHealth} />
                <span className="banner-height">Height: <strong>{currentHeight} m</strong></span>
                <span className="banner-date">Date: {tree.lastInspected || latestInspection.date || 'Latest'}</span>
              </div>
            </div>
            <div className="banner-right">
              <span className="unchanged-id-note">Tree ID: <strong>{tree.tagId}</strong> (Unchanged)</span>
            </div>
          </div>

          {/* Timeline View */}
          {historyViewMode === 'timeline' && (
            <div className="monthly-history-timeline">
              {historyList.length === 0 ? (
                <p className="empty-text">No inspection records found for this tree.</p>
              ) : (
                historyList.map((rec, index) => {
                  const monthLabel = rec.month || rec.monthYear || rec.date;
                  const isLatest = index === 0;

                  return (
                    <div key={rec.id || index} className={`monthly-card-item ${isLatest ? 'is-latest' : ''}`}>
                      <div className="month-card-header">
                        <div className="month-title-wrap">
                          <Calendar size={18} className="cal-icon" />
                          <h4 className="month-heading-name">{monthLabel}</h4>
                          {isLatest && <span className="latest-pill">Latest Inspection</span>}
                        </div>
                        <HealthBadge status={rec.healthStatus || rec.status || 'Healthy'} />
                      </div>

                      <div className="month-metrics-grid">
                        <div className="m-metric-box">
                          <span className="m-lbl">Tree ID</span>
                          <span className="m-val highlight-id font-mono">{tree.tagId}</span>
                        </div>

                        <div className="m-metric-box">
                          <span className="m-lbl">Height</span>
                          <span className="m-val">{rec.heightMeters ? `${rec.heightMeters} m` : `${currentHeight} m`}</span>
                        </div>

                        <div className="m-metric-box">
                          <span className="m-lbl">Health</span>
                          <span className="m-val">{rec.healthStatus || rec.status || 'Healthy'}</span>
                        </div>

                        <div className="m-metric-box">
                          <span className="m-lbl">Inspector</span>
                          <span className="m-val">{rec.inspector || 'John Davis'}</span>
                        </div>
                      </div>

                      {(rec.notes || rec.observation) && (
                        <div className="month-notes-box">
                          <span className="notes-lbl">Observation / Action:</span>
                          <p>{rec.notes || rec.observation}</p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Table View */}
          {historyViewMode === 'table' && (
            <div className="table-responsive">
              <table className="monthly-history-table">
                <thead>
                  <tr>
                    <th>Month / Date</th>
                    <th>Tree ID</th>
                    <th>Height</th>
                    <th>Health Status</th>
                    <th>Field Notes / Observations</th>
                    <th>Inspector</th>
                  </tr>
                </thead>
                <tbody>
                  {historyList.map((rec, index) => (
                    <tr key={rec.id || index} className={index === 0 ? 'row-latest' : ''}>
                      <td>
                        <div className="month-cell font-bold">
                          {rec.month || rec.monthYear || rec.date}
                          {index === 0 && <span className="latest-dot" title="Latest Inspection" />}
                        </div>
                        <span className="date-sub">{rec.date}</span>
                      </td>
                      <td className="font-mono highlight-id font-bold">{tree.tagId}</td>
                      <td className="font-bold">{rec.heightMeters ? `${rec.heightMeters} m` : `${currentHeight} m`}</td>
                      <td><HealthBadge status={rec.healthStatus || rec.status || 'Healthy'} /></td>
                      <td className="notes-cell">{rec.notes || rec.observation || 'Routine monthly inspection check.'}</td>
                      <td>{rec.inspector || 'Farm Inspector'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Harvest Output */}
      {activeTab === 'yield' && (
        <div className="card section-card">
          <div className="section-header-flex">
            <div>
              <h3>Harvest Output Records</h3>
              <p className="sub-txt">Cumulative Output: <strong>{totalYieldKg.toFixed(1)} kg</strong></p>
            </div>
            <button 
              type="button" 
              onClick={() => setShowYieldModal(true)} 
              className="btn btn-primary btn-sm"
            >
              <Scale size={15} />
              <span>Record Harvest</span>
            </button>
          </div>

          {(tree.yieldLogs || []).length === 0 ? (
            <p className="empty-text">No harvest yield entries recorded yet for this tree.</p>
          ) : (
            <table className="yield-table">
              <thead>
                <tr>
                  <th>Harvest Date</th>
                  <th>Weight (kg)</th>
                  <th>Quality Tier</th>
                  <th>Harvester</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {(tree.yieldLogs || []).map((y, index) => (
                  <tr key={y.id || index}>
                    <td>{y.date}</td>
                    <td className="font-bold highlight-val">{y.weightKg} kg</td>
                    <td><span className="quality-pill">{y.quality}</span></td>
                    <td>{y.harvester}</td>
                    <td>{y.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Modal 1: Temporary Placeholder for Navigate to Tree (GPS / Maps) */}
      {showNavPlaceholderModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Navigate to Tree</h2>
              <button 
                type="button" 
                onClick={() => setShowNavPlaceholderModal(false)} 
                className="btn-close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body text-center-modal">
              <div className="gps-placeholder-icon">
                <Navigation size={48} />
              </div>
              <h3>GPS & Map Navigation Placeholder</h3>
              <p className="placeholder-desc">
                Tree <strong>#{tree.tagId}</strong> in <strong>{tree.plantationName}</strong>
              </p>

              <div className="placeholder-status-box">
                <span className="st-lbl">GPS Location:</span>
                <span className="st-val">Not registered yet</span>
              </div>

              <div className="placeholder-info-box">
                <Info size={18} />
                <span>Field map navigation and GPS satellite positioning will be implemented in a future update.</span>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                type="button" 
                onClick={() => setShowNavPlaceholderModal(false)} 
                className="btn btn-primary"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Log Monthly Inspection Entry */}
      {showMonthlyModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Log Monthly Inspection (Tree #{tree.tagId})</h2>
              <button 
                type="button" 
                onClick={() => setShowMonthlyModal(false)} 
                className="btn-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateMonthlyInspection}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Tree ID (Fixed)</label>
                  <input
                    type="text"
                    value={tree.tagId}
                    readOnly
                    disabled
                    className="form-input readonly-input font-bold highlight-id"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Inspection Date <span className="required">*</span></label>
                    <input
                      type="date"
                      value={newInspDate}
                      onChange={(e) => setNewInspDate(e.target.value)}
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Height (m) <span className="required">*</span></label>
                    <input
                      type="number"
                      step="0.1"
                      value={newInspHeight}
                      onChange={(e) => setNewInspHeight(e.target.value)}
                      required
                      placeholder="e.g. 3.4"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Health Status <span className="required">*</span></label>
                  <select
                    value={newInspStatus}
                    onChange={(e) => setNewInspStatus(e.target.value)}
                    className="form-select"
                  >
                    <option value="Healthy">Healthy</option>
                    <option value="Harvest Ready">Harvest Ready</option>
                    <option value="Needs Care">Needs Care</option>
                    <option value="Critical">Critical</option>
                    <option value="Diseased">Diseased</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Observations & Field Notes</label>
                  <textarea
                    value={newInspNotes}
                    onChange={(e) => setNewInspNotes(e.target.value)}
                    placeholder="Describe leaf condition, canopy growth, soil condition, or pest signs..."
                    className="form-textarea"
                  />
                </div>

                <div className="history-preserve-note">
                  <Info size={16} />
                  <span>This entry will be appended to the monthly history without deleting previous records.</span>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowMonthlyModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Inspection Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Log Yield Harvest */}
      {showYieldModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Log Harvest Output</h2>
              <button 
                type="button" 
                onClick={() => setShowYieldModal(false)} 
                className="btn-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateYieldLog}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Harvested Weight (kg) <span className="required">*</span></label>
                  <input
                    type="number"
                    step="0.1"
                    value={newYieldWeight}
                    onChange={(e) => setNewYieldWeight(e.target.value)}
                    required
                    placeholder="e.g. 25.5"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Quality Grade</label>
                  <select
                    value={newYieldQuality}
                    onChange={(e) => setNewYieldQuality(e.target.value)}
                    className="form-select"
                  >
                    <option value="Grade A">Grade A (Premium)</option>
                    <option value="Grade B">Grade B (Standard)</option>
                    <option value="Grade C">Grade C (Processing)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Harvest Notes</label>
                  <textarea
                    value={newYieldNotes}
                    onChange={(e) => setNewYieldNotes(e.target.value)}
                    placeholder="Enter harvest details..."
                    className="form-textarea"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowYieldModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Yield Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .profile-header-card {
          margin-bottom: 24px;
        }

        .profile-top-info {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        .tree-photo-container {
          flex-shrink: 0;
        }

        .tree-photo-img {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-lg);
          object-fit: cover;
          box-shadow: var(--shadow-md);
        }

        .tree-big-icon-box {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-emerald);
        }

        .badge-line {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }

        .tree-id-chip {
          font-size: 0.8rem;
          font-weight: 800;
          color: var(--primary-900);
          background: var(--primary-50);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .inline-lock {
          color: var(--primary-600);
        }

        .inline-lock-sm {
          display: inline;
          vertical-align: middle;
          color: var(--primary-600);
        }

        .variety-pill {
          font-size: 0.775rem;
          font-weight: 700;
          background: var(--bg-main);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
        }

        .plantation-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.2;
        }

        .gps-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: var(--text-muted);
          background: var(--bg-main);
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          margin-top: 6px;
        }

        .gps-icon {
          color: var(--primary-600);
        }

        .tree-kpi-bar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 16px;
          background: var(--bg-main);
          padding: 16px;
          border-radius: var(--radius-md);
        }

        .kpi-lbl {
          font-size: 0.725rem;
          color: var(--text-muted);
          display: block;
        }

        .kpi-val {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-main);
          display: block;
        }

        .highlight-id {
          color: var(--primary-900);
        }

        .kpi-sub {
          font-size: 0.725rem;
          color: var(--text-light);
        }

        .details-tab-bar {
          display: flex;
          gap: 12px;
          border-bottom: 2px solid var(--border-color);
          margin-bottom: 24px;
          overflow-x: auto;
        }

        .tab-item {
          padding: 10px 18px;
          font-size: 0.925rem;
          font-weight: 700;
          color: var(--text-muted);
          border-bottom: 3px solid transparent;
          margin-bottom: -2px;
          transition: var(--transition-fast);
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .tab-item.active {
          color: var(--primary-700);
          border-bottom-color: var(--primary-600);
        }

        .inline-tab-ic {
          color: currentColor;
        }

        .tab-content-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 24px;
        }

        @media (max-width: 900px) {
          .tab-content-grid {
            grid-template-columns: 1fr;
          }
        }

        .section-heading {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 16px;
          color: var(--text-main);
        }

        .spec-table {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .spec-row {
          display: flex;
          justify-content: space-between;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.875rem;
        }

        .spec-label {
          color: var(--text-muted);
        }

        .spec-value {
          font-weight: 600;
          color: var(--text-main);
        }

        .muted-txt {
          color: var(--text-light);
          font-style: italic;
        }

        .photo-display-box {
          margin-bottom: 20px;
        }

        .photo-img-full {
          width: 100%;
          max-height: 240px;
          object-fit: cover;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
        }

        .photo-placeholder-box {
          background: var(--bg-main);
          border: 1px dashed var(--border-color);
          padding: 24px;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          font-size: 0.825rem;
          text-align: center;
        }

        .cam-icon {
          color: var(--primary-600);
        }

        .sub-heading-notes {
          font-size: 0.925rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .notes-box {
          background: var(--bg-main);
          padding: 14px;
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          color: var(--text-main);
          margin-bottom: 20px;
        }

        .quick-action-card {
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
          padding: 16px;
          border-radius: var(--radius-md);
        }

        .quick-action-card h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--primary-900);
          margin-bottom: 8px;
        }

        .btn-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .flex-align-gap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .tree-tag-badge {
          background: var(--primary-100);
          color: var(--primary-900);
          font-size: 0.8rem;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          font-family: monospace;
        }

        .right-controls-row {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .view-toggle-pill {
          display: flex;
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          padding: 3px;
          border-radius: var(--radius-md);
        }

        .toggle-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          transition: var(--transition-fast);
        }

        .toggle-btn.active {
          background: #ffffff;
          color: var(--primary-700);
          box-shadow: var(--shadow-sm);
        }

        .current-status-banner {
          background: linear-gradient(135deg, var(--primary-50), #f0fdf4);
          border: 1px solid var(--primary-200);
          padding: 16px 20px;
          border-radius: var(--radius-md);
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 14px;
        }

        .banner-label {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          color: var(--primary-800);
          display: block;
          margin-bottom: 6px;
        }

        .banner-vals {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .banner-height {
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .banner-date {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .unchanged-id-note {
          font-size: 0.85rem;
          color: var(--primary-900);
        }

        .monthly-history-timeline {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .monthly-card-item {
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 18px;
          transition: var(--transition-fast);
        }

        .monthly-card-item.is-latest {
          border-left: 4px solid var(--primary-600);
          background: #ffffff;
          box-shadow: var(--shadow-sm);
        }

        .month-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--border-color);
        }

        .month-title-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cal-icon {
          color: var(--primary-600);
        }

        .month-heading-name {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .latest-pill {
          background: var(--primary-100);
          color: var(--primary-800);
          font-size: 0.725rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        .month-metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
          margin-bottom: 12px;
        }

        .m-metric-box {
          background: var(--card-bg);
          padding: 10px 12px;
          border-radius: var(--radius-sm);
        }

        .m-lbl {
          font-size: 0.725rem;
          color: var(--text-muted);
          display: block;
        }

        .m-val {
          font-size: 0.95rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .month-notes-box {
          background: var(--primary-50);
          border-left: 3px solid var(--primary-500);
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          color: var(--text-main);
        }

        .notes-lbl {
          font-weight: 700;
          color: var(--primary-900);
          font-size: 0.775rem;
          display: block;
          margin-bottom: 2px;
        }

        .monthly-history-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.875rem;
        }

        .monthly-history-table th {
          background: var(--bg-main);
          padding: 12px 14px;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 800;
        }

        .monthly-history-table td {
          padding: 14px;
          border-bottom: 1px solid var(--border-color);
        }

        .row-latest {
          background: #f0fdf4;
        }

        .month-cell {
          color: var(--text-main);
        }

        .date-sub {
          font-size: 0.75rem;
          color: var(--text-muted);
          display: block;
        }

        .latest-dot {
          width: 8px;
          height: 8px;
          background: var(--primary-600);
          border-radius: 50%;
          display: inline-block;
          margin-left: 6px;
        }

        .notes-cell {
          max-width: 300px;
          color: var(--text-main);
        }

        .history-preserve-note {
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--primary-900);
          margin-top: 14px;
        }

        .placeholder-status-box {
          background: var(--bg-main);
          padding: 12px;
          border-radius: var(--radius-md);
          margin-bottom: 16px;
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
        }

        .st-lbl {
          color: var(--text-muted);
        }

        .st-val {
          font-weight: 700;
          color: var(--primary-800);
        }

        .text-center-modal {
          text-align: center;
          padding: 24px;
        }

        .gps-placeholder-icon {
          color: var(--primary-600);
          margin-bottom: 16px;
        }

        .placeholder-desc {
          font-size: 0.925rem;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .placeholder-info-box {
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
          padding: 12px 16px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          color: var(--primary-900);
          text-align: left;
        }

        .section-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .yield-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.875rem;
        }

        .yield-table th {
          background: var(--bg-main);
          padding: 10px 14px;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .yield-table td {
          padding: 12px 14px;
          border-bottom: 1px solid var(--border-color);
        }

        .highlight-val {
          color: var(--primary-800);
        }

        .quality-pill {
          background: var(--primary-50);
          color: var(--primary-800);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
          font-size: 0.775rem;
          font-weight: 700;
        }

        .empty-text {
          font-size: 0.875rem;
          color: var(--text-muted);
          padding: 20px;
          text-align: center;
        }

        .readonly-input {
          background: var(--bg-main);
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
