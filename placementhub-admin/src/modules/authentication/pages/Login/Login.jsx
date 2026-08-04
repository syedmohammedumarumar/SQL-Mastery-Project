import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { AuthContext } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Input, Button } from '../../../../components';
import './Login.css';

export const Login = () => {
  const [email, setEmail] = useState('admin@placementhub.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const { login, loading } = useContext(AuthContext);
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const handleQuickFill = () => {
    setEmail('admin@placementhub.com');
    setPassword('admin123');
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both email address and password.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    try {
      const success = await login(email, password, rememberMe);
      if (success) {
        addNotification('Welcome back, Admin!', 'success');
        navigate('/dashboard');
      } else {
        setErrorMsg('Invalid administrator credentials.');
      }
    } catch (err) {
      setErrorMsg('Authentication failed. Please check network connection.');
    }
  };

  return (
    <div className="login-form-container">
      <div className="login-header-text">
        <h2 className="login-title">Administrator Sign In</h2>
        <p className="login-subtitle">Enter your admin credentials to access PlacementHub console</p>
      </div>

      {errorMsg && (
        <div className="login-error-banner">
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="login-form">
        <Input
          label="Admin Email Address"
          type="email"
          placeholder="e.g. admin@placementhub.com"
          leftIcon={<Mail size={16} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
          clearable
          onClear={() => setEmail('')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          leftIcon={<Lock size={16} />}
          rightIcon={
            <button
              type="button"
              className="login-toggle-password-btn"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          required
        />

        <div className="login-options-row">
          <label className="login-remember-me">
            <input
              type="checkbox"
              className="login-remember-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
            />
            <span>Remember device</span>
          </label>

          <Link to="/forgot-password" className="login-forgot-link">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={loading}
          loadingText="Authenticating..."
          leftIcon={<LogIn size={18} />}
          className="admin-login-submit-btn"
        >
          Sign In to Admin Panel
        </Button>
      </form>

      <div className="login-demo-hint">
        <div className="demo-hint-top">
          <div className="demo-hint-title">
            <Sparkles size={14} /> Demo Credentials
          </div>
          <button type="button" onClick={handleQuickFill} className="quick-fill-btn">
            Quick Fill
          </button>
        </div>
        <div className="demo-hint-details">
          <span>Email: <code>admin@placementhub.com</code></span>
          <span>Pass: <code>admin123</code></span>
        </div>
      </div>
    </div>
  );
};

export default Login;
