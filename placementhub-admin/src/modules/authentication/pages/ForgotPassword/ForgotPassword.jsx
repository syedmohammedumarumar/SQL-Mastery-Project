import React, { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, MailCheck, RefreshCw, Send } from 'lucide-react';
import { AuthContext } from '../../../../context/AuthContext';
import { Input, Button } from '../../../../components';
import './ForgotPassword.css';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  const { forgotPassword, loading } = useContext(AuthContext);

  // Countdown timer for resend cooldown
  useEffect(() => {
    if (resendTimer > 0) {
      const id = setTimeout(() => setResendTimer((t) => t - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [resendTimer]);

  const validateEmail = (val) => {
    if (!val.trim()) return 'Email address is required.';
    if (!val.includes('@') || !val.includes('.')) return 'Please enter a valid email address.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }
    setEmailError('');
    const success = await forgotPassword(email);
    if (success) {
      setSubmitted(true);
      setResendTimer(60);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    await forgotPassword(email);
    setResendTimer(60);
  };

  if (submitted) {
    return (
      <div className="forgot-form-container">
        <div className="forgot-success-state">
          <div className="forgot-success-icon-wrap">
            <MailCheck size={36} />
          </div>

          <div>
            <h2 className="forgot-success-title">Recovery Link Sent!</h2>
          </div>

          <p className="forgot-success-description">
            We sent a secure password reset link to{' '}
            <span className="forgot-success-email">{email}</span>.
            Please check your inbox and spam folder. The link expires in 15 minutes.
          </p>

          <div className="forgot-resend-row">
            <span>Didn't receive it?</span>
            <button
              type="button"
              className="forgot-resend-btn"
              onClick={handleResend}
              disabled={resendTimer > 0 || loading}
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Email'}
            </button>
          </div>

          <Button
            as={Link}
            variant="primary"
            fullWidth
            leftIcon={<ArrowLeft size={16} />}
            onClick={() => {
              setSubmitted(false);
              setEmail('');
            }}
          >
            Back to Sign In
          </Button>

          <Link to="/login" className="forgot-back-link">
            <ArrowLeft size={14} />
            Return to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="forgot-form-container">
      <div className="forgot-header-text">
        <h2 className="forgot-title">Recover Account Access</h2>
        <p className="forgot-subtitle">
          Enter the email address registered with your admin account and we will send
          you a secure recovery link.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="forgot-form">
        <Input
          label="Registered Admin Email"
          type="email"
          placeholder="e.g. admin@placementhub.com"
          leftIcon={<Mail size={16} />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError(validateEmail(e.target.value));
          }}
          error={emailError}
          disabled={loading}
          required
          clearable
          onClear={() => setEmail('')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={loading}
          loadingText="Sending Recovery Link..."
          leftIcon={<Send size={16} />}
        >
          Send Recovery Link
        </Button>
      </form>

      <Link to="/login" className="forgot-back-link">
        <ArrowLeft size={14} />
        Back to Sign In
      </Link>
    </div>
  );
};

export default ForgotPassword;
