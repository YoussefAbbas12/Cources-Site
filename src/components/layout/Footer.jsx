
const Footer = () => {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-about">
          <img src="assets/logo.png" alt="" />
          <p>We’re always in search for talented and motivated people. Don’t be shy, introduce yourself!</p>
        </div>

        <div className="footer-links">
          <h4>Useful Links</h4>
          <ul>
            <li><a href="#">Marketplace</a></li>
            <li><a href="#">Kindergarten</a></li>
            <li><a href="#">University</a></li>
            <li><a href="#">GYM Coaching</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-company">
          <h4>Our Company</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Become Teacher</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Instructor</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Course</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-contact">
          <h4>Contact With Us</h4>
          <p>Phone: (406) 555-0120</p>
          <p>E-mail: admin@example.com</p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>Copyright © 2025 Rainbow-Themes. All Rights Reserved</p>
        <div className="footer-bottom-links">
          <a href="#">Terms of Service</a> | 
          <a href="#">Privacy Policy</a> | 
          <a href="#">Subscription</a> | 
          <a href="#">Login & Register</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
