import React from "react";
import { useSelector } from "react-redux";
import { Search, User, Heart, ShoppingCart, ChevronDown } from "lucide-react";
import "./NavBar.css";
import logo from "../assets/nivessa-new-logo.webp";
import { Link } from "react-router-dom";
function NavBar() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.length;
  return (
    <div className="navbar">

      {/* Top Row */}
      <div className="top-row">
        <div className="logo-container">
          <Link to="/">
            <img src={logo} alt="Website Logo" className="logo" />
          </Link>

        </div>

        <div className="search-container">
          <input type="text" placeholder="Search" />
          <button className="search-btn">
            <Search size={18} />
          </button>
        </div>

        <div className="user-actions">
          <div className="action-items"><User />ACCOUNT</div>
          <div className="action-items"><Heart /> WISHLIST</div>
          <Link to="/cart" className="action-items action-item">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            CART
          </Link>

        </div>
      </div>

      {/* Main Menu */}
      <div className="main-menu">

        <div className="menu-item">
          SHOP <ChevronDown size={18} /> <br />MUSIC
          <div className="dropdown">
            <a href="#">All Music</a>
            <a href="#">Gift Cards</a>
            <a href="#">Explore Nivessa On Discogs</a>
            <a href="#">Explore Nivessa On eBay</a>
            <a href="#">Record Store Directory</a>
            <a href="#">Collection Store Directories</a>
          </div>
        </div>

        <div className="menu-item">SHOP <br /> MOVIES</div>

        <div className="menu-item">
          SELL YOUR <ChevronDown size={18} /> <br />STUFF
          <div className="dropdown">
            <a href="#">Buy / Sell / Trade</a>
            <a href="#">What's My Vinyl Worth?</a>
          </div>
        </div>

        <div className="menu-item ">
          EVENTS <ChevronDown size={18} />
          <div className="dropdown">
            <a href="#">Upcoming Events</a>
            <a href="#">Book Your Event</a>
          </div>
        </div>

        <div className="menu-item">ABOUT <br /> US</div>

        <div className="menu-item">
          CONTACT <ChevronDown size={18} /><br /> US
          <div className="dropdown">
            <a href="#">Need Help?</a>
            <a href="#">Store Locations & Hours</a>
          </div>
        </div>

        <div className="menu-item gift"> GIFT CARDS <br /> 🎁</div>

      </div>

    </div>
  );
}

export default NavBar;
