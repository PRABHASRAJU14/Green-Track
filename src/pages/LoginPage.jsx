import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usePlantation } from '../context/PlantationContext';
import { Sprout, LogIn, UserCheck, Key, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const { setUser, user } = usePlantation();
  const navigate = useNavigate();

  const [email, setEmail] = useState('joe.miller@greentrack.farm');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setSuccessMsg('Successfully authenticated as Farm Manager!');
    setTimeout(() => {
      navigate('/dashboard');
    }, 800);
  };

  const handleDemoLogin = (roleName, demoEmail, demoName) => {
    setUser({
      name: demoName,
      email: demoEmail,
      role: roleName,
      avatar: '👨‍🌾',
      location: 'Green Track Agro Valley'
    });
    setSuccessMsg(`Logged in as ${roleName} (${demoName})`);
    setTimeout(() => {
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        {/* Header */}
        <div className="login-header">
          <div className="login-brand-icon">
            <Sprout size={32} />
          </div>
          <h1 className="login-title">Sign In to GreenTrack</h1>
          <p className="login-subtitle">Plantation & Tree Management Dashboard</p>
        </div>

        {successMsg && (
          <div className="login-alert">
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
              placeholder="farmer@greentrack.farm"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-input"
              placeholder="Enter your password"
            />
          </div>

          <div className="login-options">
            <label className="remember-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember this device</span>
            </label>
            <span className="forgot-pass">Forgot password?</span>
          </div>

          <button type="submit" className="btn btn-primary btn-lg full-btn">
            <LogIn size={18} />
            <span>Sign In to Account</span>
          </button>
        </form>

        <div className="divider">
          <span>OR QUICK DEMO SIGN IN</span>
        </div>

        {/* Demo Fast Login Buttons */}
        <div className="demo-login-group">
          <button
            type="button"
            onClick={() => handleDemoLogin('Farm Owner', 'joe.miller@greentrack.farm', 'Joe Miller')}
            className="btn btn-secondary demo-btn"
          >
            <UserCheck size={18} className="demo-icon" />
            <div className="demo-btn-text">
              <span className="demo-role">Demo Farm Owner</span>
              <span className="demo-name">Joe Miller</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin('Field Inspector', 'sarah.j@greentrack.farm', 'Sarah Jenkins')}
            className="btn btn-secondary demo-btn"
          >
            <ShieldCheck size={18} className="demo-icon" />
            <div className="demo-btn-text">
              <span className="demo-role">Demo Field Inspector</span>
              <span className="demo-name">Sarah Jenkins</span>
            </div>
          </button>
        </div>

        <div className="login-footer">
          <p>Don't have an account? <Link to="/welcome" className="setup-link">Start Setup & Selection</Link></p>
        </div>
      </div>

      <style>{`
        .login-page-container {
          min-height: 100vh;
          background: radial-gradient(circle at 50% 10%, #d1fae5 0%, #f8fafc 80%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
        }

        .login-card {
          max-width: 440px;
          width: 100%;
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 36px 28px;
          box-shadow: var(--shadow-lg);
        }

        .login-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .login-brand-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
          box-shadow: var(--shadow-emerald);
        }

        .login-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }

        .login-subtitle {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .login-alert {
          background: var(--primary-50);
          border: 1px solid var(--primary-200);
          color: var(--primary-800);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .login-form {
          margin-bottom: 20px;
        }

        .login-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.825rem;
          margin-bottom: 20px;
        }

        .remember-checkbox {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          color: var(--text-muted);
        }

        .forgot-pass {
          color: var(--primary-600);
          cursor: pointer;
          font-weight: 600;
        }

        .full-btn {
          width: 100%;
        }

        .divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 24px 0 18px;
          font-size: 0.725rem;
          font-weight: 700;
          color: var(--text-light);
          letter-spacing: 0.05em;
        }

        .divider::before, .divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--border-color);
        }

        .divider span {
          padding: 0 10px;
        }

        .demo-login-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
        }

        .demo-btn {
          justify-content: flex-start;
          text-align: left;
          padding: 10px 14px;
        }

        .demo-icon {
          color: var(--primary-600);
        }

        .demo-btn-text {
          display: flex;
          flex-direction: column;
        }

        .demo-role {
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.1;
        }

        .demo-name {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .login-footer {
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-muted);
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
        }

        .setup-link {
          color: var(--primary-600);
          font-weight: 700;
        }

        .setup-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
