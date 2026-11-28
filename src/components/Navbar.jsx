import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import { 
  Sprout, 
  Search, 
  PlusCircle, 
  Filter, 
  User, 
  Menu, 
  X, 
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

export default function Navbar({ onToggleSidebar }) {
  const { selectedPlantationTypes, plantationTypes, user } = usePlantation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/trees?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="navbar-container">
      <div className="navbar-left">
        <button 
          className="mobile-menu-btn" 
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={22} />
        </button>

        <Link to="/dashboard" className="navbar-brand">
          <img src="/brand-tree-icon.png" alt="GreenTrack Logo" className="brand-logo-img" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          <div className="brand-text">
            <span className="brand-title">GreenTrack</span>
            <span className="brand-subtitle">Plantation & Tree Ops</span>
          </div>
        </Link>
      </div>

      <div className="navbar-center">
        <form onSubmit={handleSearchSubmit} className="search-form">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search trees by Tag ID, plantation, or variety..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </form>

        {/* Plantation selection pill toggle */}
        <div className="active-plantations-chip">
          <div 
            className="chip-button"
            onClick={() => setShowTypeDropdown(!showTypeDropdown)}
            title="Active Plantation Types"
          >
            <Filter size={14} className="chip-icon" />
            <span className="chip-label">
              {selectedPlantationTypes.length === 0 ? 'All Plantations' : 
               selectedPlantationTypes.length === 1 ? selectedPlantationTypes[0] :
               `${selectedPlantationTypes.length} Types Active`}
            </span>
            <ChevronDown size={14} />
          </div>

          {showTypeDropdown && (
            <div className="type-dropdown-menu">
              <div className="dropdown-header">
                <span>Active Plantation Types</span>
                <Link 
                  to="/welcome" 
                  onClick={() => setShowTypeDropdown(false)}
                  className="dropdown-edit-link"
                >
                  Change Selection
                </Link>
              </div>
              <div className="dropdown-list">
                {plantationTypes.map((type) => {
                  const isSelected = selectedPlantationTypes.includes(type.name);
                  return (
                    <div 
                      key={type.id} 
                      className={`dropdown-item ${isSelected ? 'active' : 'inactive'}`}
                    >
                      <span className="item-icon">{type.icon}</span>
                      <span className="item-name">{type.name}</span>
                      {isSelected && <span className="active-dot">●</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="navbar-right">
        <Link to="/add-tree" className="btn btn-primary btn-sm add-tree-btn">
          <PlusCircle size={16} />
          <span>Add Tree</span>
        </Link>

        <Link to="/login" className="user-profile-badge" title="User Profile">
          <div className="avatar">{user?.avatar || '👨‍🌾'}</div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'Farmer Joe'}</span>
            <span className="user-role">Manager</span>
          </div>
        </Link>
      </div>

      <style>{`
        .navbar-container {
          height: 70px;
          background: #ffffff;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          position: sticky;
          top: 0;
          z-index: 900;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .mobile-menu-btn {
          display: none;
          padding: 8px;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
        }

        .mobile-menu-btn:hover {
          background: var(--bg-surface-hover);
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-emerald);
        }

        .brand-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--primary-900);
          display: block;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .brand-subtitle {
          font-size: 0.725rem;
          font-weight: 600;
          color: var(--primary-600);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .navbar-center {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 1;
          max-width: 620px;
          margin: 0 24px;
        }

        .search-form {
          position: relative;
          flex: 1;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }

        .search-input {
          width: 100%;
          padding: 8px 12px 8px 36px;
          font-size: 0.875rem;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          background: var(--bg-main);
          outline: none;
          transition: var(--transition-fast);
        }

        .search-input:focus {
          background: #ffffff;
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.12);
        }

        .active-plantations-chip {
          position: relative;
        }

        .chip-button {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
          color: var(--primary-800);
          font-size: 0.825rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-fast);
          white-space: nowrap;
        }

        .chip-button:hover {
          background: var(--primary-100);
        }

        .chip-icon {
          color: var(--primary-600);
        }

        .type-dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 260px;
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 12px;
          z-index: 1000;
          animation: modalSlideUp 0.15s ease-out;
        }

        .dropdown-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.775rem;
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: 8px;
          padding-bottom: 6px;
          border-bottom: 1px solid var(--border-color);
        }

        .dropdown-edit-link {
          color: var(--primary-600);
          font-size: 0.775rem;
        }

        .dropdown-edit-link:hover {
          text-decoration: underline;
        }

        .dropdown-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 8px;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 500;
        }

        .dropdown-item.active {
          background: var(--primary-50);
          color: var(--primary-900);
          font-weight: 600;
        }

        .dropdown-item.inactive {
          opacity: 0.5;
        }

        .active-dot {
          margin-left: auto;
          color: var(--primary-600);
          font-size: 0.75rem;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .user-profile-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          transition: var(--transition-fast);
        }

        .user-profile-badge:hover {
          background: var(--bg-surface-hover);
        }

        .avatar {
          font-size: 1.25rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .user-name {
          font-size: 0.825rem;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1.1;
        }

        .user-role {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .active-plantations-chip {
            display: none;
          }
          .user-info {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex;
          }
          .search-form {
            display: none;
          }
          .navbar-container {
            padding: 0 16px;
          }
          .add-tree-btn span {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
