import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import HealthBadge from '../components/HealthBadge';
import PlantationBadge from '../components/PlantationBadge';
import { 
  Search, 
  Filter, 
  PlusCircle, 
  LayoutGrid, 
  List, 
  TreePine, 
  Eye, 
  Edit, 
  Trash2, 
  Calendar, 
  Ruler, 
  MapPin,
  SlidersHorizontal,
  ArrowUpDown
} from 'lucide-react';

export default function TreesPage() {
  const { filteredTrees, plantations, selectedPlantationTypes, deleteTree } = usePlantation();
  const [searchParams] = useSearchParams();

  // URL Query Parameters fallback
  const initialSearch = searchParams.get('search') || '';
  const initialPlantation = searchParams.get('plantation') || 'ALL';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [plantationFilter, setPlantationFilter] = useState(initialPlantation);
  const [healthFilter, setHealthFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [sortBy, setSortBy] = useState('tagId'); // 'tagId' | 'date' | 'health'

  // Filter & Sort Logic
  const processedTrees = useMemo(() => {
    return filteredTrees
      .filter((tree) => {
        // Search query
        const query = searchQuery.toLowerCase().trim();
        const matchesQuery = !query || 
          tree.tagId.toLowerCase().includes(query) ||
          tree.variety.toLowerCase().includes(query) ||
          tree.plantationName.toLowerCase().includes(query) ||
          (tree.notes && tree.notes.toLowerCase().includes(query));

        // Plantation filter
        const matchesPlantation = plantationFilter === 'ALL' || tree.plantationId === plantationFilter;

        // Health filter
        const matchesHealth = healthFilter === 'ALL' || tree.healthStatus === healthFilter;

        // Plantation Type filter
        const matchesType = typeFilter === 'ALL' || tree.plantationType === typeFilter;

        return matchesQuery && matchesPlantation && matchesHealth && matchesType;
      })
      .sort((a, b) => {
        if (sortBy === 'tagId') return a.tagId.localeCompare(b.tagId);
        if (sortBy === 'date') return new Date(b.plantedDate) - new Date(a.plantedDate);
        if (sortBy === 'health') return a.healthStatus.localeCompare(b.healthStatus);
        return 0;
      });
  }, [filteredTrees, searchQuery, plantationFilter, healthFilter, typeFilter, sortBy]);

  return (
    <div className="page-body animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Tree Registry</h1>
          <p className="page-subtitle">Track, inspect, and manage individual trees across all your plantations.</p>
        </div>

        <Link to="/add-tree" className="btn btn-primary">
          <PlusCircle size={18} />
          <span>Register New Tree</span>
        </Link>
      </div>

      {/* Control Bar: Search & Filters */}
      <div className="card control-bar-card">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by Tag ID (e.g. PO-001), variety, or block..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input search-input-ctrl"
          />
        </div>

        <div className="filters-group">
          {/* Plantation Filter */}
          <select
            value={plantationFilter}
            onChange={(e) => setPlantationFilter(e.target.value)}
            className="form-select filter-select"
          >
            <option value="ALL">All Plantation Plots</option>
            {plantations.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.type})</option>
            ))}
          </select>

          {/* Health Status Filter */}
          <select
            value={healthFilter}
            onChange={(e) => setHealthFilter(e.target.value)}
            className="form-select filter-select"
          >
            <option value="ALL">All Health Statuses</option>
            <option value="Healthy">Healthy</option>
            <option value="Harvest Ready">Harvest Ready</option>
            <option value="Needs Care">Needs Care</option>
            <option value="Diseased">Diseased</option>
          </select>

          {/* Crop Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="form-select filter-select"
          >
            <option value="ALL">All Crop Types</option>
            {selectedPlantationTypes.map(tName => (
              <option key={tName} value={tName}>{tName}</option>
            ))}
          </select>

          {/* View Toggle */}
          <div className="view-toggle-buttons">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              title="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              title="Table View"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Results Summary Bar */}
      <div className="results-summary-bar">
        <span className="results-count">
          Showing <strong>{processedTrees.length}</strong> of {filteredTrees.length} total trees
        </span>

        <div className="sort-box">
          <ArrowUpDown size={14} />
          <span>Sort by:</span>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="tagId">Tag ID</option>
            <option value="date">Planted Date</option>
            <option value="health">Health Status</option>
          </select>
        </div>
      </div>

      {/* Content Rendering */}
      {processedTrees.length === 0 ? (
        <div className="empty-state-card card">
          <TreePine size={48} className="empty-icon" />
          <h3>No Trees Found</h3>
          <p>No tree records matched your search parameters.</p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setPlantationFilter('ALL');
              setHealthFilter('ALL');
              setTypeFilter('ALL');
            }}
            className="btn btn-secondary btn-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="trees-grid">
          {processedTrees.map((tree) => (
            <div key={tree.id} className="card tree-card">
              <div className="tree-card-header">
                <div className="tag-box">
                  <span className="tag-label">TAG ID</span>
                  <h3 className="tag-id">{tree.tagId}</h3>
                </div>
                <HealthBadge status={tree.healthStatus} />
              </div>

              <div className="tree-card-meta">
                <div className="meta-row">
                  <PlantationBadge type={tree.plantationType} />
                  <span className="variety-chip">{tree.variety}</span>
                </div>
                <span className="plantation-name-lbl">{tree.plantationName}</span>
              </div>

              <div className="tree-card-body-stats">
                <div className="stat-col">
                  <span className="s-lbl">Planted Date</span>
                  <span className="s-val">{tree.plantedDate}</span>
                </div>

                <div className="stat-col">
                  <span className="s-lbl">Growth Stage</span>
                  <span className="s-val">{tree.growthStage || 'Productive'}</span>
                </div>

                <div className="stat-col">
                  <span className="s-lbl">Height / Canopy</span>
                  <span className="s-val">{tree.heightMeters || '3.5'}m / {tree.canopyDiameterMeters || '4.0'}m</span>
                </div>
              </div>

              {tree.notes && (
                <p className="tree-card-notes">"{tree.notes}"</p>
              )}

              <div className="tree-card-actions">
                <Link to={`/trees/${tree.id}`} className="btn btn-outline-primary btn-sm flex-1">
                  <Eye size={15} />
                  <span>View Details</span>
                </Link>

                <Link to={`/trees/${tree.id}/edit`} className="btn btn-secondary btn-sm" title="Edit Tree">
                  <Edit size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete tree #${tree.tagId}?`)) {
                      deleteTree(tree.id);
                    }
                  }}
                  className="btn btn-secondary btn-sm delete-btn"
                  title="Delete Tree"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="card table-wrapper-card">
          <table className="trees-table">
            <thead>
              <tr>
                <th>Tag ID</th>
                <th>Plantation Plot</th>
                <th>Crop Type</th>
                <th>Variety</th>
                <th>Health Status</th>
                <th>Planted Date</th>
                <th>Growth Stage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {processedTrees.map((tree) => (
                <tr key={tree.id}>
                  <td className="font-bold">{tree.tagId}</td>
                  <td>{tree.plantationName}</td>
                  <td><PlantationBadge type={tree.plantationType} /></td>
                  <td>{tree.variety}</td>
                  <td><HealthBadge status={tree.healthStatus} /></td>
                  <td>{tree.plantedDate}</td>
                  <td>{tree.growthStage}</td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/trees/${tree.id}`} className="action-link" title="View Details">
                        <Eye size={16} />
                      </Link>
                      <Link to={`/trees/${tree.id}/edit`} className="action-link" title="Edit Tree">
                        <Edit size={16} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete tree #${tree.tagId}?`)) {
                            deleteTree(tree.id);
                          }
                        }}
                        className="action-btn-danger"
                        title="Delete Tree"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <style>{`
        .control-bar-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 20px;
        }

        .search-box {
          position: relative;
          flex: 1;
          min-width: 260px;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }

        .search-input-ctrl {
          padding-left: 40px;
        }

        .filters-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .filter-select {
          width: auto;
          min-width: 150px;
          padding: 8px 12px;
          font-size: 0.85rem;
        }

        .view-toggle-buttons {
          display: flex;
          background: var(--bg-main);
          padding: 3px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .toggle-btn {
          padding: 6px 10px;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .toggle-btn.active {
          background: #ffffff;
          color: var(--primary-700);
          box-shadow: var(--shadow-sm);
        }

        .results-summary-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 18px;
        }

        .sort-box {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .sort-select {
          border: none;
          background: transparent;
          font-weight: 700;
          color: var(--primary-800);
          cursor: pointer;
          font-size: 0.85rem;
          outline: none;
        }

        .trees-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }

        .tree-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .tree-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .tag-label {
          font-size: 0.675rem;
          font-weight: 800;
          color: var(--text-light);
          letter-spacing: 0.05em;
          display: block;
        }

        .tag-id {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--primary-900);
        }

        .tree-card-meta {
          margin-bottom: 14px;
        }

        .meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 4px;
        }

        .variety-chip {
          font-size: 0.775rem;
          font-weight: 600;
          background: var(--bg-main);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
        }

        .plantation-name-lbl {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .tree-card-body-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          background: var(--bg-main);
          padding: 10px;
          border-radius: var(--radius-md);
          margin-bottom: 14px;
        }

        .stat-col {
          display: flex;
          flex-direction: column;
        }

        .s-lbl {
          font-size: 0.675rem;
          color: var(--text-light);
        }

        .s-val {
          font-size: 0.775rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .tree-card-notes {
          font-size: 0.825rem;
          color: var(--text-muted);
          font-style: italic;
          margin-bottom: 16px;
        }

        .tree-card-actions {
          display: flex;
          gap: 8px;
        }

        .table-wrapper-card {
          padding: 0;
          overflow-x: auto;
        }

        .trees-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.875rem;
        }

        .trees-table th {
          background: var(--bg-main);
          padding: 12px 16px;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          border-bottom: 1px solid var(--border-color);
        }

        .trees-table td {
          padding: 14px 16px;
          border-bottom: 1px solid var(--border-color);
          vertical-align: middle;
        }

        .trees-table tr:hover {
          background: var(--bg-surface-hover);
        }

        .font-bold {
          font-weight: 800;
          color: var(--primary-900);
        }

        .table-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .action-link {
          color: var(--primary-600);
          padding: 4px;
          border-radius: var(--radius-sm);
        }

        .action-link:hover {
          background: var(--primary-50);
        }

        .action-btn-danger {
          color: #ef4444;
          padding: 4px;
          border-radius: var(--radius-sm);
        }

        .action-btn-danger:hover {
          background: #fee2e2;
        }
      `}</style>
    </div>
  );
}
