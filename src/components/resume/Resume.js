import React, { useState, useRef, useEffect } from 'react';
import useIsMobile from '../../hooks/useIsMobile';
import { makeStyles } from '@material-ui/core/styles';
import { Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, CircularProgress } from '@material-ui/core';
import { ResumeIcon } from '../content/ResumeButton';
import './ResumeDialog.css';

const useStyles = makeStyles((theme) => ({
  footerText: {
    position: 'fixed',
    bottom: theme.spacing(6),
    left: theme.spacing(6),
    '&:hover': {
      color: theme.palette.primary.main,
    },
    transition: 'all 0.5s ease',
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    cursor: 'pointer',
    zIndex: 1300,
  },
  mobileText: {
    position: 'static',
    margin: '2rem auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 1300,
  },
  dialogContent: {
    minWidth: 320,
  },
}));

function Resume() {
  const classes = useStyles();
  const isMobile = useIsMobile(1024);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resendDisabled, setResendDisabled] = useState(false);
  const [otpTimer, setOtpTimer] = useState(1800); // 30 min in seconds
  const [resendTimer, setResendTimer] = useState(0);
  const otpInterval = useRef();
  const resendInterval = useRef();

  const handleOpen = () => {
    setOpen(true);
    setEmail('');
    setOtp('');
    setOtpSent(false);
    setError('');
    setSuccess('');
    setOtpTimer(1800);
    setResendTimer(0);
    setResendDisabled(false);
    clearInterval(otpInterval.current);
    clearInterval(resendInterval.current);
  };

  const handleClose = () => {
    setOpen(false);
    setEmail('');
    setOtp('');
    setOtpSent(false);
    setError('');
    setSuccess('');
    setOtpTimer(1800);
    setResendTimer(0);
    setResendDisabled(false);
    clearInterval(otpInterval.current);
    clearInterval(resendInterval.current);
  };

  const handleSendOtp = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const API_URL = process.env.REACT_APP_API_URL;
      const res = await fetch(`${API_URL}/api/resume/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        setSuccess('OTP sent to your email.');
        setOtpTimer(1800);
        setResendTimer(30);
        setResendDisabled(true);
        clearInterval(otpInterval.current);
        clearInterval(resendInterval.current);
        otpInterval.current = setInterval(() => {
          setOtpTimer(prev => {
            if (prev <= 1) {
              clearInterval(otpInterval.current);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
        resendInterval.current = setInterval(() => {
          setResendTimer(prev => {
            if (prev <= 1) {
              clearInterval(resendInterval.current);
              setResendDisabled(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        setError(data.message || 'Failed to send OTP.');
      }
    } catch (err) {
      setError('Network error.');
    }
    setLoading(false);
  };

  const handleResendOtp = () => {
    setOtp('');
    handleSendOtp();
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const API_URL = process.env.REACT_APP_API_URL;
      const res = await fetch(`${API_URL}/api/resume/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otp }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('OTP verified! Downloading resume...');
        setTimeout(() => {
          window.open('https://portfolio-tbd0.onrender.com/Resume.pdf', '_blank');
          handleClose();
        }, 1200);
      } else {
        setError(data.error || data.message || 'OTP verification failed.');
      }
    } catch (err) {
      setError('Network error.');
    }
    setLoading(false);
  };

  useEffect(() => {
    return () => {
      clearInterval(otpInterval.current);
      clearInterval(resendInterval.current);
    };
  }, []);

  return (
    <>
      {/* Always show the download button, styled for both views */}
      <div style={{
        position: isMobile ? 'static' : 'fixed',
        bottom: isMobile ? undefined : 48,
        left: isMobile ? undefined : 48,
        margin: isMobile ? '2rem auto' : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: isMobile ? 'center' : undefined,
        cursor: 'pointer',
        zIndex: 1300,
        background: isMobile
          ? 'linear-gradient(90deg, #ff512f 0%, #ff914d 100%)'
          : 'rgba(34,34,34,0.5)',
        color: '#fff',
        borderRadius: isMobile ? '12px' : '16px',
        fontWeight: 700,
        fontSize: isMobile ? '1.25rem' : '1rem',
        boxShadow: isMobile
          ? '0 6px 24px rgba(255,81,47,0.15)'
          : '0 8px 32px rgba(0,0,0,0.25)',
        padding: isMobile ? '1rem 2.5rem' : '0.75rem 2rem',
        border: 'none',
        letterSpacing: '0.03em',
        backdropFilter: isMobile ? undefined : 'blur(12px)',
        WebkitBackdropFilter: isMobile ? undefined : 'blur(12px)',
        transition: 'background 0.3s, box-shadow 0.3s',
      }}
        onClick={handleOpen}
        onMouseOver={e => {
          if (isMobile) {
            e.currentTarget.style.background = 'linear-gradient(90deg, #ff914d 0%, #ff512f 100%)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,81,47,0.25)';
          }
        }}
        onMouseOut={e => {
          if (isMobile) {
            e.currentTarget.style.background = 'linear-gradient(90deg, #ff512f 0%, #ff914d 100%)';
            e.currentTarget.style.boxShadow = '0 6px 24px rgba(255,81,47,0.15)';
          }
        }}
      >
        <ResumeIcon />
        <Typography component='span' style={{ marginLeft: 8 }}>
          Download
        </Typography>
      </div>
      <Dialog open={open} onClose={handleClose} PaperProps={{ className: 'resume-dialog' }}>
        <DialogTitle>Download Resume</DialogTitle>
        <DialogContent className={classes.dialogContent}>
          {!otpSent ? (
            <>
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                fullWidth
                margin="normal"
                autoFocus
              />
            </>
          ) : (
            <>
              <TextField
                label="Enter OTP"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                fullWidth
                margin="normal"
                autoFocus
              />
              <div style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
                <Typography variant="body2" style={{ marginRight: 16 }}>
                  OTP valid for: {Math.floor(otpTimer / 60).toString().padStart(2, '0')}:{(otpTimer % 60).toString().padStart(2, '0')}
                </Typography>
                <Button onClick={handleResendOtp} color="primary" disabled={resendDisabled || loading} size="small">
                  {resendDisabled ? `Resend OTP (${resendTimer}s)` : 'Resend OTP'}
                </Button>
              </div>
            </>
          )}
          {error && <Typography color="error">{error}</Typography>}
          {success && <Typography style={{ color: 'green' }}>{success}</Typography>}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">Cancel</Button>
          {!otpSent ? (
            <Button onClick={handleSendOtp} color="primary" disabled={loading || !email}>
              {loading ? <CircularProgress size={20} /> : 'Send OTP'}
            </Button>
          ) : (
            <Button onClick={handleVerifyOtp} color="primary" disabled={loading || !otp}>
              {loading ? <CircularProgress size={20} /> : 'Verify & Download'}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
}

export default Resume;


