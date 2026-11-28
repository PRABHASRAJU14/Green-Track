import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePlantation } from '../context/PlantationContext';
import PlantationBadge from '../components/PlantationBadge';
import HealthBadge from '../components/HealthBadge';
import ScrollHero from '../components/ScrollHero';
import DashboardOverview from '../components/DashboardOverview';
import { 
  Sprout, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  TreePine, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  Activity, 
  CloudSun, 
  ChevronRight,
  Filter,
  Zap,
  Users,
  Award,
  BarChart3
} from 'lucide-react';

const CROP_IMAGES = {
  'Palm Oil': '/images/palm-oil.jpg',
  'Coconut': '/images/coconut.jpg',
  'Mango': '/images/mango.jpg',
  'Orange': '/images/orange.jpg',
  'Apple': '/images/apple.jpg',
  'Other': '/images/banana.jpg'
};

export default function LandingPage() {
  const { plantationTypes, selectedPlantationTypes, setSelectedPlantationTypes } = usePlantation();
  const navigate = useNavigate();

  // Interactive Demo Crop Selector State
  const [activeCropDemo, setActiveCropDemo] = useState('Palm Oil');
  const navbarRef = useRef(null);

  useEffect(() => {
    // Keep navbar COMPLETELY OFF THE VIDEO, show ONLY when dashboard enters
    const trigger = ScrollTrigger.create({
      trigger: '#dashboard-showcase',
      start: 'top 80px',
      onEnter: () => {
        navbarRef.current?.classList.add('navbar-visible');
      },
      onLeaveBack: () => {
        navbarRef.current?.classList.remove('navbar-visible');
      },
      onUpdate: (self) => {
        if (self.isActive || self.progress > 0) {
          navbarRef.current?.classList.add('navbar-visible');
        } else {
          navbarRef.current?.classList.remove('navbar-visible');
        }
      }
    });

    return () => trigger.kill();
  }, []);

  const demoTrees = {
    'Palm Oil': [
      { id: '1', tagId: 'PO-104', variety: 'Tenera (DxP)', health: 'Healthy', yield: '28.5 kg', plot: 'Green Valley Plot A' },
      { id: '2', tagId: 'PO-105', variety: 'Tenera (DxP)', health: 'Harvest Ready', yield: '32.0 kg', plot: 'Green Valley Plot A' }
    ],
    'Coconut': [
      { id: '3', tagId: 'CO-201', variety: 'Malayan Dwarf', health: 'Healthy', yield: '42.0 kg', plot: 'Coastal Breeze Strip 1' },
      { id: '4', tagId: 'CO-202', variety: 'West Coast Tall', health: 'Harvest Ready', yield: '45.0 kg', plot: 'Coastal Breeze Strip 1' }
    ],
    'Mango': [
      { id: '5', tagId: 'MG-301', variety: 'Alphonso', health: 'Healthy', yield: '52.0 kg', plot: 'Sunshine Hill Slope M' },
      { id: '6', tagId: 'MG-302', variety: 'Kensington Pride', health: 'Needs Care', yield: '38.0 kg', plot: 'Sunshine Hill Slope M' }
    ],
    'Orange': [
      { id: '7', tagId: 'OR-401', variety: 'Valencia Late', health: 'Healthy', yield: '34.0 kg', plot: 'Citrus Haven Row 1' },
      { id: '8', tagId: 'OR-402', variety: 'Washington Navel', health: 'Harvest Ready', yield: '36.5 kg', plot: 'Citrus Haven Row 1' }
    ],
    'Apple': [
      { id: '9', tagId: 'AP-501', variety: 'Honeycrisp', health: 'Harvest Ready', yield: '24.5 kg', plot: 'Alpine Ridge Trellis A' },
      { id: '10', tagId: 'AP-502', variety: 'Fuji', health: 'Healthy', yield: '26.0 kg', plot: 'Alpine Ridge Trellis B' }
    ],
    'Other': [
      { id: '11', tagId: 'OT-601', variety: 'Teak / General', health: 'Healthy', yield: '18.0 kg', plot: 'Custom Sector 1' }
    ]
  };

  const handleLaunchSelection = (cropName) => {
    setSelectedPlantationTypes([cropName]);
    navigate('/dashboard');
  };

  return (
    <div className="landing-page animate-fade-in">
      {/* Top Header Navbar - Kept strictly off the video, slides in only after video unpins into dashboard */}
      <header ref={navbarRef} className="landing-navbar">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand">
            <img src="/brand-tree-icon.png" alt="GreenTrack Tree Logo" className="landing-tree-brand-icon" />
            <div className="brand-titles">
              <span className="b-title">GreenTrack</span>
              <span className="b-sub">Smart Plantation Ops</span>
            </div>
          </Link>

          <nav className="landing-nav-links">
            <a href="#dashboard-showcase" className="nav-item-link">Overview</a>
            <a href="#crops" className="nav-item-link">Crop Types</a>
            <a href="#features" className="nav-item-link">Key Features</a>
            <a href="#demo" className="nav-item-link">Interactive Demo</a>
            <a href="#stats" className="nav-item-link">Impact</a>
          </nav>

          <div className="landing-nav-ctas">
            <Link to="/login" className="btn btn-secondary btn-sm">
              <span>Farmer Login</span>
            </Link>
            <Link to="/welcome" className="btn btn-primary btn-sm glowing-btn">
              <Sparkles size={14} />
              <span>Launch App</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Cinematic 4K Scroll-Driven Video Hero Section */}
      <ScrollHero onExploreClick={() => document.getElementById('dashboard-showcase')?.scrollIntoView({ behavior: 'smooth' })} />

      {/* 🚀 LIVE GREEN TRACK DASHBOARD (Revealed immediately after video hero unpins) */}
      <DashboardOverview isLandingSection={true} />

      {/* Plantation Types Showcase Section */}
      <section id="crops" className="crops-section">
        <div className="section-header-center">
          <span className="section-pill">🌴 Multi-Crop Support</span>
          <h2 className="section-title">Built for Diverse Agricultural Estates</h2>
          <p className="section-subtitle">
            Unlike single-crop tools, GreenTrack adapts its default varieties, inspection parameters, and harvest timelines to your selected plantation type.
          </p>
        </div>

        <div className="crops-grid-container">
          {plantationTypes.map((type) => {
            const cropImg = type.image || CROP_IMAGES[type.name] || '/images/palm-oil.jpg';
            return (
              <div key={type.id} className="crop-feature-card">
                <div className="crop-card-image-wrap">
                  <img src={cropImg} alt={type.name} className="crop-card-real-img" loading="lazy" />
                  <div className="crop-card-image-overlay">
                    <span className="crop-lifespan-pill">{type.avgLifespan}</span>
                  </div>
                </div>

                <div className="crop-card-content">
                  <h3 className="crop-card-title">{type.name}</h3>
                  <p className="crop-card-desc">{type.description}</p>

                  <div className="crop-card-meta-list">
                    <div className="meta-item">
                      <span className="m-lbl">Default Variety:</span>
                      <span className="m-val">{type.defaultVariety}</span>
                    </div>
                    <div className="meta-item">
                      <span className="m-lbl">Harvest Season:</span>
                      <span className="m-val">{type.harvestSeason}</span>
                    </div>
                    <div className="meta-item">
                      <span className="m-lbl">Ideal Soil:</span>
                      <span className="m-val">{type.idealSoil}</span>
                    </div>
                  </div>

                  <button 
                    type="button" 
                    onClick={() => handleLaunchSelection(type.name)} 
                    className="crop-action-link"
                  >
                    <span>Manage {type.name} Estate</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Live Demo Section */}
      <section id="demo" className="demo-section">
        <div className="section-header-center">
          <span className="section-pill">⚡ Interactive Preview</span>
          <h2 className="section-title">Try GreenTrack Dynamic Filtering</h2>
          <p className="section-subtitle">
            Click any plantation type below to see how tree records and health metrics adapt instantly!
          </p>
        </div>

        <div className="demo-widget-card">
          <div className="demo-crop-selector-tabs">
            {plantationTypes.map(type => (
              <button
                key={type.id}
                type="button"
                onClick={() => setActiveCropDemo(type.name)}
                className={`demo-tab-btn ${activeCropDemo === type.name ? 'active' : ''}`}
              >
                <span>{type.name}</span>
              </button>
            ))}
          </div>

          <div className="demo-preview-content">
            <div className="demo-hero-banner">
              <img 
                src={CROP_IMAGES[activeCropDemo] || '/images/palm-oil.jpg'} 
                alt={activeCropDemo} 
                className="demo-hero-banner-img" 
              />
              <div className="demo-hero-banner-glass">
                <div className="p-bar-left">
                  <PlantationBadge type={activeCropDemo} />
                  <span className="p-bar-title">Active Field Telemetry for <strong>{activeCropDemo} Estate</strong></span>
                </div>
                <button 
                  type="button" 
                  onClick={() => handleLaunchSelection(activeCropDemo)} 
                  className="btn btn-primary btn-sm glowing-btn"
                >
                  <span>Launch Estate Workspace</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="demo-tree-cards-grid">
              {(demoTrees[activeCropDemo] || demoTrees['Palm Oil']).map(t => (
                <div key={t.id} className="demo-tree-item-card">
                  <div className="d-card-top">
                    <span className="d-tag">TAG ID #{t.tagId}</span>
                    <HealthBadge status={t.health} />
                  </div>
                  <h4 className="d-variety">{t.variety}</h4>
                  <span className="d-plot"><TreePine size={13} /> {t.plot}</span>
                  <div className="d-yield-row">
                    <span>Est. Last Harvest:</span>
                    <span className="d-yield-val">{t.yield}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Platform Features Grid */}
      <section id="features" className="features-section">
        <div className="section-header-center">
          <span className="section-pill">🚀 Core Platform Capabilities</span>
          <h2 className="section-title">Everything You Need for Plantation Operations</h2>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-card-media">
              <img src="/images/drone-analytics.jpg" alt="Real-Time Tree Analytics" className="feature-card-img" loading="lazy" />
              <span className="feature-tag-badge">Aerial Telemetry</span>
            </div>
            <div className="feature-card-content">
              <h3>Real-Time Tree Analytics</h3>
              <p>Monitor individual tree growth stages, canopy diameter, and soil moisture levels across every block with precision aerial survey mapping.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-card-media">
              <img src="/images/tree-tagging.jpg" alt="Health & Disease Diagnostics" className="feature-card-img" loading="lazy" />
              <span className="feature-tag-badge">Smart QR Tagging</span>
            </div>
            <div className="feature-card-content">
              <h3>Health & Disease Diagnostics</h3>
              <p>Scan weatherproof tree trunk QR tags on-site. Maintain chronological inspection timelines and quarantine diseased trees rapidly.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-card-media">
              <img src="/images/harvest-yield.jpg" alt="Yield & Harvest Tracking" className="feature-card-img" loading="lazy" />
              <span className="feature-tag-badge">Yield Tracking</span>
            </div>
            <div className="feature-card-content">
              <h3>Yield & Harvest Tracking</h3>
              <p>Log harvest rounds in kilograms with quality tier grading (Grade A, B, C), harvester assignments, and batch traceability.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-card-media">
              <img src="/images/smart-sensor.jpg" alt="Farm Environment Advisory" className="feature-card-img" loading="lazy" />
              <span className="feature-tag-badge">IoT Sensor Grid</span>
            </div>
            <div className="feature-card-content">
              <h3>Farm Environment Advisory</h3>
              <p>Continuous ground sensors track soil moisture, ambient temperature, and humidity, dispatching automated agronomy recommendations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section id="stats" className="stats-banner-section">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-big-number">50,000+</span>
            <span className="stat-label-text">Trees Registered</span>
          </div>

          <div className="stat-item">
            <span className="stat-big-number">99.4%</span>
            <span className="stat-label-text">Health Record Accuracy</span>
          </div>

          <div className="stat-item">
            <span className="stat-big-number">6+</span>
            <span className="stat-label-text">Plantation Crop Types</span>
          </div>

          <div className="stat-item">
            <span className="stat-big-number">100%</span>
            <span className="stat-label-text">Offline Local Persistence</span>
          </div>
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section className="cta-final-section">
        <div className="cta-container-card">
          <div className="cta-icon-head">
            <Sprout size={48} />
          </div>
          <h2 className="cta-title">Ready to Elevate Your Plantation Operations?</h2>
          <p className="cta-subtitle">
            Select your plantation type and begin managing your trees with precision.
          </p>

          <div className="cta-buttons-row">
            <Link to="/welcome" className="btn btn-primary btn-lg glowing-btn">
              <span>Get Started Now — It's Free</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              <span>Sign In as Demo Manager</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-brand">
              <Sprout size={22} className="f-logo-icon" />
              <span>GreenTrack</span>
            </div>
            <p className="footer-copy">
              Smart Plantation & Tree Management System. Multi-crop ready.
            </p>
          </div>

          <div className="footer-links">
            <Link to="/welcome">Select Plantation</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/plantations">Plantations</Link>
            <Link to="/trees">Tree Registry</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>
      </footer>

      <style>{`
        .landing-page {
          background: #f8fafc;
          color: var(--text-main);
          min-height: 100vh;
        }

        .landing-navbar {
          height: 72px;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-color);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
          transform: translateY(-120%);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, visibility 0.3s ease;
        }

        .landing-navbar.navbar-visible {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        .landing-navbar .b-title {
          color: #064e3b;
          font-weight: 700;
          font-size: 1.15rem;
        }

        .landing-navbar .b-sub {
          color: #059669;
          font-size: 0.72rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .landing-navbar .nav-item-link {
          color: #334155;
          font-weight: 500;
          font-size: 0.9rem;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .landing-navbar .nav-item-link:hover {
          color: #059669;
        }

        .landing-nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
        }

        .landing-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .landing-tree-brand-icon {
          width: 34px;
          height: 34px;
          object-fit: contain;
        }

        .brand-titles {
          display: flex;
          flex-direction: column;
        }

        .b-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--primary-900);
          line-height: 1.1;
        }

        .b-sub {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--primary-600);
          text-transform: uppercase;
        }

        .landing-nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .nav-item-link {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .nav-item-link:hover {
          color: var(--primary-700);
        }

        .landing-nav-ctas {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .glowing-btn {
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);
        }

        /* Section Headers */
        .section-header-center {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 48px;
        }

        .section-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 14px;
          border-radius: var(--radius-full);
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #047857;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .section-title {
          font-size: clamp(2rem, 3.6vw, 2.8rem);
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .section-subtitle {
          font-size: clamp(1rem, 1.6vw, 1.15rem);
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Crops Section */
        .crops-section {
          padding: 90px 24px;
          background: #ffffff;
          border-top: 1px solid var(--border-color);
        }

        .crops-grid-container {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }

        .crop-feature-card {
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .crop-feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 32px -4px rgba(18, 59, 36, 0.12);
        }

        .crop-card-image-wrap {
          height: 190px;
          position: relative;
          overflow: hidden;
          background: #0f2316;
        }

        .crop-card-real-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .crop-feature-card:hover .crop-card-real-img {
          transform: scale(1.06);
        }

        .crop-card-image-overlay {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 2;
        }

        .crop-lifespan-pill {
          background: rgba(15, 23, 42, 0.72);
          backdrop-filter: blur(8px);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          letter-spacing: 0.02em;
        }

        .crop-card-content {
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .crop-card-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .crop-card-desc {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.55;
          margin-bottom: 16px;
          flex-grow: 1;
        }

        .crop-card-meta-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 14px 0;
          border-top: 1px solid var(--border-color);
          margin-bottom: 18px;
        }

        .meta-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.84rem;
        }

        .meta-item .m-lbl {
          color: var(--text-light);
        }

        .meta-item .m-val {
          font-weight: 600;
          color: var(--text-main);
        }

        .crop-action-link {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 16px;
          border-radius: var(--radius-md);
          background: #ecfdf5;
          color: #047857;
          font-weight: 700;
          font-size: 0.88rem;
          border: 1px solid #a7f3d0;
          transition: all 0.2s ease;
        }

        .crop-action-link:hover {
          background: #047857;
          color: #ffffff;
          border-color: #047857;
        }

        /* Demo Section */
        .demo-section {
          padding: 90px 24px;
          background: #f8fafc;
          border-top: 1px solid var(--border-color);
        }

        .demo-widget-card {
          max-width: 1280px;
          margin: 0 auto;
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          padding: 32px;
          box-shadow: var(--shadow-sm);
        }

        .demo-crop-selector-tabs {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .demo-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: var(--radius-full);
          font-size: 0.9rem;
          font-weight: 700;
          background: #f1f5f9;
          color: var(--text-muted);
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .demo-tab-btn.active {
          background: var(--primary-600);
          color: #ffffff;
          box-shadow: var(--shadow-sm);
        }

        .demo-hero-banner {
          position: relative;
          height: 140px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-bottom: 22px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
        }

        .demo-hero-banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.7);
        }

        .demo-hero-banner-glass {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: linear-gradient(90deg, rgba(8, 38, 20, 0.9) 0%, rgba(8, 38, 20, 0.5) 100%);
          color: #ffffff;
          flex-wrap: wrap;
          gap: 14px;
        }

        .demo-hero-banner-glass .p-bar-title {
          font-size: 1.05rem;
          color: #ffffff;
        }

        .demo-tree-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .demo-tree-item-card {
          background: #f8fafc;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 20px;
        }

        .d-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .d-tag {
          font-size: 0.78rem;
          font-weight: 800;
          color: var(--primary-700);
          background: var(--primary-50);
          padding: 4px 8px;
          border-radius: 4px;
        }

        .d-variety {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 6px;
        }

        .d-plot {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 14px;
        }

        .d-yield-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          border-top: 1px solid var(--border-color);
          padding-top: 10px;
        }

        .d-yield-val {
          font-weight: 700;
          color: var(--text-main);
        }

        /* Features Section */
        .features-section {
          padding: 90px 24px;
          background: #ffffff;
          border-top: 1px solid var(--border-color);
        }

        .features-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 28px;
        }

        .feature-card {
          border-radius: var(--radius-xl);
          background: #ffffff;
          border: 1px solid var(--border-color);
          overflow: hidden;
          box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 32px -4px rgba(18, 59, 36, 0.12);
        }

        .feature-card-media {
          height: 190px;
          position: relative;
          overflow: hidden;
          background: #0f2316;
        }

        .feature-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .feature-card:hover .feature-card-img {
          transform: scale(1.06);
        }

        .feature-tag-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(18, 59, 36, 0.82);
          backdrop-filter: blur(8px);
          color: #6ee7b7;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid rgba(110, 231, 183, 0.3);
          letter-spacing: 0.03em;
        }

        .feature-card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .feature-card-content h3 {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 10px;
        }

        .feature-card-content p {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Stats Banner */
        .stats-banner-section {
          background: #064e3b;
          color: #ffffff;
          padding: 60px 24px;
        }

        .stats-container {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 32px;
          text-align: center;
        }

        .stat-big-number {
          display: block;
          font-size: 2.8rem;
          font-weight: 800;
          color: #34d399;
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .stat-label-text {
          font-size: 0.95rem;
          color: #d1fae5;
          font-weight: 600;
        }

        /* CTA Final Section */
        .cta-final-section {
          padding: 90px 24px;
          background: #f8fafc;
        }

        .cta-container-card {
          max-width: 900px;
          margin: 0 auto;
          background: linear-gradient(135deg, #064e3b 0%, #047857 100%);
          color: #ffffff;
          border-radius: var(--radius-xl);
          padding: 56px 36px;
          text-align: center;
          box-shadow: var(--shadow-lg);
        }

        .cta-icon-head {
          margin-bottom: 18px;
          display: flex;
          justify-content: center;
          color: #34d399;
        }

        .cta-title {
          font-size: clamp(2rem, 3.6vw, 2.6rem);
          font-weight: 800;
          margin-bottom: 14px;
          line-height: 1.2;
        }

        .cta-subtitle {
          font-size: 1.1rem;
          color: #d1fae5;
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.55;
        }

        .cta-buttons-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        /* Footer */
        .landing-footer {
          background: #022c22;
          color: #94a3b8;
          padding: 48px 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .footer-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.3rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 6px;
        }

        .f-logo-icon {
          color: #34d399;
        }

        .footer-copy {
          font-size: 0.88rem;
          color: #94a3b8;
        }

        .footer-links {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .footer-links a {
          color: #d1fae5;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: #34d399;
        }
      `}</style>
    </div>
  );
}
