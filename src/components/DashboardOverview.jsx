import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePlantation } from '../context/PlantationContext';
import HealthBadge from './HealthBadge';
import PlantationBadge from './PlantationBadge';
import { 
  TreePine, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  Clock, 
  Layers, 
  PlusCircle, 
  ArrowRight, 
  ChevronRight, 
  Calendar, 
  Activity, 
  Sparkles
} from 'lucide-react';
import './DashboardOverview.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * DashboardOverview Component
 * Renders the actual live Green Track operations dashboard.
 * - Real live data from PlantationContext
 * - Real active metrics, crop breakdowns, recent health logs
 * - Smooth upward stagger reveal triggered when hero video completes
 */
export default function DashboardOverview({ isLandingSection = false }) {
  const { 
    filteredTrees, 
    filteredPlantations, 
    selectedPlantationTypes, 
    plantationTypes 
  } = usePlantation();

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const frameRef = useRef(null);

  // Dynamic live metric calculations
  const totalPlantations = filteredPlantations.length;
  const totalTrees = filteredTrees.length;
  const healthyTrees = filteredTrees.filter(t => t.healthStatus === 'Healthy').length;
  const attentionTrees = filteredTrees.filter(t => t.healthStatus === 'Needs Care').length;
  const criticalTrees = filteredTrees.filter(t => t.healthStatus === 'Diseased').length;

  // Inspections Due (> 5 days ago or needing care/diseased)
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
  const inspectionsDue = filteredTrees.filter(t => {
    if (!t.lastInspected) return true;
    const inspDate = new Date(t.lastInspected);
    return inspDate < fiveDaysAgo || t.healthStatus === 'Needs Care' || t.healthStatus === 'Diseased';
  }).length;

  // Plantation crop type breakdown counts
  const plantationCropCounts = selectedPlantationTypes.map(typeName => {
    const matchedType = plantationTypes.find(t => t.name === typeName);
    const count = filteredTrees.filter(t => t.plantationType === typeName).length;
    const plotsCount = filteredPlantations.filter(p => p.type === typeName).length;
    return {
      name: typeName,
      icon: matchedType?.icon || '🌳',
      count,
      plotsCount
    };
  });

  // Recent 5 health inspection logs
  const recentLogs = filteredTrees.flatMap(t => 
    (t.healthLogs || []).map(hl => ({
      ...hl,
      treeTagId: t.tagId,
      treeId: t.id,
      plantationName: t.plantationName,
      plantationType: t.plantationType
    }))
  ).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  useEffect(() => {
    if (!isLandingSection || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Smooth upward reveal animation when hero section finishes
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(frameRef.current,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isLandingSection]);

  const dashboardContent = (
    <div className="dashboard-live-frame" ref={frameRef}>
      {/* Quick Navigation Control Bar */}
      <div className="dash-quick-nav">
        <div className="dash-nav-left">
          <div className="dash-status-dot" />
          <span className="dash-nav-label">Live Plantation Telemetry Active</span>
        </div>

        <div className="dash-nav-shortcuts-group">
          <Link to="/plantations" className="dash-shortcut-link">
            <Layers size={15} />
            <span>Plantations ({totalPlantations})</span>
          </Link>
          <Link to="/trees" className="dash-shortcut-link">
            <TreePine size={15} />
            <span>Tree Registry ({totalTrees})</span>
          </Link>
          <Link to="/add-tree" className="dash-shortcut-link primary-action">
            <PlusCircle size={15} />
            <span>Register New Tree</span>
          </Link>
        </div>
      </div>

      {/* Primary 6 Metrics Grid */}
      <div className="dash-metrics-grid">
        {/* Total Plantations */}
        <div className="dash-metric-card">
          <div className="dash-metric-icon primary">
            <Layers size={22} />
          </div>
          <div className="dash-metric-info">
            <span className="dash-metric-label">Total Plantations</span>
            <div className="dash-metric-value-row">
              <span className="dash-metric-value">{totalPlantations}</span>
              <span className="dash-metric-sub">Plots</span>
            </div>
          </div>
        </div>

        {/* Total Trees */}
        <div className="dash-metric-card">
          <div className="dash-metric-icon info">
            <TreePine size={22} />
          </div>
          <div className="dash-metric-info">
            <span className="dash-metric-label">Total Trees</span>
            <div className="dash-metric-value-row">
              <span className="dash-metric-value">{totalTrees}</span>
              <span className="dash-metric-sub">Tracked</span>
            </div>
          </div>
        </div>

        {/* Healthy Trees */}
        <div className="dash-metric-card">
          <div className="dash-metric-icon success">
            <CheckCircle2 size={22} />
          </div>
          <div className="dash-metric-info">
            <span className="dash-metric-label">Healthy Trees</span>
            <div className="dash-metric-value-row">
              <span className="dash-metric-value">{healthyTrees}</span>
              <span className="dash-metric-badge">
                {totalTrees > 0 ? Math.round((healthyTrees / totalTrees) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Needs Care */}
        <div className="dash-metric-card">
          <div className="dash-metric-icon warning">
            <AlertTriangle size={22} />
          </div>
          <div className="dash-metric-info">
            <span className="dash-metric-label">Needs Care</span>
            <div className="dash-metric-value-row">
              <span className="dash-metric-value">{attentionTrees}</span>
              <span className="dash-metric-sub">Attention</span>
            </div>
          </div>
        </div>

        {/* Diseased Trees */}
        <div className="dash-metric-card">
          <div className="dash-metric-icon danger">
            <AlertCircle size={22} />
          </div>
          <div className="dash-metric-info">
            <span className="dash-metric-label">Diseased Trees</span>
            <div className="dash-metric-value-row">
              <span className="dash-metric-value">{criticalTrees}</span>
              <span className="dash-metric-sub">Critical</span>
            </div>
          </div>
        </div>

        {/* Inspections Due */}
        <div className="dash-metric-card">
          <div className="dash-metric-icon purple">
            <Clock size={22} />
          </div>
          <div className="dash-metric-info">
            <span className="dash-metric-label">Inspections Due</span>
            <div className="dash-metric-value-row">
              <span className="dash-metric-value">{inspectionsDue}</span>
              <span className="dash-metric-sub">Pending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Plantation Breakdown by Crop */}
      <div className="dash-sub-section">
        <div className="dash-section-header-row">
          <h3 className="dash-section-heading">Plantation Crop Breakdown</h3>
          <Link to="/plantations" className="dash-link-arrow">
            <span>View All Plots</span>
            <ChevronRight size={15} />
          </Link>
        </div>

        <div className="dash-crop-cards-grid">
          {plantationCropCounts.map((crop) => (
            <div key={crop.name} className="dash-crop-card">
              <div className="dash-crop-top">
                <span className="dash-crop-icon-bubble">{crop.icon}</span>
                <span className="dash-crop-plots-chip">{crop.plotsCount} Plots</span>
              </div>
              <h4 className="dash-crop-name">{crop.name}</h4>
              <div className="dash-crop-counter">
                <span className="dash-crop-num">{crop.count}</span>
                <span className="dash-crop-label">Registered Trees</span>
              </div>
              <Link to={`/trees?search=${encodeURIComponent(crop.name)}`} className="dash-crop-btn">
                <span>Inspect Trees</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Field Inspection Logs */}
      <div className="dash-activity-panel">
        <div className="dash-activity-header">
          <div className="dash-activity-title-wrap">
            <Activity size={20} style={{ color: '#059669' }} />
            <h3>Recent Field Health Inspections</h3>
          </div>
          <Link to="/trees" className="dash-shortcut-link">
            <span>Open Tree Registry</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="dash-activity-list">
          {recentLogs.length === 0 ? (
            <div className="dash-empty-state">No inspection records logged yet.</div>
          ) : (
            recentLogs.map((log) => (
              <div key={log.id} className="dash-activity-item">
                <div className="dash-activity-date">
                  <Calendar size={13} />
                  <span>{log.date}</span>
                </div>

                <div className="dash-activity-body">
                  <div className="dash-activity-top-row">
                    <Link to={`/trees/${log.treeId}`} className="dash-tree-tag-link">
                      Tree #{log.treeTagId}
                    </Link>
                    <PlantationBadge type={log.plantationType} />
                    <HealthBadge status={log.status} />
                  </div>
                  <p className="dash-activity-obs">"{log.observation}"</p>
                  <span className="dash-activity-meta">
                    Inspector: {log.inspector} • Action Taken: {log.action}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  if (!isLandingSection) {
    return dashboardContent;
  }

  return (
    <section id="dashboard-showcase" className="dashboard-showcase-section" ref={sectionRef}>
      {/* Introduction Header as requested */}
      <div className="dashboard-intro-header" ref={headerRef}>
        <div className="dashboard-intro-pill">
          <Sparkles size={14} />
          <span>Smart Plantation Management</span>
        </div>
        <h2 className="dashboard-intro-title">
          Your Plantation. <span className="highlight-gradient">Under Complete Control.</span>
        </h2>
        <p className="dashboard-intro-subtitle">
          Monitor every tree, track plantation health and manage your agricultural operations from one intelligent dashboard.
        </p>
      </div>

      {/* Live Dashboard Frame */}
      {dashboardContent}
    </section>
  );
}
