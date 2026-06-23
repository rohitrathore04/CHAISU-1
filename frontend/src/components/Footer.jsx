import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
      <div className="footer_container">
        {/* Left Column */}
        <div className="footer_brand">
          <h2>Chai Sutta Bar</h2>
          <p>
            A cozy place to enjoy your favorite chai, coffee, and snacks.
            <br />
            Ji, Soedirman no 45, Jakarta Selatan, Indonesia
          </p>

          <div className="footer_socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        {/* Middle Column */}
        <div className="footer_links">
          <h3>Facility</h3>
          <a href="#">Private Room</a>
          <a href="#">Meeting Room</a>
          <a href="#">Event Space</a>
          <a href="#">Creative Studio</a>
          <a href="#">Custom Room</a>
        </div>

        {/* Right Column */}
        <div className="footer_links">
          <h3>Quick Links</h3>
          <a href="#">Menu</a>
          <a href="#">Our Story</a>
          <a href="#">Contact</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>

      <hr />

      <div className="footer_bottom">
        <p>© 2025 Chai Sutta Bar. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
