import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, CheckCircle2, Circle } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useNotification } from '../../../hooks/useNotification';
import Input from '../../../components/Input/Input';
import Button from '../../../components/Button/Button';
import './RegisterPage.css';

const RegisterPage = () => {
  const { register } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // UI / Logic states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Password strength calculation
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', colorClass: '' };
    
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[@$!%*?&]/.test(pwd)) score++;

    switch (score) {
      case 0:
      case 1:
        return { score, label: 'Weak', colorClass: 'strength-weak' };
      case 2:
        return { score, label: 'Fair', colorClass: 'strength-fair' };
      case 3:
        return { score, label: 'Good', colorClass: 'strength-good' };
      case 4:
        return { score, label: 'Strong', colorClass: 'strength-strong' };
      default:
        return { score: 0, label: '', colorClass: '' };
    }
  };

  const strengthInfo = getPasswordStrength(password);

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      newErrors.name = 'Full name is required';
    }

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

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const success = await register(name, email, password);
      if (success) {
        addNotification('Account created successfully! Welcome to PlacementHub.', 'success');
        navigate('/profile-setup');
      } else {
        addNotification('Registration failed. Please try again.', 'error');
      }
    } catch (error) {
      addNotification(error.message || 'An error occurred during registration. Please try again.', 'error');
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

  const confirmPasswordToggleElement = (
    <button
      type="button"
      className="password-toggle-btn"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      disabled={isSubmitting}
      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
    >
      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );

  return (
    <div className="register-page animate-fade-in">
      <div className="register-card-box">
        <div className="register-header">
          <div className="register-badge">
            <UserPlus size={13} /> New Student Registration
          </div>
          <h1 className="register-title">Create your account</h1>
          <p className="register-subtitle">Join PlacementHub to track and ace your campus placements</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="register-form-group">
            <Input
              label="Full Name"
              id="name"
              type="text"
              placeholder="e.g. Jane Student"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: null });
              }}
              error={errors.name}
              disabled={isSubmitting}
              icon={<User size={18} />}
              autoComplete="name"
              required
            />
          </div>

          <div className="register-form-group">
            <Input
              label="Email Address"
              id="email"
              type="email"
              placeholder="name@college.edu"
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

          <div className="register-form-group">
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
              autoComplete="new-password"
              required
            />

            {password && (
              <div className="password-strength-container">
                <div className="password-strength-header">
                  <span className="strength-label-text">Password Strength:</span>
                  <span className={`strength-badge ${strengthInfo.colorClass}`}>{strengthInfo.label}</span>
                </div>
                <div className="password-strength-bar-wrapper">
                  <div 
                    className={`password-strength-bar ${strengthInfo.colorClass}`}
                    style={{ width: `${(strengthInfo.score / 4) * 100}%` }}
                  ></div>
                </div>
                <ul className="password-strength-hints">
                  <li className={password.length >= 8 ? 'hint-valid' : ''}>
                    {password.length >= 8 ? <CheckCircle2 size={12} /> : <Circle size={12} />} 8+ characters
                  </li>
                  <li className={/[a-z]/.test(password) && /[A-Z]/.test(password) ? 'hint-valid' : ''}>
                    {/[a-z]/.test(password) && /[A-Z]/.test(password) ? <CheckCircle2 size={12} /> : <Circle size={12} />} Mixed case
                  </li>
                  <li className={/\d/.test(password) ? 'hint-valid' : ''}>
                    {/\d/.test(password) ? <CheckCircle2 size={12} /> : <Circle size={12} />} At least 1 number
                  </li>
                  <li className={/[@$!%*?&]/.test(password) ? 'hint-valid' : ''}>
                    {/[@$!%*?&]/.test(password) ? <CheckCircle2 size={12} /> : <Circle size={12} />} 1 special char
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="register-form-group">
            <Input
              label="Confirm Password"
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
              }}
              error={errors.confirmPassword}
              disabled={isSubmitting}
              icon={<Lock size={18} />}
              rightElement={confirmPasswordToggleElement}
              autoComplete="new-password"
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full register-submit-btn"
            isLoading={isSubmitting}
            disabled={isSubmitting}
          >
            Create Account & Get Started
          </Button>
        </form>

        <div className="register-footer">
          <p className="login-prompt">
            Already have an account?{' '}
            <Link to="/login" className="login-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
