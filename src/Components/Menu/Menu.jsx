import React, { useState, useEffect } from "react";
import axios from "axios";

// Component & Asset Imports
import Landingpage from "../Landingpage/Landingpage.jsx";
import Footer from "../Footer/Footer.jsx";
import "./Menu.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Image Imports
import menuImg from "../../images/Rectangle103.png";
import bgImg from "../../images/Rectangle107.png";
import mgImg from "../../images/Rectangle116.png";
import frImg from "../../images/f.png";
import sideImg from "../../images/g.png";
import appitizerImg from "../../images/appitizer.png";
import raooImg from "../../images/raoo.png";
import saladImg from "../../images/salad.png";

function Menu() {
  const [menu, setMenu] = useState(null);
  const [menuData, setMenuData] = useState(null); // Added
  const [activeTab, setActiveTab] = useState("food"); // Added

  // Fetch food menu data from API
  const fetchMenu = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/menu/food");
      setMenu(response.data);
      setActiveTab("food");
    } catch (error) {
      console.error("Error fetching menu data:", error);
    }
  };

  // Fetch drinks menu
  const fetchDrinksMenu = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/menu/drinks");
      setMenuData(response.data);
      setActiveTab("drinks");
    } catch (error) {
      console.error("Error fetching drinks menu:", error);
    }
  };

  // Set Brunch tab (no data fetching)
  const showBrunch = () => {
    setMenuData(null); // Clear previous data
    setActiveTab("brunch");
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <div className="menu">
      <Landingpage />

      {/* Top Card */}
      <div className="card text-bg-dark menu-card">
        <img src={menuImg} className="card-img" alt="menu background" />
        <div className="card-img-overlay menu-overlay">
          <h5 className="card-title">MENU</h5>
          <p className="card-text">
            Please take a look at our menu featuring food, drinks, and brunch.
            If you'd like to place an order, use the "Order Online" button
            located below the menu.
          </p>
        </div>
      </div>

      {/* Background Container with Buttons */}
      <div
        className="menu-container"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <button className="menu-btn" onClick={fetchMenu}>
          FOOD
        </button>
        <button className="menu-btn2" onClick={fetchDrinksMenu}>
          DRINKS
        </button>
        <button className="menu-btn" onClick={showBrunch}>
          BRUNCH
        </button>
      </div>

      {/* Middle Container */}
      <div
        className="menu-container1"
        style={{ backgroundImage: `url(${mgImg})` }}
      >
        <img src={frImg} className="menu-img" alt="left" />

        <div className="menu-textarea">
          {activeTab === "food" && (
            <>
              <h2 style={{ color: "white" }}>APPETIZERS</h2>
              {menu?.appetizers?.length > 0 ? (
                menu.appetizers.map((item, index) => (
                  <div className="menu-item">
                    <div className="item-row">
                      <span className="item-name">{item.name}</span>
                      <span className="item-dots">....</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                    <p><br></br>
                    <div className="item-description">{item.description}</div></p>
                  </div>
                ))
              ) : (
                <p style={{ color: "white" }}>Loading appetizers...</p>
              )}

              <h3>SALADS</h3>
              {menu?.salads?.length > 0 ? (
                menu.salads.map((item, index) => (
                  <div className="menu-item">
                    <div className="item-row">
                      <span className="item-name">{item.name}</span>
                      <span className="item-dots">....</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                    <p><br></br>
                    <div className="item-description">{item.description}</div></p>
                  </div>
                ))
              ) : (
                <p style={{ color: "white" }}>Loading salads...</p>
              )}
            </>
          )}

          {activeTab === "drinks" && menuData && (
            <>
              <h2 style={{ color: "white" }}>COCKTAILS</h2>
              {menuData?.cocktails?.length > 0 ? (
                menuData.cocktails.map((item, index) => (
                 <div className="menu-item">
                    <div className="item-row">
                      <span className="item-name">{item.name}</span>
                      <span className="item-dots">....</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                    <p><br></br>
                    <div className="item-description">{item.description}</div></p>
                  </div>
                ))
              ) : (
                <p style={{ color: "white" }}>Loading drinks...</p>
              )}

              <h3>WINES</h3>
              {menuData?.wines?.length > 0 ? (
                menuData.wines.map((item, index) => (
                  <div className="menu-item">
                    <div className="item-row">
                      <span className="item-name">{item.name}</span>
                      <span className="item-dots">....</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                    <p><br></br>
                    <div className="item-description">{item.description}</div></p>
                  </div>
                ))
              ) : (
                <p style={{ color: "white" }}>Loading wines...</p>
              )}
            </>
          )}

          {activeTab === "brunch" && (
            <p style={{ color: "white" }}>Brunch menu coming soon!</p>
          )}

          {/* Images inside menu-textarea */}
          <img
            src={appitizerImg}
            alt="appitizer"
            className="menu-img appitizer"
          />
          <img src={raooImg} alt="raoo" className="menu-img raoo" />
          <img src={saladImg} alt="salad" className="menu-img salad" />
        </div>

        <img src={sideImg} className="menu-bg" alt="right" />
      </div>

      <Footer />
    </div>
  );
}

export default Menu;
