import React from 'react';
import { NavLink } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import { 
  LayoutDashboard, 
  Trees, 
  TreePine, 
  PlusSquare, 
  Settings2, 
  LogIn, 
  Layers,
  Sparkles,
  ChevronRight,
  Home
} from 'lucide-react';

export default function Sidebar({ isOpen, onCloseMobile }) {
  const { selectedPlantationTypes, plantationTypes } = usePlantation();

  const navItems = [
    { label: 'Landing Page', path: '/', icon: <Home size={20} /> },
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Plantations', path: '/plantations', icon: <Layers size={20} /> },
    { label: 'Trees', path: '/trees', icon: <TreePine size={20} /> },
    { label: 'Add Tree', path: '/add-tree', icon: <PlusSquare size={20} /> },
    { label: 'Plantation Types', path: '/welcome', icon: <Settings2 size={20} />, badge: 'Setup' },
    { label: 'Account / Login', path: '/login', icon: <LogIn size={20} /> }
  ];

  return (
    <>
      {/* Overlay for mobile drawer */}
      {isOpen && <div className="sidebar-overlay" onClick={onCloseMobile} />}

      <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
        <nav className="sidebar-nav">
          <div className="nav-section-title">Main Menu</div>

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Selected Plantations Active Card */}
        <div className="sidebar-footer-card">
          <div className="footer-card-header">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Active Managed Types</span>
          </div>

          <div className="managed-types-grid">
            {selectedPlantationTypes.map((typeName) => {
              const matched = plantationTypes.find(t => t.name === typeName);
              return (
                <span key={typeName} className="type-chip">
                  <span>{matched ? matched.icon : '🌿'}</span>
                  <span>{typeName}</span>
                </span>
              );
            })}
          </div>

          <NavLink to="/welcome" className="manage-types-btn" onClick={onCloseMobile}>
            <span>Manage Selection</span>
            <ChevronRight size={14} />
          </NavLink>
        </div>

        <style>{`
          .sidebar-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(15, 23, 42, 0.4);
            z-index: 940;
          }

          .sidebar-container {
            width: 250px;
            background: #ffffff;
            border-right: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 20px 14px;
            transition: transform 0.3s ease;
            z-index: 950;
            min-height: calc(100vh - 70px);
          }

          .nav-section-title {
            font-size: 0.725rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-light);
            margin: 8px 12px 12px;
          }

          .sidebar-nav {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .nav-link {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px;
            border-radius: var(--radius-md);
            color: var(--text-muted);
            font-weight: 600;
            font-size: 0.925rem;
            transition: var(--transition-fast);
          }

          .nav-link:hover {
            background: var(--bg-surface-hover);
            color: var(--primary-900);
          }

          .nav-link.active {
            background: linear-gradient(135deg, var(--primary-50), var(--primary-100));
            color: var(--primary-800);
            border: 1px solid var(--primary-200);
          }

          .nav-link.active .nav-icon {
            color: var(--primary-600);
          }

          .nav-badge {
            margin-left: auto;
            background: var(--primary-600);
            color: #ffffff;
            font-size: 0.675rem;
            font-weight: 700;
            padding: 2px 7px;
            border-radius: var(--radius-full);
            text-transform: uppercase;
          }

          .sidebar-footer-card {
            background: linear-gradient(135deg, var(--primary-900), #065f46);
            border-radius: var(--radius-md);
            padding: 14px;
            color: #ffffff;
            margin-top: 24px;
          }

          .footer-card-header {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: var(--primary-200);
            margin-bottom: 10px;
          }

          .sparkle-icon {
            color: var(--accent-gold);
          }

          .managed-types-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-bottom: 12px;
          }

          .type-chip {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(4px);
            padding: 3px 8px;
            border-radius: var(--radius-sm);
            font-size: 0.75rem;
            font-weight: 600;
          }

          .manage-types-btn {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(255, 255, 255, 0.2);
            color: #ffffff;
            padding: 6px 10px;
            border-radius: var(--radius-sm);
            font-size: 0.775rem;
            font-weight: 600;
            transition: var(--transition-fast);
          }

          .manage-types-btn:hover {
            background: rgba(255, 255, 255, 0.3);
          }

          @media (max-width: 768px) {
            .sidebar-overlay {
              display: block;
            }

            .sidebar-container {
              position: fixed;
              top: 70px;
              left: 0;
              bottom: 0;
              height: calc(100vh - 70px);
              transform: translateX(-100%);
              box-shadow: var(--shadow-lg);
            }

            .sidebar-container.open {
              transform: translateX(0);
            }
          }
        `}</style>
      </aside>
    </>
  );
}
