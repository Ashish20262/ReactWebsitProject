import { FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
// import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h5>About Us</h5>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatibus et dolor blanditiis consequuntur ex voluptates
              perspiciatis omnis unde minima expedita.
            </p>

            <div className="social-icons">
              <FaTwitter />
              <FaFacebookF />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>

          {/* Opening Hours + Contact */}
          <div className="col-md-4 mb-4">
            <h5>Opening Hours</h5>
            <p>Sunday-Thursday</p>
            <p className="text-muted">5AM - 10PM</p>

            <h5 className="mt-4">Contact Info</h5>
            <p><strong>Address:</strong><br />34 Street Name, City Name Here, United States</p>
            <p><strong>Phone:</strong><br />+1 242 4942 290</p>
            <p><strong>Email:</strong><br />info@yourdomain.com</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#">About</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Disclaimers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom text-center mt-4">
          <p>
            Copyright ©2026 All rights reserved | This template is made with  ♥  by Colorlib
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;