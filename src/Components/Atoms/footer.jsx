import React from 'react';
import '../../Styles/footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">FASCO</div>
        <ul className="footer-links">
          <li><a href="#">Support Center</a></li>
          <li><a href="#">Invoicing</a></li>
          <li><a href="#">Contract</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">FAQs</a></li>
        </ul>
      </div>
      <div className="footer-bottom">
        <p>Copyright © 2022 Xpro. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
