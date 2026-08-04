import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useNotification } from '../../../hooks/useNotification';
import Input from '../../../components/Input/Input';
import Button from '../../../components/Button/Button';
import './ForgotPasswordPage.css';

const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const { addNotification } = useNotification();

  // Form & Screen states
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState(null);

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Email address is required');
      return false;
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const success = await forgotPassword(email);
      if (success) {
        setEmailSent(true);
        addNotification('Reset link sent to your email.', 'success');
      } else {
        addNotification('Failed to process request. Please try again.', 'error');
      }
    } catch (err) {
      addNotification(err.message || 'An error occurred. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setIsSubmitting(true);
    try {
      await forgotPassword(email);
      addNotification('Reset link resent successfully!', 'success');
    } catch (err) {
      addNotification('Failed to resend reset link.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (emailSent) {
    return (
      <div className="forgot-password-page success-screen animate-fade-in text-center">
        <div className="success-icon-wrapper flex justify-center m-y-4">
          <CheckCircle2 size={64} className="success-icon text-success" />
        </div>
        
        <h1 className="forgot-password-title">Check your email</h1>
        <p className="forgot-password-subtitle">
          We've sent a password reset link to <br />
          <strong>{email}</strong>
        </p>

        <div className="success-actions flex flex-col gap-2 m-y-4">
          <Link to="/login">
            <Button variant="primary" className="w-full">
              Back to Sign In
            </Button>
          </Link>

          <Button 
            variant="ghost" 
            className="w-full resend-btn" 
            onClick={handleResend}
            disabled={isSubmitting}
          >
            Didn't receive the email? <span className="resend-text">Click to resend</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="forgot-password-page animate-fade-in">
      <div className="forgot-password-header">
        <h1 className="forgot-password-title">Forgot password?</h1>
        <p className="forgot-password-subtitle">
          No worries! Enter your email and we'll send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="forgot-password-form">
        <div className="forgot-password-form-group">
          <Input
            label="Email Address"
            id="email"
            type="email"
            placeholder="name@college.edu"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            error={error}
            disabled={isSubmitting}
            icon={<Mail size={18} />}
            autoComplete="email"
            required
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full forgot-password-submit-btn"
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Send Reset Link
        </Button>
      </form>

      <div className="forgot-password-footer text-center m-y-4">
        <Link to="/login" className="back-to-login-link flex align-center justify-center gap-1">
          <ArrowLeft size={16} /> Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
