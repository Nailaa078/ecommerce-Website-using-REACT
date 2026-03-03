import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import './App.css'

import ScrollToTop from "./components/ScrollToTop";  // for scrolling on top when new page upload
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Button from './components/Button'
import NewTrendingSection from './components/NewTrendingSection'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

import Cart from './components/Cart'
import Checkout from './Pages/CheckOut';

// images import for online shop  above footer
import map1 from './assets/onlineshop1.png'
import map2 from './assets/discog2.png'
import map3 from './assets/whatnot3.png'
import map4 from './assets/eBay4.png'
function App() {

  return (
    <Router>
      <ScrollToTop /> 
      {/* navbar */}
      <NavBar />

      <Routes>
        {/* Home page route */}
        <Route path="/" element={
            <>
              {/* hero */}
              <Hero />

              {/* cards  */}
              <NewTrendingSection typeFilter="newTrend" />
              <NewTrendingSection typeFilter="bestSellerPico" />

              {/* button */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Button text="SHOP ALL" variant="primary" />
              </div>
              <NewTrendingSection typeFilter="bestSellerBoliwood" />

              {/* storesa and location */}
              <div className="stores-section">
                <h1 className="stores-title">2 Stores. 1 Community.</h1>
                <p className="stores-subtitle">Open Daily</p>
                <div className="stores-wrapper">
                  <div className="store-card">
                    <img src="../src/assets/mapLocation1.webp" alt="location1" className="store-image" />
                    <div className="store-info">
                      <h2>NIVESSA HOLLYWOOD</h2>
                      <p className="tagline">fresh drops.New music.Live shows</p>
                      <a
                        href="https://www.google.com/maps/place/Nivessa+Vinyl+Records:+The+Music+Experience+(Hollywood)/@34.1013063,-118.330739,17z/data=!3m1!4b1!4m6!3m5!1s0x80c2bf00565e80c5:0x4f067aa864c7a2f1!8m2!3d34.1013063!4d-118.330739!16s%2Fg%2F11vz32j3v4?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        6434 Hollywood Blvd Los Angles, CA 90028
                      </a>
                      <p>Sun: 9AM - 11PM</p>
                      <p>Mon - Weds: 9:30AM - 11PM</p>
                      <p>Thurs - Sat: 9:30AM - 1:00AM</p>
                    </div>
                  </div>
                  <div>
                    <div className="store-card">
                      <img src="../src/assets/maoLocation2.webp" alt="location2" className="store-image" />
                      <div className="store-info">
                        <h2>NIVESSA ON PICO</h2>
                        <p className="tagline">OG digger's paradise.Deep cuts.</p>
                        <a
                          href="https://www.google.com/maps?q=Nivessa+Vinyl+Records+Store+(on+Pico),+5770+W+Pico+Blvd,+Los+Angeles,+CA+90019&ftid=0x80c2b970a6b88217:0xbfd76e4e8237f9c1&entry=gps&lucs=,94284508,94224825,94227247,94227248,94231188,47071704,47069508,94218641,94282134,94203019,47084304&g_ep=CAISEjI1LjIzLjIuNzY2MzM3MjY5MBgAIIgnKmMsOTQyODQ1MDgsOTQyMjQ4MjUsOTQyMjcyNDcsOTQyMjcyNDgsOTQyMzExODgsNDcwNzE3MDQsNDcwNjk1MDgsOTQyMTg2NDEsOTQyODIxMzQsOTQyMDMwMTksNDcwODQzMDRCAlVT&skid=c7010e48-1959-496c-b309-67866beb95b8&g_st=com.google.maps.preview.copy"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          5770 W Pico Blvd Los Angles, CA 90019
                        </a>
                        <p>Mon - Weds: 12AM - 7PM</p>
                        <p>Thurs - Fri: 12:00PM - 8:00PM</p>
                        <p>Sat - Sun: 10:00AM - 8:00PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonials part and stats bar */}
              <Testimonials text=' "Dope store, chill employees, good music playing while you shop. Great place to browse and vibe." ' name="David R. - Yelp" rating="★★★★★" />
              <Testimonials text=' "Cool shop with a huge selection and fast service" ' name="Cait S. - Yelp" rating="★★★★★" />

              <div className="stats-bar">
                <div className="stat-item">
                  <h3>💿 300,000+</h3>
                  <p>products</p>
                </div>

                <div className="stat-item">
                  <h3>📦 worldwide</h3>
                  <p>shipping</p>
                </div>

                <div className="stat-item">
                  <h3>⭐️ top 25</h3>
                  <p>on Discogs (US)</p>
                </div>
              </div>

              {/* online shop  above footer*/}
              <div className="online-shop">
                <h2>Prefer to shop online?</h2>
                <p className="subtitle">free shipping on US orders $30+</p>

                <div className="shop-links">
                  <a href="https://nivessa.com/products?sort=Recently+Added&page=1 ">
                    <img src={map1} alt="Nivessa" />
                    <p>Shop the full collection</p>
                  </a>

                  <a href="https://www.discogs.com/seller/nivessa/profile" target="_blank" rel="noopener noreferrer">
                    <img src={map2} alt="Discogs" />
                    <p>we're the top #25 seller in the USA!</p>
                  </a>

                  <a href="https://www.whatnot.com/user/nivessavinylrecords" target="_blank" rel="noopener noreferrer">
                    <img src={map3} alt="Whatnot" />
                    <p>live auctions and daily drops</p>
                  </a>

                  <a href="https://www.ebay.com/usr/nivessarecords" target="_blank" rel="noopener noreferrer">
                    <img src={map4} alt="eBay" />
                    <p>collector finds and rarities</p>
                  </a>
                </div>
              </div>
            </>
          }
        />

        {/* Cart page route */}
        <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} /> 
      </Routes>

      {/* footer */}
              <Footer />
    </Router>
  )
}

export default App

