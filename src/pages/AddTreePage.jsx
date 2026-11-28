import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import PlantationBadge from '../components/PlantationBadge';
import { 
  PlusCircle, 
  TreePine, 
  ArrowLeft, 
  CheckCircle2, 
  Lock, 
  Camera, 
  Ruler, 
  FileText, 
  AlertCircle,
  Upload,
  Calendar,
  Layers,
  Sparkles,
  Tag
} from 'lucide-react';

export default function AddTreePage() {
  const { 
    plantations, 
    selectedPlantationTypes, 
    plantationTypes, 
    addTree, 
    getNextAvailableTreeId, 
    trees 
  } = usePlantation();

  const navigate = useNavigate();

  // Form states
  const [plantationType, setPlantationType] = useState(() => selectedPlantationTypes[0] || 'Palm Oil');
  const [plantationId, setPlantationId] = useState(() => {
    const matched = plantations.find(p => p.type === (selectedPlantationTypes[0] || 'Palm Oil'));
    return matched ? matched.id : plantations[0]?.id || '';
  });

  const [heightMeters, setHeightMeters] = useState('');
  const [widthTrunk, setWidthTrunk] = useState('');
  const [ageYears, setAgeYears] = useState('');
  const [healthStatus, setHealthStatus] = useState('Healthy');
  const [notes, setNotes] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');

  // Validation Error State
  const [errors, setErrors] = useState({});
  const [successTree, setSuccessTree] = useState(null);

  // Automatically generated non-duplicate Tree ID based on selected Plantation Type
  const [autoTreeId, setAutoTreeId] = useState(() => getNextAvailableTreeId(plantationType));

  // Recalculate auto ID whenever Plantation Type changes
  useEffect(() => {
    const nextId = getNextAvailableTreeId(plantationType);
    setAutoTreeId(nextId);

    // Sync plantationId if available
    const matchedPlot = plantations.find(p => p.type === plantationType);
    if (matchedPlot) {
      setPlantationId(matchedPlot.id);
    }
  }, [plantationType, trees]);

  // Handle Photo Upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
        setPhotoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!plantationType) {
      newErrors.plantationType = 'Please select a plantation type.';
    }

    if (!heightMeters || parseFloat(heightMeters) <= 0) {
      newErrors.heightMeters = 'Please enter a valid height in meters (e.g. 3.5).';
    }

    if (!widthTrunk || parseFloat(widthTrunk) <= 0) {
      newErrors.widthTrunk = 'Please enter a valid width / trunk size in cm (e.g. 25).';
    }

    if (!ageYears || parseInt(ageYears) < 0) {
      newErrors.ageYears = 'Please enter tree age in years (e.g. 4).';
    }

    if (!healthStatus) {
      newErrors.healthStatus = 'Please select an initial health status.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Save Tree Submit
  const handleSaveTree = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const matchedPlot = plantations.find(p => p.id === plantationId) || plantations[0];
    const matchedCropObj = plantationTypes.find(t => t.name === plantationType);

    // Calculated planted date based on age
    const currentYear = new Date().getFullYear();
    const calculatedPlantedYear = currentYear - (parseInt(ageYears) || 0);
    const plantedDate = `${calculatedPlantedYear}-01-15`;

    const newTree = addTree({
      tagId: autoTreeId, // Read-only auto-generated unique ID
      plantationId: matchedPlot?.id || 'PL-101',
      plantationName: matchedPlot?.name || `${plantationType} Plot A`,
      plantationType,
      variety: matchedCropObj?.defaultVariety || 'Standard Variety',
      plantedDate,
      growthStage: parseInt(ageYears) <= 1 ? 'Seedling / Young' : parseInt(ageYears) <= 3 ? 'Vegetative' : 'Mature Productive',
      healthStatus,
      heightMeters: parseFloat(heightMeters),
      widthTrunk: parseFloat(widthTrunk),
      canopyDiameterMeters: parseFloat(heightMeters) * 1.2,
      soilPh: 6.5,
      blockNumber: 'Block A-1',
      rowNumber: 1,
      positionInRow: 1,
      lastInspected: new Date().toISOString().split('T')[0],
      notes: notes.trim(),
      photoUrl: photoUrl || photoPreview
    });

    setSuccessTree(newTree);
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
          <h1 className="page-title">Add Tree</h1>
          <p className="page-subtitle">Register an individual tree record with an automatically assigned Tree ID.</p>
        </div>
      </div>

      {successTree ? (
        /* Success Screen */
        <div className="card success-banner-card">
          <div className="success-icon-box">
            <CheckCircle2 size={48} />
          </div>
          <h2>Tree #{successTree.tagId} Saved Successfully!</h2>
          <p>
            Unique Tree ID <strong>{successTree.tagId}</strong> added to <strong>{successTree.plantationType}</strong>.
          </p>

          <div className="success-actions">
            <Link to="/trees" className="btn btn-primary btn-lg">
              <span>View in Trees List</span>
            </Link>
            <button 
              onClick={() => {
                setSuccessTree(null);
                setHeightMeters('');
                setWidthTrunk('');
                setAgeYears('');
                setNotes('');
                setPhotoPreview('');
                setPhotoUrl('');
                setErrors({});
              }}
              className="btn btn-secondary"
            >
              <span>Add Another Tree</span>
            </button>
          </div>
        </div>
      ) : (
        /* Form Card */
        <form onSubmit={handleSaveTree} className="add-tree-form-container">
          {/* Step 1: Plantation Type & Read-Only Tree ID */}
          <div className="card form-section-card">
            <div className="section-title-box">
              <Tag size={20} className="section-icon" />
              <div>
                <h3>1. Plantation Selection & Unique Tree ID</h3>
                <p className="section-desc">Selecting the plantation type automatically assigns the next sequential Tree ID.</p>
              </div>
            </div>

            <div className="form-row">
              {/* 1. Select Plantation Type */}
              <div className="form-group">
                <label className="form-label">Plantation Type <span className="required">*</span></label>
                <select
                  value={plantationType}
                  onChange={(e) => setPlantationType(e.target.value)}
                  className={`form-select ${errors.plantationType ? 'input-error' : ''}`}
                >
                  {selectedPlantationTypes.map(tName => {
                    const matched = plantationTypes.find(t => t.name === tName);
                    return (
                      <option key={tName} value={tName}>
                        {matched?.icon || '🌳'} {tName}
                      </option>
                    );
                  })}
                </select>
                {errors.plantationType && <span className="error-text">{errors.plantationType}</span>}
              </div>

              {/* 2. Read-Only Auto-Generated Tree ID */}
              <div className="form-group">
                <label className="form-label">Automatically Generated Tree ID (Read-Only)</label>
                <div className="auto-id-read-only-box">
                  <div className="auto-id-text">
                    <Lock size={16} className="lock-icon" />
                    <span>{autoTreeId}</span>
                  </div>
                  <span className="auto-id-pill">✓ Read-Only</span>
                </div>
                <span className="form-help-txt">Tree IDs are generated automatically and cannot be edited manually.</span>
              </div>
            </div>
          </div>

          {/* Step 2: Physical Measurements & Age */}
          <div className="card form-section-card">
            <div className="section-title-box">
              <Ruler size={20} className="section-icon" />
              <div>
                <h3>2. Physical Specifications & Age</h3>
                <p className="section-desc">Record height, trunk size, and tree age in years.</p>
              </div>
            </div>

            <div className="form-row">
              {/* Height */}
              <div className="form-group">
                <label className="form-label">Height (meters) <span className="required">*</span></label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={heightMeters}
                  onChange={(e) => setHeightMeters(e.target.value)}
                  placeholder="e.g. 4.5"
                  className={`form-input ${errors.heightMeters ? 'input-error' : ''}`}
                />
                {errors.heightMeters && <span className="error-text">{errors.heightMeters}</span>}
              </div>

              {/* Width / Trunk Size */}
              <div className="form-group">
                <label className="form-label">Width / Trunk Size (cm) <span className="required">*</span></label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={widthTrunk}
                  onChange={(e) => setWidthTrunk(e.target.value)}
                  placeholder="e.g. 28.5"
                  className={`form-input ${errors.widthTrunk ? 'input-error' : ''}`}
                />
                {errors.widthTrunk && <span className="error-text">{errors.widthTrunk}</span>}
              </div>

              {/* Age */}
              <div className="form-group">
                <label className="form-label">Age (years) <span className="required">*</span></label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={ageYears}
                  onChange={(e) => setAgeYears(e.target.value)}
                  placeholder="e.g. 5"
                  className={`form-input ${errors.ageYears ? 'input-error' : ''}`}
                />
                {errors.ageYears && <span className="error-text">{errors.ageYears}</span>}
              </div>
            </div>
          </div>

          {/* Step 3: Health Status & Photo Upload */}
          <div className="card form-section-card">
            <div className="section-title-box">
              <Camera size={20} className="section-icon" />
              <div>
                <h3>3. Initial Health & Photo Upload</h3>
                <p className="section-desc">Set initial health status and attach a field photo.</p>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Initial Health Status <span className="required">*</span></label>
              <div className="health-status-grid">
                {[
                  { value: 'Healthy', label: 'Healthy', desc: 'Vigorous fronds/leaves, zero disease' },
                  { value: 'Harvest Ready', label: 'Harvest Ready', desc: 'Fruits/nuts ripe & ready for harvest' },
                  { value: 'Needs Care', label: 'Needs Care', desc: 'Nutrient deficiency or minor yellowing' },
                  { value: 'Diseased', label: 'Diseased', desc: 'Active infection or quarantine needed' }
                ].map((st) => (
                  <label 
                    key={st.value}
                    className={`status-radio-card ${healthStatus === st.value ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="healthStatus"
                      value={st.value}
                      checked={healthStatus === st.value}
                      onChange={(e) => setHealthStatus(e.target.value)}
                    />
                    <div>
                      <span className="st-name">{st.label}</span>
                      <span className="st-desc">{st.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
              {errors.healthStatus && <span className="error-text">{errors.healthStatus}</span>}
            </div>

            {/* Photo Upload Input */}
            <div className="form-group">
              <label className="form-label">Tree Photo</label>
              <div className="photo-upload-container">
                <input
                  type="file"
                  accept="image/*"
                  id="tree-photo-file"
                  onChange={handlePhotoUpload}
                  className="hidden-file-input"
                />
                <label htmlFor="tree-photo-file" className="upload-dropzone">
                  {photoPreview ? (
                    <div className="photo-preview-wrap">
                      <img src={photoPreview} alt="Tree preview" className="preview-img" />
                      <span className="change-photo-text">Click to change photo</span>
                    </div>
                  ) : (
                    <div className="upload-prompt">
                      <Upload size={32} className="upload-icon" />
                      <span className="upload-title">Click to upload tree photo</span>
                      <span className="upload-sub">Supports PNG, JPG, WEBP formats</span>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label className="form-label">Notes & Observations</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter any initial field comments, soil condition notes, or fertigation schedule..."
                className="form-textarea"
              />
            </div>
          </div>

          {/* Validation Summary Alert if errors present */}
          {Object.keys(errors).length > 0 && (
            <div className="card validation-alert-box">
              <AlertCircle size={20} className="alert-err-icon" />
              <div>
                <strong>Please correct the highlighted fields:</strong>
                <ul>
                  {Object.values(errors).map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Save Tree Action Button */}
          <div className="form-actions-bar">
            <Link to="/trees" className="btn btn-secondary btn-lg">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary btn-lg save-tree-btn">
              <PlusCircle size={20} />
              <span>Save Tree</span>
            </button>
          </div>
        </form>
      )}

      <style>{`
        .header-with-back {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .back-link {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-700);
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .back-link:hover {
          text-decoration: underline;
        }

        .add-tree-form-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 900px;
        }

        .form-section-card {
          padding: 24px;
        }

        .section-title-box {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 20px;
        }

        .section-icon {
          color: var(--primary-600);
          margin-top: 2px;
        }

        .section-title-box h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .section-desc {
          font-size: 0.825rem;
          color: var(--text-muted);
        }

        .read-only-pill-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: var(--bg-main);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
        }

        .auto-text {
          font-size: 0.75rem;
          color: var(--text-light);
        }

        .auto-id-read-only-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          background: #f1f5f9;
          border: 1.5px solid var(--border-dark);
          border-radius: var(--radius-md);
        }

        .auto-id-text {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--primary-900);
          letter-spacing: 0.04em;
        }

        .lock-icon {
          color: var(--text-muted);
        }

        .auto-id-pill {
          font-size: 0.725rem;
          font-weight: 700;
          color: var(--text-muted);
          background: #e2e8f0;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        .form-help-txt {
          font-size: 0.725rem;
          color: var(--text-muted);
          margin-top: 4px;
          display: block;
        }

        .input-error {
          border-color: #ef4444 !important;
          background: #fef2f2 !important;
        }

        .error-text {
          color: #dc2626;
          font-size: 0.775rem;
          font-weight: 600;
          margin-top: 4px;
          display: block;
        }

        .health-status-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 12px;
        }

        .status-radio-card {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 14px;
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .status-radio-card:hover {
          border-color: var(--primary-500);
        }

        .status-radio-card.selected {
          border-color: var(--primary-600);
          background: var(--primary-50);
        }

        .st-name {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text-main);
          display: block;
        }

        .st-desc {
          font-size: 0.725rem;
          color: var(--text-muted);
          line-height: 1.3;
        }

        .hidden-file-input {
          display: none;
        }

        .upload-dropzone {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px dashed var(--border-dark);
          border-radius: var(--radius-md);
          padding: 24px;
          background: var(--bg-main);
          cursor: pointer;
          transition: var(--transition-fast);
          text-align: center;
        }

        .upload-dropzone:hover {
          border-color: var(--primary-500);
          background: var(--primary-50);
        }

        .upload-prompt {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .upload-icon {
          color: var(--primary-600);
        }

        .upload-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .upload-sub {
          font-size: 0.75rem;
          color: var(--text-light);
        }

        .photo-preview-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .preview-img {
          max-height: 180px;
          border-radius: var(--radius-md);
          object-fit: cover;
          box-shadow: var(--shadow-sm);
        }

        .change-photo-text {
          font-size: 0.75rem;
          color: var(--primary-700);
          font-weight: 700;
        }

        .validation-alert-box {
          background: #fef2f2;
          border: 1px solid #fca5a5;
          color: #991b1b;
          display: flex;
          gap: 12px;
          padding: 16px;
        }

        .alert-err-icon {
          color: #dc2626;
          flex-shrink: 0;
        }

        .validation-alert-box ul {
          margin-top: 6px;
          padding-left: 18px;
          font-size: 0.85rem;
        }

        .form-actions-bar {
          display: flex;
          justify-content: flex-end;
          gap: 14px;
          padding-top: 10px;
        }

        .save-tree-btn {
          min-width: 160px;
        }

        .success-banner-card {
          max-width: 600px;
          margin: 40px auto;
          text-align: center;
          padding: 40px 24px;
        }

        .success-icon-box {
          color: #22c55e;
          margin-bottom: 16px;
        }

        .success-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin-top: 24px;
          flex-wrap: wrap;
        }
      `}</style>
    </div>
  );
}
