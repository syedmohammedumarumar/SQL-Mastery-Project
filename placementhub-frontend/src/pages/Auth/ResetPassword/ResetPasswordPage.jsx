import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useNotification } from '../../../hooks/useNotification';
import Input from '../../../components/Input/Input';
import Button from '../../../components/Button/Button';
import './ResetPasswordPage.css';

const ResetPasswordPage = () => {
  const { resetPassword } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  // Form states
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // UI / Logic states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);
  const [errors, setErrors] = useState({});

  // Password strength calculation (reused from RegisterPage)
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

  const validateForm = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = 'New password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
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
      // Simulate token retrieval or mock resetting
      const token = new URLSearchParams(window.location.search).get('token') || 'dummy-token';
      const success = await resetPassword(token, password);
      
      if (success) {
        setResetComplete(true);
        addNotification('Password reset successfully.', 'success');
      } else {
        addNotification('Password reset failed. Please try again.', 'error');
      }
    } catch (error) {
      addNotification(error.message || 'An error occurred. Please try again.', 'error');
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

  if (resetComplete) {
    return (
      <div className="reset-password-page success-screen animate-fade-in text-center">
        <div className="success-icon-wrapper flex justify-center m-y-4">
          <CheckCircle2 size={64} className="success-icon text-success" />
        </div>
        
        <h1 className="reset-password-title">Password updated</h1>
        <p className="reset-password-subtitle">
          Your password has been successfully reset. <br />
          You can now sign in to your account with your new password.
        </p>

        <div className="success-actions m-y-4">
          <Link to="/login">
            <Button variant="primary" className="w-full">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="reset-password-page animate-fade-in">
      <div className="reset-password-header">
        <h1 className="reset-password-title">Reset password</h1>
        <p className="reset-password-subtitle">
          Enter a strong, secure new password for your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="reset-password-form">
        <div className="reset-password-form-group">
          <Input
            label="New Password"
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
            <div className="password-strength-container m-y-4">
              <div className="password-strength-header flex justify-between align-center">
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
                <li className={password.length >= 8 ? 'hint-valid' : ''}>At least 8 characters</li>
                <li className={/[a-z]/.test(password) && /[A-Z]/.test(password) ? 'hint-valid' : ''}>Uppercase & lowercase letters</li>
                <li className={/\d/.test(password) ? 'hint-valid' : ''}>At least one number</li>
                <li className={/[@$!%*?&]/.test(password) ? 'hint-valid' : ''}>At least one special character (@$!%*?&)</li>
              </ul>
            </div>
          )}
        </div>

        <div className="reset-password-form-group">
          <Input
            label="Confirm New Password"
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
          className="w-full reset-password-submit-btn"
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Reset Password
        </Button>
      </form>

      <div className="reset-password-footer text-center m-y-4">
        <Link to="/login" className="back-to-login-link">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
