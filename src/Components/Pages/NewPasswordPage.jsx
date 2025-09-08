import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../Styles/newpassword.scss';
import loginImage from '../../assets/login.png';

const NewPasswordPage = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError('Both fields are required.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    
    // Navigate to home page on success
    navigate('/home');
  };

  return (
    <div className="newpassword-container">
      <div className="newpassword-image">
        <img src={loginImage} alt="Visual" />
      </div>

      <div className="newpassword-form-section">
        <h1 className="newpassword-logo">FASCO</h1>
        <h3 className="newpassword-title">Enter Your New Password</h3>

        <form className="newpassword-form" onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirmation Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="submit-btn">Submit</button>
        </form>

        <p className="terms">FASCO Terms & Conditions</p>
      </div>
    </div>
  );
};

export default NewPasswordPage;
