import { Instagram, Youtube, Music } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <h3>STAY CONNECTED</h3>
          <p>
            Sign up to receive updates about events, promos, and the latest
            news from Nivessa.
          </p>

          <form className="signup-form">
            <div className="input-row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>

            <input
              type="email"
              placeholder="Your email address"
              className="full-input"
            />

            <button>SIGN UP</button>
          </form>

          <div className="social-icons">
            <Instagram size={20} />
            <Music size={20} />
            <Youtube size={20} />
          </div>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3>QUESTIONS?</h3>
          <p>Call/text any time: 213-676-2645</p>

          <div className="store">
            <h5>Nivessa on Pico</h5>
            <p>5770 W Pico Blvd Los Angeles, CA 90019</p>
            <p>Sun-Weds 10:00 am - 7:00 pm</p>
            <p>Thurs-Sat 10:00 am - 8:00 pm</p>
          </div>

          <div className="store">
            <h5>Nivessa Hollywood</h5>
            <p>6434 Hollywood Blvd Los Angeles, CA 90028</p>
            <p>Sun 9:00 - 11:00 pm</p>
            <p>Mon-Thurs 9:30 am - 11:00 pm</p>
            <p>Fri-Sat 9:30 am - 1:00 am</p>
          </div>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h3>OUR MISSION</h3>
          <p className="misson">
            Nivessa's mission is to connect people with their favorite music
            and invoke a sense of nostalgia. We unite the local community
            through music, events, and camaraderie.
          </p>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h3>QUICK LINKS</h3>
          <div className="quick-links">
            <a href="#">FAQs</a>
            <a href="#">Get in Touch</a>
            <a href="#">About Us</a>
            <a href="#">Nivessa Values</a>
            <a href="#">Free Junk Removal</a>
            <a href="#">Order Tracking</a>
            <a href="#">Press</a>
            <a href="#">Nivessa Connect</a>
            <a href="#">Nivessa Select Membership</a>
            <a href="#">Ways to Collaborate</a>
            <a href="#">Careers</a>
            <a href="#">Artist Directory</a>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>© 2026 Nivessa.com | All Rights Reserved</p>
        <div className="bottom-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Refund Policy</a>
          <a href="#">Shipping</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
