import React from "react";
import "./Footer.css"; 
import footLogo from "../../images/foot.png";
import groop from "../../images/grooop.png";



const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerContainer">

        {/* Column 1: Connect With Us */}
        <div className="footerCard">
          <h3 className="cardTitle">CONNECT WITH US</h3>
          <address className="contactInfo">
            <p>📞 +91 940 061 3433</p>
            <p>✉️ info@deepnetsoft.com</p>
          </address>
        </div>

        {/* Column 2: Logo and Social */}
        <div className="footerCard centerCard">
          <img src={footLogo} alt="Deep Net Soft Logo" className="footerLogo" />
          <h2 className="companyName">
            <span className="deep">DEEP</span>
            <span className="net"> NET</span>
            <span className="soft"> SOFT</span>
          </h2>
          <div className="socialIcons">
            <a href="#" aria-label="Social Media Group">
              <img src={groop} alt="Social Media Group" className="groop" />
            </a>
          </div>
        </div>

        {/* Column 3: Find Us */}
        <div className="footerCard">
          <h3 className="cardTitle">FIND US</h3>
          <address className="contactInfo">
            First floor, Geo Infopark, Infopark Expy, Kakkanad, Kochi, Kerala 682030
          </address>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
