import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- Import useNavigate
import '../../Styles/signup.scss';
import signupImage from '../../assets/signup.png';

const SignupPage = () => {
  const navigate = useNavigate(); // <-- Initialize navigate

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};

    if (!formData.firstName.trim()) tempErrors.firstName = "First Name is required";
    if (!formData.lastName.trim()) tempErrors.lastName = "Last Name is required";
    if (!formData.email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is invalid";

    if (!formData.phone) tempErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone)) tempErrors.phone = "Enter valid 10-digit phone";

    if (!formData.password) tempErrors.password = "Password is required";
    else if (formData.password.length < 6) tempErrors.password = "Minimum 6 characters";

    if (!formData.confirmPassword) tempErrors.confirmPassword = "Confirm your password";
    else if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = "Passwords do not match";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API call or signup logic
      alert('Account created successfully!');
      navigate('/home'); // <-- Navigate to Home page
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-image">
        <img src={signupImage} alt="Sign Up Visual" />
      </div>

      <div className="signup-form-section">
        <h1 className="signup-logo">FASCO</h1>
        <h3 className="signup-title">Create Account</h3>

        <div className="social-buttons">
          <button className="google-btn">
            <img src="https://img.icons8.com/color/16/000000/google-logo.png" alt="Google" />
            Sign up with Google
          </button>
          <button className="email-btn">
            <img src="https://img.icons8.com/fluency/16/gmail.png" alt="Gmail" />
            Sign up with Email
          </button>
        </div>

        <div className="divider"><span>OR</span></div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="row-fields">
            <div className="input-block">
              <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
              {errors.firstName && <span className="error">{errors.firstName}</span>}
            </div>
            <div className="input-block">
              <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
              {errors.lastName && <span className="error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="row-fields">
            <div className="input-block">
              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div className="input-block">
              <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>
          </div>

          <div className="row-fields">
            <div className="input-block">
              <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
              {errors.password && <span className="error">{errors.password}</span>}
            </div>
            <div className="input-block">
              <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />
              {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
            </div>
          </div>

          <button type="submit" className="create-btn">Create Account</button>
        </form>

        <p className="login-link">Already have an account? <a href="/">Login</a></p>
        <p className="terms">FASCO Terms & Conditions</p>
      </div>
    </div>
  );
};

export default SignupPage;
