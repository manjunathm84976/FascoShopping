import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../Styles/confirmation.scss';
import loginImage from '../../assets/login.png';

const ConfirmationPage = () => {
  const navigate = useNavigate();

  const handleResend = (e) => {
    e.preventDefault();
    navigate('/forgot'); // Navigates to forgot page
  };

  const handleRecover = (e) => {
    e.preventDefault();
    // Optional: You can validate the confirmation code here

    navigate('/newpswd'); // Navigate to new password page
  };

  return (
    <div className="confirmation-container">
      <div className="confirmation-image">
        <img src={loginImage} alt="Confirmation Visual" />
      </div>

      <div className="confirmation-form-section">
        <h1 className="confirmation-logo">FASCO</h1>
        <h3 className="confirmation-title">Enter The Confirmation Code</h3>

        <form className="confirmation-form" onSubmit={handleRecover}>
          <input type="text" placeholder="Confirmation Code" required />
          <button type="submit" className="recover-btn">Recover Account</button>
        </form>

        <p className="resend-text">
          Didn’t receive Confirmation Code?{' '}
          <a onClick={handleResend} href="/">Resend Now</a>
        </p>

        <p className="terms">FASCO Terms & Conditions</p>
      </div>
    </div>
  );
};

export default ConfirmationPage;
