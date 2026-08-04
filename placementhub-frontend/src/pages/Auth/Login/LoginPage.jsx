import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Sparkles, LogIn } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useNotification } from '../../../hooks/useNotification';
import Input from '../../../components/Input/Input';
import Button from '../../../components/Button/Button';
import './LoginPage.css';

const LoginPage = () => {
  const { login } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // UI / Logic states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Check for remembered email on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const success = await login(email, password);
      if (success) {
        if (rememberMe) {
          localStorage.setItem('rememberedEmail', email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }

        addNotification('Welcome back! Login successful.', 'success');
        navigate('/profile-setup');
      } else {
        addNotification('Login failed. Please check your credentials.', 'error');
      }
    } catch (error) {
      addNotification(error.message || 'An error occurred during login. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const passwordToggleElement = (
    <button
      type="button"
      className="password-toggle-btn"
      onClick={() => setShowPassword(!showPassword)}
      disabled={isSubmitting}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );

  return (
    <div className="login-page animate-fade-in">
      <div className="login-card-box">
        <div className="login-header">
          <div className="login-badge">
            <Sparkles size={13} /> Student Portal
          </div>
          <h1 className="login-title">Welcome back</h1>
          <p className="login-subtitle">Enter your credentials to sign in to PlacementHub</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-form-group">
            <Input
              label="Email Address"
              id="email"
              type="email"
              placeholder="e.g. student@college.edu"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
              error={errors.email}
              disabled={isSubmitting}
              icon={<Mail size={18} />}
              autoComplete="email"
              required
            />
          </div>

          <div className="login-form-group">
            <Input
              label="Password"
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              error={errors.password}
              disabled={isSubmitting}
              icon={<Lock size={18} />}
              rightElement={passwordToggleElement}
              autoComplete="current-password"
              required
            />
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
                className="remember-me-checkbox"
              />
              <span className="remember-me-text">Remember me</span>
            </label>

            <Link to="/forgot-password" className="forgot-password-link">
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full login-submit-btn"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            icon={<LogIn size={18} />}
          >
            Sign In to Dashboard
          </Button>
        </form>

        <div className="login-footer">
          <p className="register-prompt">
            Don't have an account?{' '}
            <Link to="/register" className="register-link">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
