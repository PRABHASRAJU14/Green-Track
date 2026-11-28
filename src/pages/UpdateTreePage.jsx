import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import PlantationBadge from '../components/PlantationBadge';
import { ArrowLeft, Save, TreePine, Tag, Calendar, FileText, CheckCircle2, Lock } from 'lucide-react';

export default function UpdateTreePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trees, plantations, updateTree } = usePlantation();

  const tree = trees.find(t => t.id === id);

  // Form states initialized from tree
  const [tagId, setTagId] = useState('');
  const [plantationId, setPlantationId] = useState('');
  const [variety, setVariety] = useState('');
  const [plantedDate, setPlantedDate] = useState('');
  const [growthStage, setGrowthStage] = useState('');
  const [healthStatus, setHealthStatus] = useState('');
  const [heightMeters, setHeightMeters] = useState('');
  const [canopyDiameterMeters, setCanopyDiameterMeters] = useState('');
  const [soilPh, setSoilPh] = useState('');
  const [blockNumber, setBlockNumber] = useState('');
  const [rowNumber, setRowNumber] = useState('');
  const [positionInRow, setPositionInRow] = useState('');
  const [notes, setNotes] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (tree) {
      setTagId(tree.tagId || '');
      setPlantationId(tree.plantationId || '');
      setVariety(tree.variety || '');
      setPlantedDate(tree.plantedDate || '');
      setGrowthStage(tree.growthStage || 'Productive');
      setHealthStatus(tree.healthStatus || 'Healthy');
      setHeightMeters(tree.heightMeters || '');
      setCanopyDiameterMeters(tree.canopyDiameterMeters || '');
      setSoilPh(tree.soilPh || '');
      setBlockNumber(tree.blockNumber || '');
      setRowNumber(tree.rowNumber || '');
      setPositionInRow(tree.positionInRow || '');
      setNotes(tree.notes || '');
    }
  }, [tree]);

  if (!tree) {
    return (
      <div className="page-body animate-fade-in">
        <div className="card empty-state-card">
          <TreePine size={48} className="empty-icon" />
          <h2>Tree Record Not Found</h2>
          <Link to="/trees" className="btn btn-primary">Return to Tree Registry</Link>
        </div>
      </div>
    );
  }

  const handleUpdate = (e) => {
    e.preventDefault();

    const selectedPlantationObj = plantations.find(p => p.id === plantationId);

    // Tree ID remains unchanged (t.tagId in context)
    updateTree(tree.id, {
      plantationId,
      plantationName: selectedPlantationObj?.name || tree.plantationName,
      plantationType: selectedPlantationObj?.type || tree.plantationType,
      variety: variety.trim(),
      plantedDate,
      growthStage,
      healthStatus,
      heightMeters: parseFloat(heightMeters) || tree.heightMeters,
      canopyDiameterMeters: parseFloat(canopyDiameterMeters) || tree.canopyDiameterMeters,
      soilPh: parseFloat(soilPh) || tree.soilPh,
      blockNumber,
      rowNumber: parseInt(rowNumber) || tree.rowNumber,
      positionInRow: parseInt(positionInRow) || tree.positionInRow,
      notes
    });

    setSavedSuccess(true);
    setTimeout(() => {
      navigate(`/trees/${tree.id}`);
    }, 900);
  };

  return (
    <div className="page-body animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="header-with-back">
          <Link to={`/trees/${tree.id}`} className="back-link">
            <ArrowLeft size={18} />
            <span>Back to Tree #{tree.tagId} Profile</span>
          </Link>
          <h1 className="page-title">Update Tree #{tree.tagId}</h1>
          <p className="page-subtitle">Modify parameters, growth height, and health status. Tree ID remains unchanged.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="card alert-success-card">
          <CheckCircle2 size={20} />
          <span>Tree details updated successfully! Appended to monthly inspection history. Redirecting...</span>
        </div>
      )}

      <form onSubmit={handleUpdate} className="add-tree-form-container">
        <div className="card form-section-card">
          <div className="section-title-box">
            <Tag size={20} className="section-icon" />
            <div>
              <h3>Identification & Plantation</h3>
              <p className="section-desc">Tree ID is locked and permanent.</p>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Tree ID (Locked)</label>
              <div className="readonly-id-box">
                <Lock size={15} className="lock-ic" />
                <span className="font-bold highlight-id">{tree.tagId}</span>
              </div>
              <small className="form-hint">Tree ID remains unchanged across all updates.</small>
            </div>

            <div className="form-group">
              <label className="form-label">Plantation Plot</label>
              <select
                value={plantationId}
                onChange={(e) => setPlantationId(e.target.value)}
                className="form-select"
              >
                {plantations.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.type})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Cultivar / Variety</label>
              <input
                type="text"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                className="form-input"
              />
            </div>
          </div>
        </div>

        <div className="card form-section-card">
          <div className="section-title-box">
            <Calendar size={20} className="section-icon" />
            <div>
              <h3>Growth & Metrics</h3>
              <p className="section-desc">Update growth stage, height, and location grid.</p>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Planted Date</label>
              <input
                type="date"
                value={plantedDate}
                onChange={(e) => setPlantedDate(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Growth Stage</label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="form-select"
              >
                <option value="Seedling / Young">Seedling / Young</option>
                <option value="Vegetative">Vegetative</option>
                <option value="Productive">Productive</option>
                <option value="Mature Productive">Mature Productive</option>
                <option value="Aging / Declining">Aging / Declining</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Height (m)</label>
              <input
                type="number"
                step="0.1"
                value={heightMeters}
                onChange={(e) => setHeightMeters(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Canopy Diameter (m)</label>
              <input
                type="number"
                step="0.1"
                value={canopyDiameterMeters}
                onChange={(e) => setCanopyDiameterMeters(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Soil pH</label>
              <input
                type="number"
                step="0.1"
                value={soilPh}
                onChange={(e) => setSoilPh(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Block Number</label>
              <input
                type="text"
                value={blockNumber}
                onChange={(e) => setBlockNumber(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Row Number</label>
              <input
                type="number"
                value={rowNumber}
                onChange={(e) => setRowNumber(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Position in Row</label>
              <input
                type="number"
                value={positionInRow}
                onChange={(e) => setPositionInRow(e.target.value)}
                className="form-input"
              />
            </div>
          </div>
        </div>

        <div className="card form-section-card">
          <div className="section-title-box">
            <FileText size={20} className="section-icon" />
            <div>
              <h3>Health Assessment & Notes</h3>
              <p className="section-desc">Update health status and observations. Previous records are preserved.</p>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Current Health Status</label>
            <select
              value={healthStatus}
              onChange={(e) => setHealthStatus(e.target.value)}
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
            <label className="form-label">Field Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-textarea"
              placeholder="Record inspection observations or corrective actions taken..."
            />
          </div>
        </div>

        <div className="form-actions-bar">
          <Link to={`/trees/${tree.id}`} className="btn btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            <span>Save & Log Record</span>
          </button>
        </div>
      </form>

      <style>{`
        .alert-success-card {
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
          color: var(--primary-900);
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          font-weight: 700;
          margin-bottom: 24px;
        }

        .readonly-id-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--text-main);
        }

        .lock-ic {
          color: var(--text-muted);
        }

        .form-hint {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 4px;
          display: block;
        }
      `}</style>
    </div>
  );
}
