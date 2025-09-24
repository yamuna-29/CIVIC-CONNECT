import React, { useState } from 'react';
import LoginScreen from './auth/LoginScreen';
import OTPScreen from './auth/OTPScreen';
import HomeScreen from './home/HomeScreen';

type AuthState = 'login' | 'otp' | 'authenticated';

const CivicReportApp: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>('login');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLoginSuccess = (phone: string) => {
    setPhoneNumber(phone);
    setAuthState('authenticated');
  };

  const handleNavigateToOTP = (phone: string) => {
    setPhoneNumber(phone);
    setAuthState('otp');
  };

  const handleOTPSuccess = () => {
    setAuthState('authenticated');
  };

  const handleBack = () => {
    setAuthState('login');
  };

  const handleLogout = () => {
    setAuthState('login');
    setPhoneNumber('');
  };

  switch (authState) {
    case 'login':
      return (
        <LoginScreen
          onLoginSuccess={handleLoginSuccess}
          onNavigateToOTP={handleNavigateToOTP}
        />
      );
    case 'otp':
      return (
        <OTPScreen
          phoneNumber={phoneNumber}
          onVerificationSuccess={handleOTPSuccess}
          onBack={handleBack}
        />
      );
    case 'authenticated':
      return <HomeScreen onLogout={handleLogout} />;
    default:
      return null;
  }
};

export default CivicReportApp;