import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../Styles/login.scss';
import loginImage from '../../assets/login.png';
import ButtonComp from '../Atoms/ButtonComp';

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Login successful!', formData);
      navigate('/home'); // Redirect to home on success
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  return (
    <div className="login-container">
      <div className="login-image">
        <img src={loginImage} alt="Login Visual" />
      </div>

      <div className="login-form-section">
        <h1 className="login-logo">FASCO</h1>
        <h3 className="login-title">Sign In To FASCO</h3>

        <div className="login-social-buttons">
          <button className="google-btn" onClick={() => alert('Google login clicked')}>
            <img src="https://img.icons8.com/color/16/000000/google-logo.png" alt="Google" />
            Sign up with Google
          </button>
          <button className="email-btn" onClick={() => alert('Email login clicked')}>
            <img src="https://img.icons8.com/color/16/000000/gmail-new.png" alt="Gmail" />
            Sign up with Email
          </button>
        </div>

        <div className="divider">
          <span>— OR —</span>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <ButtonComp className="signin-button" btnText="Sign In" type="submit" />
          <ButtonComp className="register-button" btnText="Register Now" onClick={() => alert('Register flow')} />
          <Link to="/forgot" className="forgot-password">Forgot Password?</Link>
        </form>

        <p className="terms">FASCO Terms & Conditions</p>
      </div>
    </div>
  );
};

export default LoginPage;
