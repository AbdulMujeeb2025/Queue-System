import React, { useState } from 'react';
import TokenForm from './components/TokenForm';
import TokenSuccess from './components/TokenSuccess';
import { generateTokenRequest } from './api/tokenApi';

const UserForm = ({ onTokenGenerated }) => {
  const [step, setStep] = useState(1); // 1=form, 2=success

  const [basicInfo, setBasicInfo] = useState({
    phoneNumber: '',
    purpose: '',
    isUrgent: false,
  });

  const [tokenNumber, setTokenNumber] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBasicInfo((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const generateToken = async () => {
    if (!basicInfo.phoneNumber || !basicInfo.purpose) {
      alert('Please enter Phone Number and Select Purpose');
      return;
    }

    setLoading(true);
    try {
      const { ok, token } = await generateTokenRequest(basicInfo);
      if (ok) {
        const tokNum = token.tokenNumber;
        setTokenNumber(tokNum);

        // notify parent (App) so it can update counters (pass full token object)
        if (onTokenGenerated) onTokenGenerated(basicInfo.purpose, token);

        setStep(2);
      } else {
        alert('Error: ' + (token?.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Server se connect nahi ho pa raha.');
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setStep(1);
    setBasicInfo({ phoneNumber: '', purpose: '', isUrgent: false });
    setTokenNumber(null);
  };

  const handlePrint = () => window.print();

  if (step === 2) {
    return (
      <TokenSuccess tokenNumber={tokenNumber} basicInfo={basicInfo} onPrint={handlePrint} onNew={resetAll} />
    );
  }

  return (
    <TokenForm basicInfo={basicInfo} onChange={handleChange} onSubmit={generateToken} loading={loading} />
  );
};

export default UserForm;